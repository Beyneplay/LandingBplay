import {
  CONTACTS,
  STORES,
  applyBenefits,
  cabinetFeatures,
  catalogFormats,
  faq,
  partnershipTypes
} from "./data.js?v=seo3";
import {
  getLocale,
  groupedLocales,
  initLocale,
  isRtl,
  setLocale,
  t
} from "./i18n.js?v=faq1";
import { setupMagic } from "./magic.js?v=dust1";
import { applySeo } from "./seo.js?v=seo1";

const iconPaths = {
  analytics: '<path d="M4 19V9"/><path d="M10 19V5"/><path d="M16 19v-7"/><path d="M22 19V3"/>',
  building: '<path d="M4 21V5a1.5 1.5 0 0 1 1.5-1.5H12V21"/><path d="M12 21h8V8.5A1.5 1.5 0 0 0 18.5 7H12"/><path d="M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/>',
  clapper: '<path d="M4 11h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"/><path d="m4 11 3-6h13v6"/><path d="m8 5 3 6"/><path d="m14 5 3 6"/><path d="m10 15 4 2-4 2v-4Z"/>',
  dollar: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M15 9.5c-.7-.7-1.6-1-2.8-1-1.5 0-2.6.7-2.6 1.8 0 1.2 1.1 1.6 2.7 1.9 1.7.4 2.8.8 2.8 2.1s-1.2 2.1-2.9 2.1c-1.3 0-2.4-.4-3.2-1.2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.3 2.5 3.4 5.5 3.4 9S14.3 18.5 12 21c-2.3-2.5-3.4-5.5-3.4-9S9.7 5.5 12 3Z"/>',
  mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  screen: '<rect x="3" y="5" width="14" height="10" rx="1.5"/><path d="M8 19h8"/><path d="M12 15v4"/><path d="M18 10h3v9h-5v-4"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  trend: '<path d="M3 17 9 11l4 4 8-8"/><path d="M14 7h7v7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8"/>',
  whatsapp: '<path d="M4.2 19.8 5.5 16A8 8 0 1 1 8 18.4l-3.8 1.4Z"/><path d="M9 8.8c.2 3 2.3 5.1 5.2 5.9l1.1-1.1c.3-.3.7-.4 1.1-.2l1.3.6"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>'
};

