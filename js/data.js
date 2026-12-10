/* ============================================================
   js/data.js
   Product catalog and shared data for the OUTFIT store.
   Exposes window.OUTFIT so every page can read it.
   ============================================================ */

// Build an image path for a product slug (images live in images/)
function img(slug) {
  return `images/${slug}.jpg`;
}

// Build a product object with sensible defaults
function p(id, name, category, sub, price, extra = {}) {
  return {
    id,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name,
    category,        // "men" | "women" | "unisex" | "accessories"
    sub,             // subcategory, e.g. "tops", "outerwear", "bags"
    price,           // current price in USD
    salePrice: null, // set when the item is on sale
    rating: 4.5,
    reviews: 0,
    isNew: false,
    isBestseller: false,
    collection: "essentials",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black"],
    image: null,     // filled below from the slug
    ...extra
  };
}

const CATEGORIES = [
  { key: "men", label: "Men" },
  { key: "women", label: "Women" },
  { key: "unisex", label: "Unisex" },
  { key: "accessories", label: "Accessories" }
];

const SUBCATEGORIES = {
  men: ["tops", "bottoms", "outerwear", "knitwear", "footwear"],
  women: ["tops", "dresses", "bottoms", "outerwear", "footwear"],
  unisex: ["tees", "hoodies", "joggers", "denim", "caps"],
  accessories: ["bags", "jewelry", "eyewear", "belts", "scarves"]
};

const COLLECTIONS = [
  { key: "essentials", title: "Essentials", blurb: "Everyday pieces built to last.", image: img("collection-essentials") },
  { key: "summer-edit", title: "Summer Edit", blurb: "Light fabrics for warm days.", image: img("collection-summer") },
  { key: "tailored", title: "Tailored", blurb: "Sharp cuts for the office and beyond.", image: img("collection-tailored") },
  { key: "street", title: "Street", blurb: "Relaxed fits with an urban edge.", image: img("collection-street") },
  { key: "evening", title: "Evening", blurb: "Statement looks for later plans.", image: img("collection-evening") },
  { key: "outdoor", title: "Outdoor", blurb: "Layers ready for the elements.", image: img("collection-outdoor") },
  { key: "minimal", title: "Minimal", blurb: "Neutral tones and clean lines.", image: img("collection-minimal") },
  { key: "denim-lab", title: "Denim Lab", blurb: "Washes and fits from our denim studio.", image: img("collection-denim") },
  { key: "knit-club", title: "Knit Club", blurb: "Soft knits for slow weekends.", image: img("collection-knit") },
  { key: "sport", title: "Sport", blurb: "Performance wear that keeps up.", image: img("collection-sport") },
  { key: "workwear", title: "Workwear", blurb: "Durable pieces for hard days.", image: img("collection-workwear") },
  { key: "resort", title: "Resort", blurb: "Easy linen and prints for travel.", image: img("collection-resort") },
  { key: "heritage", title: "Heritage", blurb: "Classic silhouettes with a story.", image: img("collection-heritage") },
  { key: "gift-edit", title: "Gift Edit", blurb: "Thoughtful picks to give or keep.", image: img("collection-gift") }
];

const SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const SIZES_FOOTWEAR = ["38", "39", "40", "41", "42", "43", "44"];
const SIZES_ONE = ["One Size"];

