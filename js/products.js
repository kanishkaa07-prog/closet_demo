/**
 * ============================================================================
 * PRODUCT CATALOG (SINGLE FILE FOR ALL INVENTORY)
 * ============================================================================
 * Edit, add, or remove items here without touching any HTML file.
 *
 * Fields per product:
 * - id: Unique URL-friendly slug, no spaces (e.g., "meadow-linen-midi")
 * - name: Display title
 * - price: Numeric price (currency symbol comes from js/config.js)
 * - category: Must match a category id in config.js (Women | Men | Kids | Accessories)
 * - badge: Optional short tag ("New", "Bestseller", or "")
 * - isNewArrival: Boolean to feature on the Home page New Arrivals grid
 * - soldOut: true = item is out of stock, false = available.
 *            To mark an item sold out, change its soldOut to true and redeploy.
 *            NOTE: the "Sold out" label/disabled button only appear once
 *            app.js, pages.js, store.js and styles.css have been updated to read this field.
 * - description: Short editorial product description
 * - sizes: Array of available size strings
 * - colors: Array of { name, hex } swatches
 * - image: Primary image path (real photo: images/products/<id>.jpg)
 * - fallbackImage: SVG drawing shown when the photo file is missing
 * - gallery: Array of image paths shown on the Product Detail page
 */

