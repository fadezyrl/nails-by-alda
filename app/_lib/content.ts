export type Locale = "sq" | "en";

export type Copy = {
  sq: string;
  en: string;
};

const image = (name: string) => `/assets/images/${name}.jpg`;

export const photos: Record<string, string> = {
  hero: image("orange-ombre"),
  alda: image("nude-almond"),
  "orange-ombre": image("orange-ombre"),
  "navy-french": image("navy-french"),
  "lace-dots": image("lace-dots"),
  "pink-french-autumn": image("pink-french-autumn"),
  "classic-french": image("classic-french"),
  "green-french": image("green-french"),
  "teal-chrome": image("teal-chrome"),
  "burgundy-french": image("burgundy-french"),
  "holly-french": image("holly-french"),
  "glitter-french": image("glitter-french"),
  "christmas-art": image("christmas-art"),
  "nude-ombre": image("nude-ombre"),
  "glitter-bow": image("glitter-bow"),
  "snowflake-nude": image("snowflake-nude"),
  "nude-almond": image("nude-almond"),
  "winter-stiletto": image("winter-stiletto"),
};

export const instagramUrl = "https://www.instagram.com/_nailsbyalda/";

export const fadezyUrl = "https://www.fadezyrl.com/";

export const studioAddress = {
  sq: 'Rruga "Sedat Babani" (Pranë Bar-Restorant Sky), Korçë 7001, Shqipëri',
  en: 'Rruga "Sedat Babani" (Near Bar-Restaurant Sky), Korçë 7001, Albania',
};

export const mapsUrl = "https://maps.app.goo.gl/WGXGTyyaCZr6mqYeA";

export const studioLocation = {
  lat: 40.6152016,
  lng: 20.7803357,
  zoom: 17,
} as const;

export const openingHours = [
  {
    id: "mon",
    day: { sq: "E hënë", en: "Monday" },
    hours: { sq: "9:00 – 19:30", en: "9:00 AM – 7:30 PM" },
  },
  {
    id: "tue",
    day: { sq: "E martë", en: "Tuesday" },
    hours: { sq: "9:00 – 19:30", en: "9:00 AM – 7:30 PM" },
  },
  {
    id: "wed",
    day: { sq: "E mërkurë", en: "Wednesday" },
    hours: { sq: "9:00 – 19:30", en: "9:00 AM – 7:30 PM" },
  },
  {
    id: "thu",
    day: { sq: "E enjte", en: "Thursday" },
    hours: { sq: "9:30 – 19:30", en: "9:30 AM – 7:30 PM" },
  },
  {
    id: "fri",
    day: { sq: "E premte", en: "Friday" },
    hours: { sq: "9:00 – 19:30", en: "9:00 AM – 7:30 PM" },
  },
  {
    id: "sat",
    day: { sq: "E shtunë", en: "Saturday" },
    hours: { sq: "9:00 – 19:30", en: "9:00 AM – 7:30 PM" },
  },
  {
    id: "sun",
    day: { sq: "E diel", en: "Sunday" },
    hours: { sq: "9:00 – 14:00", en: "9:00 AM – 2:00 PM" },
  },
] as const;

export const treatments = [
  {
    id: "gel-manicure",
    name: { sq: "Manikyr xhel", en: "Gel manicure" },
    detail: { sq: "Në bazë të gjatësisë", en: "Based on length" },
    price: "800 LEK",
  },
  {
    id: "fill",
    name: { sq: "Rimbushje", en: "Fill" },
    price: "1000 LEK",
  },
  {
    id: "tips",
    name: { sq: "Tips", en: "Tips" },
    detail: { sq: "Në bazë të gjatësisë", en: "Based on length" },
    price: "1200 LEK",
  },
  {
    id: "gel-removal-tips",
    name: {
      sq: "Heqje xheli të mëparshëm",
      en: "Removal of previous gel",
    },
    detail: { sq: "+ venie tipsash", en: "+ tip application" },
    price: "1500 LEK",
  },
  {
    id: "nail-clean",
    name: { sq: "Pastrimi i thonjve", en: "Nail cleaning" },
    price: "400 LEK",
  },
  {
    id: "gel-extension",
    name: { sq: "Zgjatim me xhel", en: "Gel extension" },
    price: "1300 - 1700 LEK",
  },
  {
    id: "single-tip",
    name: { sq: "Venie e një tipi", en: "One tip" },
    detail: { sq: "Ose zgjatim letër", en: "Or paper extension" },
    price: "+100 LEK",
  },
  {
    id: "designs",
    name: { sq: "Dizajnet", en: "Designs" },
    price: "+100 LEK",
  },
  {
    id: "pedicure",
    name: { sq: "Pedicure", en: "Pedicure" },
    price: "1000 LEK",
  },
  {
    id: "pedicure-treatment",
    name: { sq: "Pedicure + trajtim", en: "Pedicure + treatment" },
    price: "2000 LEK",
  },
] as const;

