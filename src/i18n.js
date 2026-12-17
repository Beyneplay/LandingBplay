import { LOCALES, messages } from "./locales.js?v=i18n2";

const STORAGE_KEY = "beyneplay.lang";

const REGION_LOCALE = {
  ru: "ru", kz: "kk", ua: "uk", by: "be", kg: "ky", uz: "uz", az: "az",
  am: "hy", ge: "ka", tj: "tg", tm: "tk", md: "ro", cn: "zh", tw: "zh",
  hk: "zh", mo: "zh", jp: "ja", kr: "ko", in: "hi", tr: "tr", es: "es",
  mx: "es", ar: "es", cl: "es", co: "es", pe: "es", ve: "es", ec: "es",
  uy: "es", py: "es", bo: "es", cr: "es", pa: "es", do: "es", gt: "es",
  pt: "pt", br: "pt", ao: "pt", mz: "pt", fr: "fr", be: "fr", de: "de",
  at: "de", ch: "de", sa: "ar", ae: "ar", eg: "ar", ma: "ar", dz: "ar",
  tn: "ar", iq: "ar", jo: "ar", kw: "ar", qa: "ar", bh: "ar", om: "ar",
  ly: "ar", ye: "ar", lb: "ar", sd: "ar", id: "id", vn: "vi", th: "th",
  pl: "pl", gb: "en", us: "en", au: "en", ca: "en", nz: "en", ie: "en",
  sg: "en", my: "en", ph: "en", za: "en", ng: "en", ke: "en", gh: "en",
  pk: "en", bd: "en", it: "en", nl: "en", se: "en", no: "en", dk: "en",
  fi: "en", cz: "en", sk: "en", hu: "en", gr: "en", il: "en", ro: "ro"
};

const TZ_LOCALE = {
  "Asia/Almaty": "kk",
  "Asia/Aqtobe": "kk",
  "Asia/Atyrau": "kk",
  "Asia/Qostanay": "kk",
  "Asia/Qyzylorda": "kk",
  "Asia/Oral": "kk",
  "Asia/Aqtau": "kk",
  "Asia/Tokyo": "ja",
  "Asia/Seoul": "ko",
  "Asia/Shanghai": "zh",
  "Asia/Urumqi": "zh",
  "Asia/Hong_Kong": "zh",
  "Asia/Taipei": "zh",
  "Asia/Macau": "zh",
  "Europe/Istanbul": "tr",
  "Asia/Istanbul": "tr",
  "Asia/Kolkata": "hi",
  "Asia/Calcutta": "hi",
  "Asia/Delhi": "hi",
  "Europe/Kyiv": "uk",
  "Europe/Kiev": "uk",
  "Europe/Minsk": "be",
  "Asia/Bishkek": "ky",
  "Asia/Tashkent": "uz",
  "Asia/Samarkand": "uz",
  "Asia/Baku": "az",
  "Asia/Yerevan": "hy",
  "Asia/Tbilisi": "ka",
  "Asia/Dushanbe": "tg",
  "Asia/Ashgabat": "tk",
  "Europe/Chisinau": "ro",
  "Europe/Moscow": "ru",
  "Europe/Kaliningrad": "ru",
  "Asia/Yekaterinburg": "ru",
  "Asia/Novosibirsk": "ru",
  "Asia/Vladivostok": "ru",
  "Europe/London": "en",
  "America/New_York": "en",
  "America/Chicago": "en",
  "America/Los_Angeles": "en",
  "America/Toronto": "en",
  "Australia/Sydney": "en",
  "Pacific/Auckland": "en",
  "Europe/Paris": "fr",
  "Europe/Berlin": "de",
  "Europe/Vienna": "de",
  "Europe/Zurich": "de",
  "Europe/Madrid": "es",
  "America/Mexico_City": "es",
  "America/Buenos_Aires": "es",
  "America/Sao_Paulo": "pt",
  "Europe/Lisbon": "pt",
  "Europe/Warsaw": "pl",
  "Asia/Jakarta": "id",
  "Asia/Bangkok": "th",
  "Asia/Ho_Chi_Minh": "vi",
  "Asia/Riyadh": "ar",
  "Asia/Dubai": "ar",
  "Africa/Cairo": "ar",
  "Africa/Casablanca": "ar"
};

export const localeList = LOCALES;

let locale = "ru";

const getPath = (obj, path) => path.split(".").reduce((acc, key) => acc?.[key], obj);

export function t(path, vars = {}) {
  const value =
    getPath(messages[locale], path) ??
    getPath(messages.en, path) ??
    getPath(messages.ru, path) ??
    path;
  return String(value).replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? "");
}

export function getLocale() {
  return locale;
}

export function isRtl() {
  return locale === "ar";
}

function normalize(code, { preferLang = true } = {}) {
  if (!code) return null;
  const lower = String(code).toLowerCase().replaceAll("_", "-");
  const parts = lower.split("-");
  const lang = parts[0];
  const region = parts.slice(1).find((part) => part.length === 2 && REGION_LOCALE[part]);
  if (preferLang && messages[lang]) return lang;
  if (region) return REGION_LOCALE[region];
  if (messages[lang]) return lang;
  return null;
}

export function detectLocale() {
  const params = new URLSearchParams(location.search);
  const fromUrl = normalize(params.get("lang") || params.get("hl") || params.get("l"));
  if (fromUrl) return fromUrl;

  try {
    const saved = normalize(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {
    /* ignore */
  }

  const browser = [...(navigator.languages || []), navigator.language].filter(Boolean);
  for (const tag of browser) {
    const match = normalize(tag);
    if (match) return match;
  }

  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (TZ_LOCALE[zone] && messages[TZ_LOCALE[zone]]) return TZ_LOCALE[zone];
  } catch {
    /* ignore */
  }

  return "ru";
}

export function setLocale(next) {
  const code = normalize(next) || "ru";
  locale = code;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* ignore */
  }
  const url = new URL(location.href);
  url.searchParams.set("lang", code);
  history.replaceState({}, "", url);
  return code;
}

export function groupedLocales() {
  const groups = [
    { id: "cis", items: [] },
    { id: "asia", items: [] },
    { id: "world", items: [] }
  ];
  LOCALES.forEach((item) => {
    const group = groups.find((entry) => entry.id === item.group);
    group?.items.push(item);
  });
  return groups;
}

export function initLocale() {
  locale = detectLocale();
  setLocale(locale);
  return locale;
}
