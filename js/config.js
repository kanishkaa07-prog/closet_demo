/**
 * ============================================================================
 * SITE CONFIGURATION (SINGLE FILE FOR REBRANDING)
 * ============================================================================
 * Edit ONLY this file to rebrand the entire store for a new client.
 * Every HTML page reads brand info, contact links, currency, copy, and
 * theme colors from `window.SITE_CONFIG`.
 */

window.SITE_CONFIG = {
  // 1. Brand Identity
  brandName: "The Closet By Monika",
  tagline: "Breathable everyday clothing crafted in gentle pastels & warm gold accents.",
  logoPath: "images/logo.svg",
  logoAlt: "The Closet By Monika boutique logo",
  year: new Date().getFullYear(),

  // 2. Contact & Social Details
  // Use international format without '+' or spaces for WhatsApp links (e.g. 919876543210)
  whatsappNumber: "919752078376",
  whatsappGreeting: "Hi The Closet By Monika! I would like to know more about your collection.",
  phone: "+91 975 207 8376",
  email: "chaharkanishkaa@gmail.com",
  address: "24, Lavelle Road, Indiranagar, Bengaluru 560038",
  storeHours: "Mon – Sat: 10:30 AM – 8:30 PM | Sun: 11:00 AM – 7:00 PM",
  instagramHandle: "@theclosetbymonika",
  instagramUrl: "https://instagram.com/theclosetbymonika",

  // 3. Currency & Cart Storage Key
  currencySymbol: "₹",
  cartStorageKey: "closet_by_monika_cart_v1",

  // 4. Color Palette (Automatically applied as CSS variables on every page)
  themeColors: {
    "--bg-cream": "#FAF7F2",           // Soft cream / off-white page background
    "--bg-surface": "#FFFFFF",         // Card & elevated surface background
    "--bg-muted": "#F3EFE8",           // Subtle section contrast
    "--sage": "#CFE0D0",               // Pastel sage green
    "--sage-deep": "#9AB89C",          // Deeper sage for hover/accents
    "--blush": "#F4D9D6",              // Soft blush pink
    "--blush-deep": "#E4B8B3",         // Deeper blush for hover/badges
    "--accent-butter": "#F6E8B1",      // Light butter yellow accent
    "--accent-sky": "#D7E6F0",         // Soft sky accent
    "--accent-gold": "#C9A55A",        // Warm champagne gold accent
    "--accent-gold-soft": "#F1E4C3",   // Subtle pale gold tint
    "--text-charcoal": "#3A3A3A",      // Warm charcoal body & heading text
    "--text-muted": "#6B6863",         // Secondary muted text
    "--border-soft": "rgba(58, 58, 58, 0.09)"
  },

  // 5. Editorial Copy (Home & About)
  hero: {
    eyebrow: "Curated by Monika • Slow Wardrobe",
    headline: "Dressed in calm, touched with quiet gold.",
    subheadline:
      "Discover airy organic cottons, soft linen blends, and thoughtfully tailored silhouettes curated by Monika in gentle, skin-kind hues.",
    ctaLabel: "Shop Now",
    ctaHref: "shop.html",
    secondaryLabel: "Our Story",
    secondaryHref: "about.html",
    image: "images/hero-banner.svg",
    imageAlt: "The Closet By Monika pastel linen and cotton capsule collection"
  },

  story: {
    eyebrow: "Our Philosophy",
    title: "Small-batch clothing designed to feel like a deep breath.",
    paragraphs: [
      "Founded in a sunlit neighbourhood studio, The Closet By Monika focuses on timeless staples you actually live in—breathable organic weaves, relaxed fits, and soothing tones accented with delicate golden details.",
      "Every garment is crafted with local artisans using natural fibres that soften with every wash and transition effortlessly from quiet mornings to evening outings."
    ],
    image: "images/brand-story.svg",
    imageAlt: "Folded pastel cotton and linen garments in The Closet By Monika studio"
  },

  reviews: [
    {
      name: "Ananya R.",
      city: "Bengaluru",
      rating: 5,
      quote:
        "The Meadow Linen Midi Dress feels weightless in humid weather. The sage shade looks even prettier in person!"
    },
    {
      name: "Rohan M.",
      city: "Mumbai",
      rating: 5,
      quote:
        "Ordered two relaxed overshirts via WhatsApp—super smooth experience, quick sizing help, and lovely gold-ribbon packaging."
    },
    {
      name: "Meera K.",
      city: "Jaipur",
      rating: 5,
      quote:
        "Finally a boutique with soothing colors and soft fabrics for my daughter and me. Everything washes beautifully."
    }
  ],

  instagramStrip: [
    { image: "images/ig-1.svg", caption: "Morning linen textures", href: "shop.html?category=Women" },
    { image: "images/ig-2.svg", caption: "Weekend cotton sets", href: "shop.html?category=Men" },
    { image: "images/ig-3.svg", caption: "Playful pastel knits", href: "shop.html?category=Kids" },
    { image: "images/ig-4.svg", caption: "Woven studio totes", href: "shop.html?category=Accessories" }
  ],

  categories: [
    {
      id: "Women",
      label: "Women",
      subtitle: "Airy dresses & co-ords",
      image: "images/cat-women.svg",
      tint: "#F4D9D6"
    },
    {
      id: "Men",
      label: "Men",
      subtitle: "Relaxed shirts & chinos",
      image: "images/cat-men.svg",
      tint: "#CFE0D0"
    },
    {
      id: "Kids",
      label: "Kids",
      subtitle: "Gentle everyday cotton",
      image: "images/cat-kids.svg",
      tint: "#F6E8B1"
    },
    {
      id: "Accessories",
      label: "Accessories",
      subtitle: "Totes, scarves & caps",
      image: "images/cat-accessories.svg",
      tint: "#D7E6F0"
    }
  ]
};