export const galleryCategories = [
  { id: "all", label: { sq: "Të gjitha", en: "All" } },
  { id: "french", label: { sq: "French", en: "French" } },
  { id: "nude", label: { sq: "Nude", en: "Nude" } },
  { id: "sculpt", label: { sq: "Skalptura", en: "Sculpted" } },
  { id: "chrome", label: { sq: "Chrome", en: "Chrome" } },
  { id: "art", label: { sq: "Nail art", en: "Nail art" } },
  { id: "season", label: { sq: "Sezonale", en: "Seasonal" } },
  { id: "daily", label: { sq: "Të përditshme", en: "Everyday" } },
] as const;

export const galleryItems = [
  {
    id: "orange-ombre",
    category: "nude",
    photoKey: "orange-ombre",
    label: {
      sq: "Ombre portokalli në thonj katrorë",
      en: "Orange ombre on square nails",
    },
  },
  {
    id: "classic-french",
    category: "french",
    photoKey: "classic-french",
    label: {
      sq: "French klasik i bardhë në formë bajame",
      en: "Classic white French on almond nails",
    },
  },
  {
    id: "green-french",
    category: "french",
    photoKey: "green-french",
    label: {
      sq: "French jeshil metalik",
      en: "Metallic green French tips",
    },
  },
  {
    id: "glitter-french",
    category: "french",
    photoKey: "glitter-french",
    label: {
      sq: "French rozë me majë glitter",
      en: "Pink French with glitter tips",
    },
  },
  {
    id: "burgundy-french",
    category: "french",
    photoKey: "burgundy-french",
    label: {
      sq: "French burgundy me pika dhe gurë",
      en: "Burgundy French with dots and gems",
    },
  },
  {
    id: "navy-french",
    category: "daily",
    photoKey: "navy-french",
    label: {
      sq: "French navy për përditshmëri",
      en: "Navy French for everyday wear",
    },
  },
  {
    id: "nude-almond",
    category: "nude",
    photoKey: "nude-almond",
    label: {
      sq: "Thonj nude në formë bajame",
      en: "Nude almond nails",
    },
  },
  {
    id: "nude-ombre",
    category: "nude",
    photoKey: "nude-ombre",
    label: {
      sq: "Ombre nude në tryezën e punës",
      en: "Nude ombre at the work table",
    },
  },
  {
    id: "teal-chrome",
    category: "chrome",
    photoKey: "teal-chrome",
    label: {
      sq: "Chrome teal metalik",
      en: "Metallic teal chrome",
    },
  },
  {
    id: "lace-dots",
    category: "art",
    photoKey: "lace-dots",
    label: {
      sq: "Dantellë e zezë dhe pika",
      en: "Black lace and polka dots",
    },
  },
  {
    id: "glitter-bow",
    category: "art",
    photoKey: "glitter-bow",
    label: {
      sq: "Glitter argjendi me fjongo",
      en: "Silver glitter with bows",
    },
  },
  {
    id: "winter-stiletto",
    category: "sculpt",
    photoKey: "winter-stiletto",
    label: {
      sq: "Stiletto dimërore të skalitura",
      en: "Sculpted winter stilettos",
    },
  },
  {
    id: "pink-french-autumn",
    category: "season",
    photoKey: "pink-french-autumn",
    label: {
      sq: "French rozë mes gjetheve të vjeshtës",
      en: "Pink French among autumn leaves",
    },
  },
  {
    id: "holly-french",
    category: "season",
    photoKey: "holly-french",
    label: {
      sq: "French i bardhë me holly",
      en: "White French with holly",
    },
  },
  {
    id: "christmas-art",
    category: "season",
    photoKey: "christmas-art",
    label: {
      sq: "Dizajne Krishtlindjesh",
      en: "Christmas nail designs",
    },
  },
  {
    id: "snowflake-nude",
    category: "season",
    photoKey: "snowflake-nude",
    label: {
      sq: "Nude qumështi me fjolla dëbore",
      en: "Milky nude with snowflakes",
    },
  },
] as const;