window.PRODUCTS = [
  // --- WOMEN ---
  {
    id: "meadow-linen-midi",
    name: "Meadow Linen Midi Dress",
    price: 2499,
    category: "Women",
    badge: "New",
    isNewArrival: true,
    soldOut: false,
    description:
      "A relaxed A-line midi dress woven from 100% breathable European flax linen. Features mother-of-pearl buttons, deep side pockets, and gentle flutter sleeves.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Pastel Sage", hex: "#CFE0D0" },
      { name: "Blush Mist", hex: "#F4D9D6" },
      { name: "Warm Cream", hex: "#EFE7DA" }
    ],
    image: "images/products/meadow-linen-midi.jpg",
    fallbackImage: "images/prod-women-dress.svg",
    gallery: [
      "images/products/meadow-linen-midi.jpg"
    ]
  },
  {
    id: "blush-cloud-coord",
    name: "Blush Cloud Cotton Co-ord Set",
    price: 2199,
    category: "Women",
    badge: "Bestseller",
    isNewArrival: true,
    soldOut: false,
    description:
      "Matching double-gauze cotton tunic and wide-leg culottes designed for effortless lounging or coffee runs. Pre-washed for an ultra-soft drape.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blush Pink", hex: "#F4D9D6" },
      { name: "Buttercream", hex: "#F6E8B1" },
      { name: "Soft Ivory", hex: "#F5F1E8" }
    ],
    image: "images/products/blush-cloud-coord.jpg",
    fallbackImage: "images/prod-women-coord.svg",
    gallery: [
      "images/products/blush-cloud-coord.jpg"
    ]
  },
  {
    id: "petal-poplin-blouse",
    name: "Petal Tie-Back Poplin Blouse",
    price: 1499,
    category: "Women",
    badge: "",
    isNewArrival: false,
    soldOut: false,
    description:
      "Crisp organic cotton poplin blouse with a delicate square neckline, softly gathered cuffs, and an adjustable tie-back detail.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Butter Yellow", hex: "#F6E8B1" },
      { name: "Cloud White", hex: "#F9F8F5" },
      { name: "Sky Blue", hex: "#D7E6F0" }
    ],
    image: "images/products/petal-poplin-blouse.jpg",
    fallbackImage: "images/prod-women-blouse.svg",
    gallery: [
      "images/products/petal-poplin-blouse.jpg"
    ]
  },

  // --- MEN ---
  {
    id: "sage-breeze-shirt",
    name: "Sage Breeze Linen Overshirt",
    price: 1899,
    category: "Men",
    badge: "New",
    isNewArrival: true,
    soldOut: false,
    description:
      "An easy-layering camp-collar overshirt in brushed cotton-linen. Tailored for a clean boxy silhouette that wears well open or buttoned.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pastel Sage", hex: "#CFE0D0" },
      { name: "Oatmeal", hex: "#E8DFD1" },
      { name: "Slate Sky", hex: "#D7E6F0" }
    ],
    image: "images/products/sage-breeze-shirt.jpg",
    fallbackImage: "images/prod-men-shirt.svg",
    gallery: [
      "images/products/sage-breeze-shirt.jpg"
    ]
  },
  {
    id: "sand-relaxed-chinos",
    name: "Sandstone Relaxed Taper Chinos",
    price: 2099,
    category: "Men",
    badge: "Bestseller",
    isNewArrival: false,
    soldOut: false,
    description:
      "Mid-weight organic cotton twill trousers with a comfortable drawstring-hidden waistband and a clean tapered ankle cut.",
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Warm Sand", hex: "#E4D7C5" },
      { name: "Sage Stone", hex: "#C5D4C6" },
      { name: "Charcoal", hex: "#5A5A5A" }
    ],
    image: "images/products/sand-relaxed-chinos.jpg",
    fallbackImage: "images/prod-men-chinos.svg",
    gallery: [
      "images/products/sand-relaxed-chinos.jpg"
    ]
  },
  {
    id: "sky-chambray-kurta",
    name: "Sky Chambray Everyday Kurta Shirt",
    price: 1699,
    category: "Men",
    badge: "",
    isNewArrival: true,
    soldOut: false,
    description:
      "A modern mandarin-collar short kurta crafted from lightweight handloom-feel chambray. Ideal for warm afternoons and casual gatherings.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Soft Sky", hex: "#D7E6F0" },
      { name: "Cream", hex: "#F3EDE2" },
      { name: "Mint Sage", hex: "#CFE0D0" }
    ],
    image: "images/products/sky-chambray-kurta.jpg",
    fallbackImage: "images/prod-men-kurta.svg",
    gallery: [
      "images/products/sky-chambray-kurta.jpg"
    ]
  },

  // --- KIDS ---
  {
    id: "buttercup-romper",
    name: "Buttercup Muslin Dungaree Romper",
    price: 1199,
    category: "Kids",
    badge: "New",
    isNewArrival: true,
    soldOut: false,
    description:
      "Ultra-gentle triple-layer organic muslin romper with wooden shoulder buttons and roomy gussets for carefree playtime.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Butter Yellow", hex: "#F6E8B1" },
      { name: "Pastel Sage", hex: "#CFE0D0" },
      { name: "Blush", hex: "#F4D9D6" }
    ],
    image: "images/products/buttercup-romper.jpg",
    fallbackImage: "images/prod-kids-romper.svg",
    gallery: [
      "images/products/buttercup-romper.jpg"
    ]
  },
  {
    id: "cloud-knit-cardigan",
    name: "Cloud Soft Organic Knit Cardigan",
    price: 1399,
    category: "Kids",
    badge: "",
    isNewArrival: false,
    soldOut: false,
    description:
      "Feather-light combed cotton cardigan with cozy rib-knit cuffs and coconut shell buttons. Breathable warmth for breezy evenings.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Blush Pink", hex: "#F4D9D6" },
      { name: "Sky Mist", hex: "#D7E6F0" },
      { name: "Cream", hex: "#F2ECE1" }
    ],
    image: "images/products/cloud-knit-cardigan.jpg",
    fallbackImage: "images/prod-kids-cardigan.svg",
    gallery: [
      "images/products/cloud-knit-cardigan.jpg"
    ]
  },
  {
    id: "sprout-cotton-pj",
    name: "Sprout Printed Sleepwear Set",
    price: 999,
    category: "Kids",
    badge: "Bestseller",
    isNewArrival: false,
    soldOut: false,
    description:
      "Two-piece short-sleeve sleep set printed with eco-friendly botanical dyes on 100% GOTS-style combed cotton jersey.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Sage Leaf", hex: "#CFE0D0" },
      { name: "Butter", hex: "#F6E8B1" }
    ],
    image: "images/products/sprout-cotton-pj.jpg",
    fallbackImage: "images/prod-kids-pajama.svg",
    gallery: [
      "images/products/sprout-cotton-pj.jpg"
    ]
  },

  // --- ACCESSORIES ---
  {
    id: "atelier-canvas-tote",
    name: "Atelier Heavy Canvas Market Tote",
    price: 799,
    category: "Accessories",
    badge: "New",
    isNewArrival: true,
    soldOut: false,
    description:
      "Structured 14oz unbleached cotton canvas tote with wide shoulder straps, an interior zip pocket, and subtle tone-on-tone stitching.",
    sizes: ["One Size"],
    colors: [
      { name: "Natural Ecru", hex: "#EFE8DA" },
      { name: "Sage Green", hex: "#CFE0D0" },
      { name: "Blush", hex: "#F4D9D6" }
    ],
    image: "images/products/atelier-canvas-tote.jpg",
    fallbackImage: "images/prod-acc-tote.svg",
    gallery: [
      "images/products/atelier-canvas-tote.jpg"
    ]
  },
  {
    id: "linen-meadow-scarf",
    name: "Featherweight Linen Wrap Scarf",
    price: 899,
    category: "Accessories",
    badge: "",
    isNewArrival: false,
    soldOut: false,
    description:
      "Generously sized hand-fringed linen scarf that drapes lightly over summer dresses or adds soft color to neutral outfits.",
    sizes: ["One Size"],
    colors: [
      { name: "Blush Rose", hex: "#F4D9D6" },
      { name: "Sky Blue", hex: "#D7E6F0" },
      { name: "Buttercream", hex: "#F6E8B1" }
    ],
    image: "images/products/linen-meadow-scarf.jpg",
    fallbackImage: "images/prod-acc-scarf.svg",
    gallery: [
      "images/products/linen-meadow-scarf.jpg"
    ]
  },
  {
    id: "sunbeam-bucket-hat",
    name: "Sunbeam Washed Cotton Bucket Hat",
    price: 699,
    category: "Accessories",
    badge: "",
    isNewArrival: false,
    soldOut: false,
    description:
      "Packable sun hat crafted from garment-washed organic twill with gentle top-stitched brim and breathable cotton lining.",
    sizes: ["S/M", "M/L"],
    colors: [
      { name: "Butter Yellow", hex: "#F6E8B1" },
      { name: "Sage", hex: "#CFE0D0" },
      { name: "Oatmeal", hex: "#EAE1D3" }
    ],
    image: "images/products/sunbeam-bucket-hat.jpg",
    fallbackImage: "images/prod-acc-hat.svg",
    gallery: [
      "images/products/sunbeam-bucket-hat.jpg"
    ]
  }
];