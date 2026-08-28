const productionUrl = process.env.NEXT_PUBLIC_APP_URL || "https://cu-cafe2.vercel.app";

export const RAW_PHONE_NUMBER = "628111113446";
export const DISPLAY_PHONE_NUMBER = "0811-1113-446";
export const INT_PHONE_NUMBER = "+628111113446";

/**
 * Creates a safe WhatsApp URL with the business number and encoded message.
 */
export function createWhatsAppUrl(message?: string): string {
  if (!message) {
    return `https://wa.me/${RAW_PHONE_NUMBER}`;
  }
  return `https://wa.me/${RAW_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_INTENTS = {
  reservasi: "Halo CU@CAFE, saya ingin reservasi",
  menu: "Halo CU@CAFE, saya tertarik dengan menu dan ingin reservasi",
  event: "Halo CU@CAFE, saya ingin info booking untuk private event",
} as const;

export const siteConfig = {
  name: "CU@CAFE",
  tagline: "Satu meja, banyak rasa",
  presenter: "Presented by Chicken Union",
  description: "Tempat makan santai dan casual dining di Kota Wisata Cibubur. Nikmati beragam pilihan menu Nusantara, Western, dan Jepang bersama keluarga.",
  url: productionUrl,
  ogImage: `${productionUrl}/opengraph-image`,
  links: {
    instagram: "https://instagram.com/cu.atcafe",
    whatsapp: createWhatsAppUrl(WHATSAPP_INTENTS.reservasi),
    whatsappMenu: createWhatsAppUrl(WHATSAPP_INTENTS.menu),
    whatsappEvent: createWhatsAppUrl(WHATSAPP_INTENTS.event),
    maps: "https://www.google.com/maps/place/CU@CAFE+Kota+Wisata/@-6.3882368,106.9537233,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69941a547fae3f:0xc3f88f1d7d5cb185!8m2!3d-6.3882421!4d106.9562982!16s%2Fg%2F11b6y0ltdf?entry=ttu",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.344428051756!2d106.95372331528616!3d-6.388236795377508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69941a547fae3f%3A0xc3f88f1d7d5cb185!2sCU%40CAFE%20Kota%20Wisata!5e0!3m2!1sen!2sid!4v1689230000000!5m2!1sen!2sid",
  },
  business: {
    name: "CU@CAFE Kota Wisata",
    brandShort: "CU@CAFE",
    telephone: INT_PHONE_NUMBER,
    phoneDisplay: DISPLAY_PHONE_NUMBER,
    phoneRaw: RAW_PHONE_NUMBER,
    address: {
      streetAddress: "Jl. Wisata Utama No.30 Blok I1",
      cluster: "Cluster Amsterdam",
      addressLocality: "Ciangsana, Gunung Putri",
      addressRegion: "Jawa Barat",
      postalCode: "16968",
      addressCountry: "ID",
      landmark: "Dekat AEON Mall Kota Wisata",
      displayFull: "Jl. Wisata Utama No.30 Blok I1, Cluster Amsterdam, Ciangsana, Gunung Putri, Jawa Barat 16968",
    },
    hours: {
      weekday: "08:00 – 22:00",
      saturday: "08:00 – 23:00",
      sunday: "08:00 – 22:00",
      weekdayLabel: "Senin – Jumat",
      saturdayLabel: "Sabtu",
      sundayLabel: "Minggu",
    },
  },
};
