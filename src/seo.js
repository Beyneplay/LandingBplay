import { CONTACTS, SITE, STORES, faq } from "./data.js?v=seo1";
import { getLocale, localeList, t } from "./i18n.js?v=faq1";

const OG_LOCALE = {
  ru: "ru_KZ",
  kk: "kk_KZ",
  en: "en_US",
  uk: "uk_UA",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR",
  hi: "hi_IN",
  tr: "tr_TR",
  es: "es_ES",
  pt: "pt_PT",
  fr: "fr_FR",
  de: "de_DE",
  ar: "ar_SA",
  pl: "pl_PL"
};

function siteOrigin() {
  const host = location.hostname;
  if (host.endsWith("beyneplay.kz") || host.endsWith("beyneplay.com")) {
    return location.origin;
  }
  return SITE.origin;
}

function pageUrl(locale) {
  const origin = siteOrigin();
  return locale && locale !== "ru" ? `${origin}/?lang=${locale}` : `${origin}/`;
}

function abs(path) {
  if (!path) return siteOrigin();
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteOrigin()}${path.startsWith("/") ? path : `/${path}`}`;
}

function setMeta(selector, attr, value) {
  const node = document.querySelector(selector);
  if (node && value) node.setAttribute(attr, value);
}

function upsertLink(rel, href, extra = {}) {
  const key = extra.hreflang ? `[rel="${rel}"][hreflang="${extra.hreflang}"]` : `[rel="${rel}"]:not([hreflang])`;
  let node = extra.hreflang
    ? document.head.querySelector(`link${key}`)
    : document.head.querySelector(`link[rel="${rel}"]:not([hreflang])`);
  if (!node) {
    node = document.createElement("link");
    node.rel = rel;
    document.head.append(node);
  }
  node.href = href;
  Object.entries(extra).forEach(([name, value]) => node.setAttribute(name, value));
}

function faqEntities() {
  return faq.map((item) => ({
    "@type": "Question",
    name: t(`faq.${item.id}Q`),
    acceptedAnswer: {
      "@type": "Answer",
      text: t(`faq.${item.id}A`)
    }
  }));
}

function buildGraph() {
  const origin = siteOrigin();
  const locale = getLocale();
  const url = pageUrl(locale);
  const orgId = `${origin}/#organization`;
  const siteId = `${origin}/#website`;
  const pageId = `${url}#webpage`;
  const faqId = `${url}#faq`;
  const appId = `${origin}/#app`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE.legal,
        alternateName: SITE.name,
        url: origin,
        logo: abs(SITE.logo),
        email: CONTACTS.email,
        sameAs: [CONTACTS.instagram, SITE.platform],
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.city,
          addressCountry: SITE.country
        }
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: origin,
        name: SITE.name,
        inLanguage: locale,
        publisher: { "@id": orgId }
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name: t("meta.title"),
        description: t("meta.description"),
        inLanguage: locale,
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        primaryImageOfPage: abs(SITE.ogImage),
        mainEntity: { "@id": faqId }
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: `${url}#faq`,
        name: t("faq.title"),
        inLanguage: locale,
        isPartOf: { "@id": pageId },
        mainEntity: faqEntities()
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: SITE.name,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "iOS, Android",
        url: SITE.platform,
        image: abs(SITE.logo),
        installUrl: STORES.ios.url,
        sameAs: [STORES.ios.url, STORES.android.url],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD"
        }
      }
    ]
  };
}

function applyHreflang() {
  document.head.querySelectorAll("link[rel='alternate'][hreflang]").forEach((node) => node.remove());
  upsertLink("alternate", pageUrl("ru"), { hreflang: "x-default" });
  localeList.forEach((item) => {
    upsertLink("alternate", pageUrl(item.code), { hreflang: item.code });
  });
}

export function applySeo() {
  const locale = getLocale();
  const url = pageUrl(locale);
  const image = abs(SITE.ogImage);

  setMeta('meta[name="description"]', "content", t("meta.description"));
  setMeta('meta[property="og:title"]', "content", t("meta.ogTitle"));
  setMeta('meta[property="og:description"]', "content", t("meta.ogDescription"));
  setMeta('meta[property="og:url"]', "content", url);
  setMeta('meta[property="og:locale"]', "content", OG_LOCALE[locale] || "en_US");
  setMeta('meta[property="og:image"]', "content", image);
  setMeta('meta[name="twitter:title"]', "content", t("meta.ogTitle"));
  setMeta('meta[name="twitter:description"]', "content", t("meta.ogDescription"));
  setMeta('meta[name="twitter:image"]', "content", image);

  upsertLink("canonical", url);
  applyHreflang();

  const script = document.getElementById("seo-jsonld");
  if (script) script.textContent = JSON.stringify(buildGraph());
}
