export const CONTACTS = {
  instagram: "https://www.instagram.com/beyneplay/",
  whatsapp: "https://wa.me/77760100996",
  email: "info@beyneplay.com"
};

export const STORES = {
  ios: {
    id: "ios",
    name: "App Store",
    hint: "iPhone и iPad",
    url: "https://apps.apple.com/kz/app/beyneplay/id6823565791?l=ru",
    qr: "/public/assets/qr-ios.png",
    icon: "/public/assets/icon-app-store.svg"
  },
  android: {
    id: "android",
    name: "Google Play",
    hint: "Android",
    url: "https://play.google.com/store/apps/details?id=com.beyneplay.app",
    qr: "/public/assets/qr-android.png",
    icon: "/public/assets/icon-google-play.svg"
  }
};

export const catalogFormats = [
  { id: "film" },
  { id: "series" },
  { id: "show" },
  { id: "vertical" }
];

export const cabinetFeatures = [
  { id: "analytics", icon: "analytics" },
  { id: "payouts", icon: "dollar" },
  { id: "manage", icon: "screen" },
  { id: "money", icon: "trend" }
];

export const partnershipTypes = [
  { id: "person", icon: "users" },
  { id: "company", icon: "building" }
];

export const applyBenefits = [
  { id: "b1", icon: "screen" },
  { id: "b2", icon: "analytics" },
  { id: "b3", icon: "dollar" },
  { id: "b4", icon: "users" }
];

export const faq = [
  {
    question: "Что можно разместить на BeynePlay?",
    answer:
      "Фильмы, сериалы, шоу и вертикальные сериалы — если у вас есть права на показ. На сайте каталог горизонтальный, в приложении удобно смотреть и вертикальный формат."
  },
  {
    question: "Кто может стать партнёром?",
    answer:
      "Юридическое лицо или совершеннолетнее физическое лицо, у которого есть права на контент. Заявку рассматриваем индивидуально. Партнёрство начинается после подтверждения и оформления условий."
  },
  {
    question: "Нужно ли быть из Казахстана?",
    answer:
      "Нет. Мы открыты к правообладателям из большинства стран. География показа и условия уточняются после заявки."
  },
  {
    question: "Что будет в кабинете?",
    answer:
      "Управление каталогом, аналитика просмотров, отчётность по начислениям и инструменты монетизации. Это партнёрский кабинет, а не «закрытая админка сайта»."
  },
  {
    question: "Где смотреть зрителям?",
    answer:
      "На beyneplay.com и в приложении: App Store и Google Play. QR-коды на этой странице ведут сразу в магазины."
  },
  {
    question: "Как с вами связаться?",
    answer:
      "Форма заявки, email info@beyneplay.com, WhatsApp +7 776 010 0996 или Instagram @beyneplay."
  }
];