export const testimonials = [
  {
    id: "maria-vangjel",
    quote: {
      sq: "Më e mira në qytet! Përvojë e mrekullueshme dhe një vend i ngrohtë!",
      en: "The best in town! Amazing experience and a cozy place!",
    },
    name: "Maria Vangjel",
  },
  {
    id: "tanja-veshi",
    quote: {
      sq: "Jam shumë e kënaqur me punën e saj! Punon me shumë kujdes, është shumë korrekte dhe i kushton vëmendje çdo detaji. Përveç profesionalizmit, të bën të ndihesh shumë mirë dhe rehat. E rekomandoj shumë! ✨👌🏻",
      en: "I am very satisfied with her work! She works very carefully, is very correct and pays attention to every detail. In addition to professionalism, she makes you feel very good and comfortable. I highly recommend her! ✨👌🏻",
    },
    name: "Tanja Veshi",
  },
  {
    id: "adela-kocibelli",
    quote: {
      sq: "Shërbim i shkëlqyer dhe punë shumë profesionale! 😍Vëmendje maksimale ndaj detajeve dhe gjithmonë rezultate të mrekullueshme. Jam shumë e kënaqur dhe e rekomandoj! ❤️",
      en: "Excellent service and very professional work! 😍Maximum attention to detail and always wonderful results. I am very satisfied and recommend it! ❤️",
    },
    name: "Adela Kocibelli",
  },
  {
    id: "marina-kocibelli",
    quote: {
      sq: "Shërbim fantastik, punë e pastër dhe gjithmonë rezultate të bukura! Shumë e kujdesshme dhe profesionale. E rekomandoj shumë!",
      en: "Fantastic service, clean work and always beautiful results! Very careful and professional. I highly recommend her!",
    },
    name: "Marina Koçibelli",
  },
] as const;

export const copy = {
  brand: { sq: "Nails by Alda", en: "Nails by Alda" },
  navPortfolio: { sq: "Portofoli", en: "Portfolio" },
  navMenu: { sq: "Menuja", en: "Menu" },
  navReviews: { sq: "Dëshmitë", en: "Reviews" },
  navBook: { sq: "Rezervo", en: "Book" },
  langAria: {
    sq: "Ndrysho gjuhën / Change language",
    en: "Change language / Ndrysho gjuhën",
  },
  heroTitleLine1: { sq: "Aty ku thonjtë", en: "Where nails" },
  heroTitleLine2: { sq: "bëhen art.", en: "become art." },
  heroLead: {
    sq: "Thonj të skalitur me kujdes. Detaje të menduara bukur.",
    en: "Thoughtfully sculpted nails. Beautifully considered details.",
  },
  heroCta: { sq: "Rezervo takimin", en: "Book your appointment" },
  heroPhoto: {
    sq: "Set ombre portokalli me unaza ari",
    en: "Orange ombre set with gold rings",
  },
  portfolioTitle: {
    sq: "Çdo set, një vepër arti.",
    en: "Every set, a work of art.",
  },
  artistTitle: {
    sq: "Artistja pas detajeve.",
    en: "The artist behind the details.",
  },
  artistQuote: {
    sq: "Çdo dorë është ndryshe, ndaj çdo set nis nga e jotja.",
    en: "Every hand is different, so every set begins with yours.",
  },
  artistBody: {
    sq: "Alda është artistja pas studios në Korçë. Puna e saj ka në qendër formën, ekuilibrin dhe detajet e vogla që e bëjnë një set personal.",
    en: "Alda is the artist behind the studio in Korçë. Her work is about shape, balance and the small finishing details that make a set feel personal.",
  },
  artistPhoto: {
    sq: "Set nude në formë bajame, punë e Aldës",
    en: "Nude almond set by Alda",
  },
  menuTitle: { sq: "Menuja e Aldës.", en: "The Alda service menu." },
  testimonialsTitle: {
    sq: "Fjalët e klientëve.",
    en: "Words from the chair.",
  },
  testimonialsPrev: { sq: "Dëshmia e mëparshme", en: "Previous review" },
  testimonialsNext: { sq: "Dëshmia tjetër", en: "Next review" },
  testimonialsDot: { sq: "Shfaq dëshminë", en: "Show review" },
  bookTitle: {
    sq: "Seti yt i radhës nis këtu.",
    en: "Your next set starts here.",
  },
  bookCta: { sq: "Na shkruaj në Instagram", en: "Message us on Instagram" },
  bookHint: {
    sq: "Dërgo një DM me shërbimin, ditën që preferon dhe një foto të dizajnit që të pëlqen.",
    en: "Write a DM with the service, your preferred day and a photo of the design you like.",
  },
  addressLabel: { sq: "Adresa", en: "Address" },
  hoursLabel: { sq: "Orari", en: "Opening hours" },
  mapLabel: { sq: "Harta", en: "Map" },
  openMaps: { sq: "Hap në Google Maps", en: "Open in Google Maps" },
  close: { sq: "Mbyll", en: "Close" },
  poweredBy: { sq: "Mundësuar nga", en: "Powered by" },
  documentTitle: {
    sq: "Nails by Alda | Atelier thonjsh në Korçë",
    en: "Nails by Alda | Nail atelier in Korçë",
  },
} as const;

export function t(entry: Copy, locale: Locale) {
  return entry[locale];
}