const renderIcon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] ?? iconPaths.trend}</svg>`;
const iconBox = (name) => `<span class="icon-box">${renderIcon(name)}</span>`;

const contactLabel = {
  instagram: { title: "Instagram", display: "@beyneplay", icon: "instagram" },
  whatsapp: { title: "WhatsApp", display: "+7 776 010 0996", icon: "whatsapp" },
  email: { title: "Email", display: "info@beyneplay.com", icon: "mail" }
};

function contactHref(type) {
  const value = CONTACTS[type];
  if (!value) return "#contact";
  if (type === "email") return `mailto:${value}`;
  return value;
}

function normalizeContactLinks() {
  document.querySelectorAll(".contact-link").forEach((link) => {
    const type = link.dataset.contact;
    const value = CONTACTS[type];
    link.href = contactHref(type);
    if (value && type !== "email") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
}

function isIosDevice() {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
}

function isAndroidDevice() {
  return /Android/i.test(navigator.userAgent || "");
}

function openStoreApp(event, store) {
  const useNative =
    (store.id === "ios" && isIosDevice()) ||
    (store.id === "android" && isAndroidDevice());
  if (!useNative || !store.nativeUrl) return;
  event.preventDefault();
  window.location.href = store.nativeUrl;
}

function renderStores() {
  const root = document.querySelector('[data-render="stores"]');
  if (!root) return;
  root.innerHTML = Object.values(STORES).map((store) => `
    <a class="qr-card" data-store="${store.id}" href="${store.url}" target="_blank" rel="noopener noreferrer" aria-label="${t("aria.qr", { store: store.name })}">
      <div class="qr-card__meta">
        <img class="qr-card__store-icon" src="${store.icon}" width="22" height="22" alt="" />
        <strong>${store.name}</strong>
      </div>
      <div class="qr-card__code">
        <img src="${store.qr}" width="200" height="200" alt="QR ${store.name}" />
        <span class="qr-card__mark">
          <img src="/public/assets/logo-tiny.svg?v=black" width="36" height="38" alt="" />
        </span>
      </div>
    </a>
  `).join("");
  root.querySelectorAll("[data-store]").forEach((el) => {
    const store = STORES[el.dataset.store];
    if (!store) return;
    el.addEventListener("click", (event) => openStoreApp(event, store));
  });
}

function renderStoreButtons() {
  const root = document.querySelector('[data-render="storeButtons"]');
  if (!root) return;
  root.innerHTML = Object.values(STORES).map((store) => `
    <a class="store-btn" href="${store.url}" target="_blank" rel="noopener noreferrer">
      <img src="${store.icon}" width="22" height="22" alt="" />
      <span>
        <small>${t("hero.downloadOn")}</small>
        <strong>${store.name}</strong>
      </span>
    </a>
  `).join("");
}

function renderCatalog() {
  const root = document.querySelector('[data-render="catalogFormats"]');
  if (!root) return;
  root.innerHTML = catalogFormats.map((item) => `
    <article class="format-card">
      ${iconBox(item.icon)}
      <div class="format-card__copy">
        <h3>${t(`catalog.${item.id}Title`)}</h3>
        <p>${t(`catalog.${item.id}Desc`)}</p>
      </div>
    </article>
  `).join("");
}

function renderCabinet() {
  const root = document.querySelector('[data-render="cabinet"]');
  if (!root) return;
  root.innerHTML = cabinetFeatures.map((item) => `
    <article class="cabinet-card">
      ${iconBox(item.icon)}
      <div class="cabinet-card__copy">
        <h3>${t(`cabinet.${item.id}Title`)}</h3>
        <p>${t(`cabinet.${item.id}Desc`)}</p>
      </div>
    </article>
  `).join("");
}

function renderPartnershipTypes() {
  const root = document.querySelector('[data-render="partnershipTypes"]');
  const form = document.querySelector("[data-apply-form]");
  const selected = form?.querySelector('input[name="partnershipType"]')?.value || partnershipTypes[0].id;
  if (!root) return;
  root.innerHTML = partnershipTypes.map((type) => `
    <button class="type-card${type.id === selected ? " is-selected" : ""}" type="button" data-type="${type.id}" aria-pressed="${type.id === selected}">
      ${iconBox(type.icon)}
      <span>
        <strong>${t(`apply.${type.id}Title`)}</strong>
        <em>${t(`apply.${type.id}Desc`)}</em>
      </span>
    </button>
  `).join("");
}

function renderApplyBenefits() {
  const root = document.querySelector('[data-render="applyBenefits"]');
  if (!root) return;
  root.innerHTML = applyBenefits.map((item) => `
    <li>
      ${iconBox(item.icon)}
      <span>
        <strong>${t(`apply.${item.id}t`)}</strong>
        <em>${t(`apply.${item.id}d`)}</em>
      </span>
    </li>
  `).join("");
}

function renderFaq() {
  const root = document.querySelector('[data-render="faq"]');
  if (!root) return;
  root.innerHTML = faq.map((item, index) => {
    const expanded = index === 0;
    return `
      <div class="accordion-item">
        <button class="accordion-button" type="button" aria-expanded="${expanded}" aria-controls="faq-panel-${index}" id="faq-button-${index}" data-faq-button>
          <span class="accordion-button__mark" aria-hidden="true">${expanded ? "−" : "+"}</span>
          <strong>${index + 1}. ${t(`faq.${item.id}Q`)}</strong>
          <span class="accordion-button__chev" aria-hidden="true"></span>
        </button>
        <div class="accordion-panel${expanded ? " is-open" : ""}" id="faq-panel-${index}" role="region" aria-labelledby="faq-button-${index}">
          <div><p>${t(`faq.${item.id}A`)}</p></div>
        </div>
      </div>
    `;
  }).join("");
}

function setupFaq() {
  const root = document.querySelector('[data-render="faq"]');
  if (!root || root.dataset.faqBound) return;
  root.dataset.faqBound = "true";

  const closeItem = (button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", "false");
    const mark = button.querySelector(".accordion-button__mark");
    if (mark) mark.textContent = "+";
    panel?.classList.remove("is-open");
  };

  root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-faq-button]");
    if (!button || !root.contains(button)) return;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    const next = button.getAttribute("aria-expanded") !== "true";
    if (next && window.matchMedia("(max-width: 767px)").matches) {
      root.querySelectorAll("[data-faq-button]").forEach((item) => {
        if (item !== button) closeItem(item);
      });
    }
    button.setAttribute("aria-expanded", String(next));
    const mark = button.querySelector(".accordion-button__mark");
    if (mark) mark.textContent = next ? "−" : "+";
    panel.classList.toggle("is-open", next);
  });
}

function renderContacts() {
  const root = document.querySelector('[data-render="contacts"]');
  if (!root) return;
  root.innerHTML = Object.entries(contactLabel).map(([type, meta]) => `
    <a class="contact-card contact-link" data-contact="${type}" href="${contactHref(type)}" aria-label="${meta.title}: ${meta.display}">
      <span class="contact-card__icon">${renderIcon(meta.icon)}</span>
      <span>
        <h3>${meta.title}</h3>
        <p>${meta.display}</p>
      </span>
    </a>
  `).join("");
}

function setupHeader() {
  const header = document.querySelector("[data-header]");
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

function setupMobileMenu() {
  const button = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!button || !menu) return;
  const links = [...menu.querySelectorAll("a")];

  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  };

  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("click", (event) => {
    if (menu.hidden) return;
    if (menu.contains(event.target) || button.contains(event.target)) return;
    setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function setupReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");
  if (reduce) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  items.forEach((item) => observer.observe(item));
}

function setupCallbackModal() {
  const modal = document.querySelector("[data-callback-modal]");
  const form = document.querySelector("[data-callback-form]");
  const success = document.querySelector("[data-callback-success]");
  const openers = [...document.querySelectorAll("[data-callback-open]")];
  const closers = [...document.querySelectorAll("[data-callback-close]")];
  if (!modal || !form) return;

  let lastFocus = null;

  const setOpen = (open) => {
    modal.hidden = !open;
    document.body.classList.toggle("modal-open", open);
    if (open) {
      lastFocus = document.activeElement;
      form.hidden = false;
      success.hidden = true;
      form.reset();
      form.querySelector("input")?.focus();
      return;
    }
    lastFocus?.focus?.();
  };

  openers.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      setOpen(true);
    });
  });
  closers.forEach((node) => node.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) setOpen(false);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.hidden = true;
    success.hidden = false;
    success.querySelector("button")?.focus();
  });
}

function setupApplyForm() {
  const form = document.querySelector("[data-apply-form]");
  const success = document.querySelector("[data-apply-success]");
  const hiddenType = form?.querySelector('input[name="partnershipType"]');
  const reset = document.querySelector("[data-apply-reset]");
  if (!form || !hiddenType) return;

  form.addEventListener("click", (event) => {
    const card = event.target.closest("[data-type]");
    if (!card) return;
    form.querySelectorAll("[data-type]").forEach((node) => {
      const selected = node === card;
      node.classList.toggle("is-selected", selected);
      node.setAttribute("aria-pressed", String(selected));
    });
    hiddenType.value = card.dataset.type;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());
    const type = partnershipTypes.find((item) => item.id === payload.partnershipType);
    const typeTitle = type ? t(`apply.${type.id}Title`) : payload.partnershipType;
    const subject = encodeURIComponent(t("apply.mailSubject", { name: payload.name }));
    const body = encodeURIComponent(
      [
        `${t("apply.mailType")}: ${typeTitle}`,
        `${t("apply.mailName")}: ${payload.name}`,
        `Email: ${payload.email}`,
        `${t("apply.mailPhone")}: ${payload.phone}`,
        `${t("apply.mailStudio")}: ${payload.studio || "—"}`,
        `${t("apply.mailCity")}: ${payload.city || "—"}`,
        `${t("apply.mailPortfolio")}: ${payload.portfolio || "—"}`,
        "",
        payload.description
      ].join("\n")
    );
    window.location.href = `mailto:${CONTACTS.email}?subject=${subject}&body=${body}`;
    form.hidden = true;
    success.hidden = false;
  });

  reset?.addEventListener("click", () => {
    form.reset();
    hiddenType.value = partnershipTypes[0].id;
    form.querySelectorAll("[data-type]").forEach((node, index) => {
      node.classList.toggle("is-selected", index === 0);
      node.setAttribute("aria-pressed", String(index === 0));
    });
    success.hidden = true;
    form.hidden = false;
  });
}

function applyStaticI18n() {
  const locale = getLocale();
  document.documentElement.lang = locale;
  document.documentElement.dir = isRtl() ? "rtl" : "ltr";
  document.title = t("meta.title");
  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (description) description.setAttribute("content", t("meta.description"));
  if (ogTitle) ogTitle.setAttribute("content", t("meta.ogTitle"));
  if (ogDescription) ogDescription.setAttribute("content", t("meta.ogDescription"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((node) => {
    node.innerHTML = t(node.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });

  const current = document.querySelector("[data-lang-current]");
  if (current) current.textContent = locale.toUpperCase();
}

function renderLangMenu() {
  const menu = document.querySelector("[data-lang-menu]");
  if (!menu) return;
  const current = getLocale();
  menu.innerHTML = groupedLocales().map((group) => `
    <p class="lang__group">${t(`lang.${group.id === "cis" ? "groupCis" : group.id === "asia" ? "groupAsia" : "groupWorld"}`)}</p>
    ${group.items.map((item) => `
      <button class="lang__option${item.code === current ? " is-active" : ""}" type="button" data-lang-option="${item.code}">
        <strong>${item.native}</strong>
        <span>${item.code.toUpperCase()}</span>
      </button>
    `).join("")}
  `).join("");
}

function setupLangSwitcher() {
  const root = document.querySelector("[data-lang]");
  const button = document.querySelector("[data-lang-button]");
  const menu = document.querySelector("[data-lang-menu]");
  if (!root || !button || !menu) return;

  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  };

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", (event) => {
    const option = event.target.closest("[data-lang-option]");
    if (!option) return;
    setLocale(option.dataset.langOption);
    applyLanguage();
    setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!root.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function applyLanguage() {
  applyStaticI18n();
  renderLangMenu();
  render();
  applySeo();
}

function render() {
  renderStores();
  renderStoreButtons();
  renderCatalog();
  renderCabinet();
  renderPartnershipTypes();
  renderApplyBenefits();
  renderFaq();
  renderContacts();
  normalizeContactLinks();
}

initLocale();
applyLanguage();
setupLangSwitcher();
setupHeader();
setupMobileMenu();
setupFaq();
setupReveal();
setupCallbackModal();
setupApplyForm();
setupMagic();
