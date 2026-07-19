/* ==========================================================================
   PRODUCT DATA
   Central source of truth for the catalog. In a real app this would come
   from an API — kept as a static module here so the demo runs with zero
   backend, but every other part of the app treats it like remote data.
   ========================================================================== */

const PRODUCTS = [
  {
    id: "sn-001",
    name: "Strata Runner",
    category: "Sneakers",
    price: 128,
    compareAt: 160,
    rating: 4.8,
    reviews: 214,
    badge: "Drop 09",
    colors: ["#e7e2d8", "#2b2b2b", "#b03a2e"],
    sizes: [7, 8, 9, 10, 11, 12],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Built for pavement and everything after it. The Strata Runner pairs a responsive foam midsole with a knit upper that moves the way your foot does. Drop 09 keeps the silhouette low-profile with a reinforced heel clip for lockdown on fast turns.",
    highlights: ["Responsive dual-density foam midsole", "Engineered knit upper, breathable + water-resistant", "Reinforced heel clip for lockdown", "Recycled rubber outsole"]
  },
  {
    id: "sn-002",
    name: "Halcyon Trail",
    category: "Sneakers",
    price: 144,
    compareAt: null,
    rating: 4.6,
    reviews: 132,
    badge: "New",
    colors: ["#3d4a3a", "#8a7350"],
    sizes: [7, 8, 9, 10, 11],
    images: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A trail-ready build with a lugged outsole for grip on loose ground and a gusseted tongue that keeps debris out. The Halcyon Trail is at home on switchbacks and city blocks alike.",
    highlights: ["Multi-directional lugged outsole", "Gusseted tongue keeps out debris", "Rock plate for underfoot protection", "Quick-pull lacing system"]
  },
  {
    id: "sn-003",
    name: "Nimbus Low",
    category: "Sneakers",
    price: 98,
    compareAt: 120,
    rating: 4.5,
    reviews: 341,
    badge: "Bestseller",
    colors: ["#f4f1ea", "#14161a"],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80"
    ],
    description: "The everyday low-top. Nimbus Low trims the weight without trimming comfort, thanks to a molded sockliner and a canvas upper that breaks in fast and wears well for years.",
    highlights: ["Molded EVA sockliner", "Durable canvas upper", "Vulcanized rubber outsole", "Reinforced toe cap"]
  },
  {
    id: "sn-004",
    name: "Pivot Court",
    category: "Sneakers",
    price: 132,
    compareAt: null,
    rating: 4.7,
    reviews: 98,
    badge: null,
    colors: ["#ffffff", "#ff5a1f"],
    sizes: [8, 9, 10, 11, 12, 13],
    images: [
      "https://images.unsplash.com/photo-1517260911058-af5f9e8a3427?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Court-inspired cushioning with a wide base for lateral stability. Pivot Court is built for quick direction changes, on or off the hardwood.",
    highlights: ["Wide base for lateral stability", "Herringbone traction pattern", "Padded collar for ankle support", "Perforated forefoot for airflow"]
  },
  {
    id: "ap-001",
    name: "Fieldwork Hoodie",
    category: "Apparel",
    price: 74,
    compareAt: 90,
    rating: 4.9,
    reviews: 176,
    badge: "Bestseller",
    colors: ["#2b2b2b", "#8a7350", "#3d4a3a"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A heavyweight, garment-dyed hoodie built to soften with every wash. Brushed interior fleece and a relaxed cut make it the piece you reach for first.",
    highlights: ["14oz garment-dyed fleece", "Brushed interior for warmth", "Relaxed, unisex fit", "Kangaroo pocket + adjustable hood"]
  },
  {
    id: "ap-002",
    name: "Ridge Denim Jacket",
    category: "Apparel",
    price: 118,
    compareAt: null,
    rating: 4.6,
    reviews: 64,
    badge: "New",
    colors: ["#2b3a4a", "#14161a"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Rigid selvedge denim cut into a boxy trucker silhouette. The Ridge is made to crease, fade, and get better with age.",
    highlights: ["12oz rigid selvedge denim", "Boxy trucker silhouette", "Corozo buttons", "Chest + hand pockets"]
  },
  {
    id: "ap-003",
    name: "Motion Tee",
    category: "Apparel",
    price: 34,
    compareAt: null,
    rating: 4.4,
    reviews: 210,
    badge: null,
    colors: ["#f4f1ea", "#14161a", "#b03a2e"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A performance cotton tee with just enough stretch to move with you. Flatlock seams mean no chafing, no matter the mileage.",
    highlights: ["Cotton-elastane blend", "Flatlock seams", "Drop-tail hem", "Moisture-wicking finish"]
  },
  {
    id: "ac-001",
    name: "Compass Field Watch",
    category: "Accessories",
    price: 189,
    compareAt: 220,
    rating: 4.9,
    reviews: 88,
    badge: "Limited",
    colors: ["#2b2b2b", "#8a7350"],
    sizes: null,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1495856458515-0637185db551?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Sapphire crystal, a 41mm stainless case, and a hand-stitched leather strap. The Compass Field Watch is built to be the one piece you never take off.",
    highlights: ["41mm stainless steel case", "Sapphire crystal, scratch-resistant", "Hand-stitched Italian leather strap", "100m water resistance"]
  },
  {
    id: "ac-002",
    name: "Transit Backpack",
    category: "Accessories",
    price: 96,
    compareAt: null,
    rating: 4.7,
    reviews: 155,
    badge: "Bestseller",
    colors: ["#14161a", "#3d4a3a"],
    sizes: null,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A 24L daily carry with a padded laptop sleeve, a weatherproof base, and enough structure to stand on its own — even half empty.",
    highlights: ["24L capacity, fits 16\" laptop", "Weatherproof recycled nylon shell", "Structured base, stands upright", "Hidden security back pocket"]
  },
  {
    id: "ac-003",
    name: "Horizon Sunglasses",
    category: "Accessories",
    price: 58,
    compareAt: 72,
    rating: 4.5,
    reviews: 121,
    badge: null,
    colors: ["#2b2b2b", "#8a7350"],
    sizes: null,
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Polarized lenses set in a hand-finished acetate frame. UV400 protection with zero color distortion, so the world looks the way it should.",
    highlights: ["Polarized, UV400 protection", "Hand-finished Italian acetate", "Spring-loaded hinges", "Includes hard case + cloth"]
  },
  {
    id: "ac-004",
    name: "Ranger Cap",
    category: "Accessories",
    price: 32,
    compareAt: null,
    rating: 4.3,
    reviews: 76,
    badge: "New",
    colors: ["#3d4a3a", "#14161a", "#8a7350"],
    sizes: null,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1620327438131-cf3faa1ba86e?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A six-panel cap in brushed cotton twill with a low profile and a pre-curved brim that doesn't need breaking in.",
    highlights: ["Brushed cotton twill", "Pre-curved brim", "Adjustable strap closure", "Moisture-wicking sweatband"]
  },
  {
    id: "sn-005",
    name: "Cinder High",
    category: "Sneakers",
    price: 152,
    compareAt: null,
    rating: 4.8,
    reviews: 59,
    badge: "Limited",
    colors: ["#14161a", "#b03a2e"],
    sizes: [8, 9, 10, 11, 12],
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1580906853203-6c1631913e12?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A high-top built on the Strata platform with padded ankle support and a premium nubuck upper. Cinder High is limited to one production run per year.",
    highlights: ["Padded ankle collar", "Premium nubuck upper", "Dual-density foam midsole", "Numbered limited edition tag"]
  },
  {
    id: "ap-004",
    name: "Overland Chino",
    category: "Apparel",
    price: 84,
    compareAt: 98,
    rating: 4.6,
    reviews: 47,
    badge: null,
    colors: ["#8a7350", "#3d4a3a", "#14161a"],
    sizes: ["30", "32", "34", "36", "38"],
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A tapered chino in brushed cotton twill with a touch of stretch. Tailored enough for the office, relaxed enough for everything after.",
    highlights: ["Cotton twill with 2% stretch", "Tapered fit through the leg", "Reinforced pocket bags", "Sits at natural waist"]
  }
];

/* Fallback image if a remote photo fails to load — keeps the grid intact. */
const IMAGE_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='900'%3E%3Crect width='900' height='900' fill='%23F1EFE9'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='28' fill='%238A8578' text-anchor='middle' dy='.3em'%3EImage unavailable%3C/text%3E%3C/svg%3E";

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function formatPrice(amount) {
  return "$" + Number(amount).toFixed(2);
}
