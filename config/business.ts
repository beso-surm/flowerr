// ============================================================
// BUSINESS CONFIG — edit this file to customize for any client
// ============================================================

export const config = {
  // --- Basic info ---
  name: "ყვავილი",               // Business name (Georgian)
  nameEn: "Flower Cafe",          // English name
  tagline: "სადაც ყოველი ჭიქა ყვავილივით ხარობს",
  taglineEn: "Where every cup blooms",
  type: "cafe",                   // cafe | guesthouse | restaurant | salon | carwash | cottage

  // --- Brand colors (Tailwind or hex) ---
  colors: {
    primary: "#2D6A4F",    // deep green
    primaryLight: "#52B788",
    accent: "#D4A017",     // warm gold
    bg: "#FAFAF7",
    text: "#1A1A1A",
  },

  // --- Contact ---
  contact: {
    phone: "+995 555 12 34 56",
    phoneRaw: "+995555123456",
    whatsapp: "995555123456",
    email: "hello@example.ge",
    address: "თბილისი, რუსთაველის გამზ. 1",
    addressEn: "1 Rustaveli Ave, Tbilisi",
  },

  // --- Social ---
  social: {
    facebook: "https://facebook.com/yourcafe",
    instagram: "https://instagram.com/yourcafe",
    tiktok: "",   // leave empty to hide
  },

  // --- Google Maps embed ---
  // Go to maps.google.com → Share → Embed → copy the src URL
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2978.1234567890!2d44.7833!3d41.6938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDQxJzM3LjciTiA0NMKwNDYnNTkuOSJF!5e0!3m2!1ska!2sge!4v1234567890",

  // --- Hero section ---
  hero: {
    // Use Unsplash or local /public/images/ paths
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80",
    cta: "მენიუს ნახვა",
    ctaEn: "View Menu",
    ctaLink: "#services",
    secondaryCta: "დაგვიკავშირდით",
    secondaryCtaEn: "Contact Us",
    secondaryCtaLink: "#contact",
  },

  // --- About ---
  about: {
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    title: "ჩვენ შესახებ",
    titleEn: "About Us",
    body: "ჩვენი კაფე 2018 წელს დაარსდა სულის სითბოსა და ქართული სტუმართმოყვარეობის სულისკვეთებით. ყოველი ვიზიტი — ეს განსაკუთრებული გამოცდილებაა, სადაც გემრიელი ყავა, სახლის რეცეპტები და მეგობრული გარემო ერთ ადგილას იყრის თავს.",
    bodyEn: "Founded in 2018, our cafe was born from a love of Georgian hospitality. Every visit is a special experience where great coffee, homemade recipes and a warm atmosphere come together.",
    highlights: [
      { icon: "coffee",   label: "პრემიუმ ყავა",    labelEn: "Premium Coffee" },
      { icon: "heart",    label: "სახლის გემო",      labelEn: "Home Taste" },
      { icon: "star",     label: "5★ სერვისი",       labelEn: "5★ Service" },
    ],
  },

  // --- Services / Menu / Rooms ---
  services: {
    title: "ჩვენი მენიუ",
    titleEn: "Our Menu",
    subtitle: "ახალი პროდუქტებიდან, სეზონური გემოვნებით",
    subtitleEn: "Fresh ingredients, seasonal flavours",
    items: [
      {
        id: 1,
        name: "ესპრესო",
        nameEn: "Espresso",
        description: "ძლიერი, კლასიკური იტალიური ყავა",
        descriptionEn: "Bold, classic Italian espresso",
        price: "5 ₾",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
        badge: "",
      },
      {
        id: 2,
        name: "კაპუჩინო",
        nameEn: "Cappuccino",
        description: "ნაზი ქაფი, ვარდისფერი ლარტე ხელოვნებით",
        descriptionEn: "Silky foam with beautiful latte art",
        price: "8 ₾",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
        badge: "პოპულარული",
      },
      {
        id: 3,
        name: "ნაყინი ყავა",
        nameEn: "Iced Latte",
        description: "გრილი, განახლებული ყავა ყინულის ბლოკებზე",
        descriptionEn: "Cool and refreshing over ice",
        price: "10 ₾",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
        badge: "ახალი",
      },
      {
        id: 4,
        name: "ხაჭაპური",
        nameEn: "Khachapuri",
        description: "ქართული ნათელი ყველიანი პური",
        descriptionEn: "Classic Georgian cheese bread",
        price: "12 ₾",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
        badge: "",
      },
      {
        id: 5,
        name: "ჩიზქეიქი",
        nameEn: "Cheesecake",
        description: "ნაზი, კრემისებური, ახალი კენკრით",
        descriptionEn: "Creamy, delicate, with fresh berries",
        price: "14 ₾",
        image: "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=400&q=80",
        badge: "",
      },
      {
        id: 6,
        name: "ბელგიური ვაფელი",
        nameEn: "Belgian Waffle",
        description: "ოქროსფერი, ნუტელათი და ნაღებით",
        descriptionEn: "Golden, with Nutella and whipped cream",
        price: "11 ₾",
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80",
        badge: "",
      },
    ],
  },

  // --- Gallery images ---
  gallery: {
    title: "გალერეა",
    titleEn: "Gallery",
    images: [
      { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80", alt: "კაფე ინტერიერი" },
      { src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80", alt: "ყავა" },
      { src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80", alt: "საჭმელი" },
      { src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80", alt: "ატმოსფერო" },
      { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80", alt: "ყავა ახლოდან" },
      { src: "https://images.unsplash.com/photo-1507914997125-867e93e91c9e?w=600&q=80", alt: "გარე ხედი" },
    ],
  },

  // --- Working hours ---
  hours: {
    weekdays: "09:00 – 22:00",
    weekend: "10:00 – 23:00",
    note: "კვირა: 10:00 – 21:00",
  },

  // --- SEO ---
  seo: {
    title: "ყვავილი კაფე | თბილისი",
    description: "პრემიუმ ყავა და ქართული გემო თბილისის გულში. ეწვიეთ ჩვენს კაფეს და ისიამოვნეთ განსაკუთრებული ატმოსფეროთი.",
    keywords: "კაფე თბილისი, ყავა, ხაჭაპური, ქართული კაფე, coffee tbilisi",
    ogImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80",
  },
} as const;

export type Config = typeof config;