const PRODUCTS = [
  // ---- Men ----
  p(1, "Classic Oxford Shirt", "men", "tops", 79, {
    rating: 4.8, reviews: 214, isBestseller: true, collection: "tailored",
    colors: ["White", "Light Blue"]
  }),
  p(2, "Slim Chino Trousers", "men", "bottoms", 89, {
    rating: 4.6, reviews: 143, collection: "tailored", colors: ["Khaki", "Navy", "Black"]
  }),
  p(3, "Merino Crew Knit", "men", "knitwear", 98, {
    rating: 4.7, reviews: 88, isNew: true, collection: "knit-club",
    colors: ["Oatmeal", "Charcoal"]
  }),
  p(4, "Technical Shell Jacket", "men", "outerwear", 189, {
    rating: 4.9, reviews: 301, isBestseller: true, collection: "outdoor",
    colors: ["Black", "Olive"]
  }),
  p(5, "Relaxed Linen Shirt", "men", "tops", 84, {
    rating: 4.4, reviews: 62, salePrice: 67, collection: "summer-edit",
    colors: ["Sand", "Sky"]
  }),
  p(6, "Leather Derby Shoes", "men", "footwear", 165, {
    rating: 4.7, reviews: 117, collection: "heritage", colors: ["Brown", "Black"],
    sizes: SIZES_FOOTWEAR
  }),
  p(7, "Tapered Cargo Pants", "men", "bottoms", 95, {
    rating: 4.3, reviews: 39, isNew: true, collection: "street",
    colors: ["Stone", "Black"]
  }),
  p(8, "Wool Overcoat", "men", "outerwear", 285, {
    rating: 4.8, reviews: 76, collection: "tailored", colors: ["Camel", "Charcoal"]
  }),
  p(9, "Ribbed Polo Knit", "men", "knitwear", 72, {
    rating: 4.5, reviews: 54, collection: "minimal", colors: ["Ivory", "Forest"]
  }),
  p(10, "Canvas Sneakers", "men", "footwear", 78, {
    rating: 4.5, reviews: 260, isBestseller: true, collection: "street",
    colors: ["White", "Navy"], sizes: SIZES_FOOTWEAR
  }),

  // ---- Women ----
  p(11, "Silk Wrap Blouse", "women", "tops", 118, {
    rating: 4.8, reviews: 189, isBestseller: true, collection: "evening",
    colors: ["Ivory", "Burgundy"]
  }),
  p(12, "Pleated Midi Skirt", "women", "bottoms", 92, {
    rating: 4.6, reviews: 97, collection: "tailored", colors: ["Olive", "Black"]
  }),
  p(13, "Linen Summer Dress", "women", "dresses", 136, {
    rating: 4.7, reviews: 224, salePrice: 109, collection: "summer-edit",
    colors: ["Sage", "White"]
  }),
  p(14, "Cropped Wool Blazer", "women", "outerwear", 210, {
    rating: 4.8, reviews: 133, isNew: true, collection: "tailored",
    colors: ["Black", "Camel"]
  }),
  p(15, "Ribbed Knit Cardigan", "women", "tops", 96, {
    rating: 4.5, reviews: 71, collection: "knit-club", colors: ["Cream", "Rose"]
  }),
  p(16, "High-Rise Straight Jeans", "women", "bottoms", 105, {
    rating: 4.6, reviews: 318, isBestseller: true, collection: "denim-lab",
    colors: ["Indigo", "Black"]
  }),
  p(17, "Strappy Heeled Sandals", "women", "footwear", 124, {
    rating: 4.4, reviews: 58, collection: "summer-edit", colors: ["Tan", "Black"],
    sizes: SIZES_FOOTWEAR
  }),
  p(18, "Satin Slip Dress", "women", "dresses", 168, {
    rating: 4.7, reviews: 105, collection: "evening", colors: ["Champagne", "Midnight"]
  }),
  p(19, "Quilted Puffer Vest", "women", "outerwear", 142, {
    rating: 4.6, reviews: 92, collection: "outdoor", colors: ["Navy", "Sage"]
  }),
  p(20, "Tiered Chiffon Top", "women", "tops", 74, {
    rating: 4.3, reviews: 46, isNew: true, collection: "resort", colors: ["Blush", "Sky"]
  }),

  // ---- Unisex ----
  p(21, "Heavyweight Logo Tee", "unisex", "tees", 45, {
    rating: 4.6, reviews: 412, isBestseller: true, collection: "essentials",
    colors: ["Black", "White", "Bone"]
  }),
  p(22, "Oversized Hoodie", "unisex", "hoodies", 88, {
    rating: 4.7, reviews: 356, collection: "street", colors: ["Stone", "Black", "Moss"]
  }),
  p(23, "Relaxed Jogger Pants", "unisex", "joggers", 72, {
    rating: 4.5, reviews: 201, salePrice: 58, collection: "sport",
    colors: ["Heather Grey", "Black"]
  }),
  p(24, "Vintage Wash Denim Jacket", "unisex", "denim", 128, {
    rating: 4.6, reviews: 142, collection: "denim-lab", colors: ["Mid Blue", "Ecru"]
  }),
  p(25, "Five-Panel Canvas Cap", "unisex", "caps", 34, {
    rating: 4.4, reviews: 88, collection: "essentials", colors: ["Sand", "Navy"],
    sizes: SIZES_ONE
  }),
  p(26, "Utility Work Jacket", "unisex", "outerwear", 165, {
    rating: 4.7, reviews: 67, isNew: true, collection: "workwear",
    colors: ["Duck Brown", "Black"]
  }),
  p(27, "Performance Training Tee", "unisex", "tees", 52, {
    rating: 4.5, reviews: 129, collection: "sport", colors: ["Graphite", "Teal"]
  }),
  p(28, "Brushed Fleece Crew", "unisex", "hoodies", 79, {
    rating: 4.6, reviews: 97, collection: "outdoor", colors: ["Slate", "Forest"]
  }),

  // ---- Accessories ----
  p(29, "Leather Crossbody Bag", "accessories", "bags", 149, {
    rating: 4.8, reviews: 176, isBestseller: true, collection: "gift-edit",
    colors: ["Tan", "Black"], sizes: SIZES_ONE
  }),
  p(30, "Canvas Weekender", "accessories", "bags", 118, {
    rating: 4.5, reviews: 74, collection: "outdoor", colors: ["Olive", "Navy"],
    sizes: SIZES_ONE
  }),
  p(31, "Gold Hoop Earrings", "accessories", "jewelry", 56, {
    rating: 4.7, reviews: 233, isNew: true, collection: "evening",
    colors: ["Gold", "Silver"], sizes: SIZES_ONE
  }),
  p(32, "Acetate Round Sunglasses", "accessories", "eyewear", 92, {
    rating: 4.6, reviews: 118, salePrice: 74, collection: "summer-edit",
    colors: ["Tortoise", "Black"], sizes: SIZES_ONE
  }),
  p(33, "Woven Leather Belt", "accessories", "belts", 48, {
    rating: 4.4, reviews: 54, collection: "heritage", colors: ["Brown", "Black"],
    sizes: ["S", "M", "L"]
  }),
  p(34, "Cashmere-Blend Scarf", "accessories", "scarves", 84, {
    rating: 4.8, reviews: 141, collection: "knit-club", colors: ["Oat", "Plum"],
    sizes: SIZES_ONE
  })
].map(item => ({ ...item, image: img(item.slug) }));

// Shared export for every page
window.OUTFIT = {
  CATEGORIES,
  SUBCATEGORIES,
  COLLECTIONS,
  PRODUCTS,
  SIZES_APPAREL,
  SIZES_FOOTWEAR,
  SIZES_ONE,
  img
};