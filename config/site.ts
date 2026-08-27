export const siteConfig = {
  name: "CU@CAFE",
  description: "Tempat makan santai dan casual dining di Kota Wisata Cibubur. Nikmati beragam pilihan menu Nusantara, Western, dan Jepang bersama keluarga.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://cuatcafe.com",
  ogImage: "https://cuatcafe.com/opengraph-image",
  links: {
    instagram: "https://instagram.com/cuatcafe",
    whatsapp: "https://wa.me/628111113446?text=Halo%20CU@CAFE,%20saya%20ingin%20reservasi",
    whatsappMenu: "https://wa.me/628111113446?text=Halo%20CU@CAFE,%20saya%20tertarik%20dengan%20menu%20dan%20ingin%20reservasi",
    maps: "https://www.google.com/maps/place/CU@CAFE+Kota+Wisata/@-6.3882368,106.9537233,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69941a547fae3f:0xc3f88f1d7d5cb185!8m2!3d-6.3882421!4d106.9562982!16s%2Fg%2F11b6y0ltdf?entry=ttu"
  },
  business: {
    name: "CU@CAFE Kota Wisata",
    telephone: "+628111113446",
    address: {
      streetAddress: "Jl. Wisata Utama No.30 Blok I1",
      addressLocality: "Ciangsana, Gunung Putri",
      addressRegion: "Jawa Barat",
      postalCode: "16968",
      addressCountry: "ID"
    },
    hours: {
      weekday: "08:00 – 22:00",
      saturday: "08:00 – 23:00",
      sunday: "08:00 – 22:00"
    }
  }
}
