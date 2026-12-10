/* Product catalogue for the clothing brand.
   Exposes window.OUTFIT with products, collections and categories.
   Image paths are relative (images/...). Missing images fall back to the placeholder. */

function img(name) {
  return "images/" + name;
}

const PLACEHOLDER = "images/placeholder.jpg";

// Build a product object. Keeps the shape used by home.js, shop.js and store.js.
function p(id, name, cat, gender, price, opts) {
  opts = opts || {};
  return {
    id: id,
    name: name,
    cat: cat,
    gender: gender,
    price: price,
    sale: opts.sale || null,
    rating: opts.rating || 4.5,
    reviews: opts.reviews || 0,
    tags: opts.tags || [],
    collections: opts.collections || [],
    colors: opts.colors || ["Black", "White"],
    sizes: opts.sizes || ["S", "M", "L", "XL"],
    image: img(opts.image || (id + ".jpg")),
    description: opts.description || (name + " crafted for everyday comfort and a refined fit."),
    fallback: PLACEHOLDER
  };
}

const STD = ["S", "M", "L", "XL", "XXL"];
const WOMEN_SZ = ["XS", "S", "M", "L", "XL"];

// ---------- MEN ----------
const M = [
  p("m-tee-01", "Essential Crew Tee", "T-Shirts", "men", 24, { rating: 4.7, reviews: 312, tags: ["Best Seller"], collections: ["best-sellers", "classic", "everyday"], colors: ["Black", "White", "Navy"], sizes: STD }),
  p("m-tee-02", "Heavyweight Pocket Tee", "T-Shirts", "men", 34, { sale: 27, rating: 4.6, reviews: 98, collections: ["premium", "everyday"], colors: ["Stone", "Olive"], sizes: STD }),
  p("m-tee-03", "Graphic Street Tee", "T-Shirts", "men", 29, { rating: 4.3, reviews: 64, tags: ["New"], collections: ["new-arrivals", "trending"], colors: ["Black", "Cream"], sizes: STD }),
  p("m-polo-01", "Classic Piqué Polo", "Polo Shirts", "men", 45, { rating: 4.8, reviews: 201, tags: ["Best Seller"], collections: ["best-sellers", "classic", "formal"], colors: ["Navy", "White", "Sage"], sizes: STD }),
  p("m-polo-02", "Merino Blend Polo", "Polo Shirts", "men", 68, { sale: 54, rating: 4.7, reviews: 45, collections: ["premium", "luxury"], colors: ["Charcoal", "Burgundy"], sizes: STD }),
  p("m-polo-03", "Striped Summer Polo", "Polo Shirts", "men", 39, { rating: 4.2, reviews: 28, tags: ["New"], collections: ["summer", "new-arrivals"], colors: ["Blue Stripe", "Red Stripe"], sizes: STD }),
  p("m-shirt-01", "Oxford Casual Shirt", "Casual Shirts", "men", 58, { rating: 4.6, reviews: 143, tags: ["Best Seller"], collections: ["best-sellers", "casual"], colors: ["Sky Blue", "White", "Pink"], sizes: STD }),
  p("m-shirt-02", "Linen Resort Shirt", "Casual Shirts", "men", 62, { sale: 49, rating: 4.4, reviews: 36, collections: ["summer", "casual"], colors: ["Ecru", "Sand"], sizes: STD }),
  p("m-shirt-03", "Denim Overshirt", "Casual Shirts", "men", 76, { rating: 4.5, reviews: 57, tags: ["Trending"], collections: ["trending", "everyday"], colors: ["Indigo", "Washed Black"], sizes: STD }),
  p("m-fshirt-01", "Slim Poplin Dress Shirt", "Formal Shirts", "men", 72, { rating: 4.7, reviews: 119, collections: ["formal", "classic"], colors: ["White", "Light Blue"], sizes: STD }),
  p("m-fshirt-02", "Egyptian Cotton Shirt", "Formal Shirts", "men", 118, { rating: 4.9, reviews: 22, tags: ["Premium"], collections: ["luxury", "premium", "signature"], colors: ["White", "Ivory"], sizes: STD }),
  p("m-hood-01", "Everyday Pullover Hoodie", "Hoodies", "men", 65, { rating: 4.8, reviews: 276, tags: ["Best Seller"], collections: ["best-sellers", "winter", "casual"], colors: ["Black", "Grey", "Forest"], sizes: STD }),
  p("m-hood-02", "Zip Track Hoodie", "Hoodies", "men", 84, { sale: 67, rating: 4.4, reviews: 52, tags: ["Trending"], collections: ["trending", "casual"], colors: ["Charcoal", "Navy"], sizes: STD }),
  p("m-sweat-01", "Brushed Crew Sweatshirt", "Sweatshirts", "men", 56, { rating: 4.5, reviews: 88, collections: ["winter", "everyday"], colors: ["Oatmeal", "Black"], sizes: STD }),
  p("m-sweat-02", "Heritage Logo Sweatshirt", "Sweatshirts", "men", 62, { rating: 4.3, reviews: 40, tags: ["New"], collections: ["new-arrivals", "casual"], colors: ["Navy", "Burgundy"], sizes: STD }),
  p("m-jack-01", "Waterproof Field Jacket", "Jackets", "men", 149, { sale: 119, rating: 4.7, reviews: 84, tags: ["Best Seller"], collections: ["best-sellers", "winter"], colors: ["Olive", "Black"], sizes: STD }),
  p("m-jack-02", "Quilted Bomber Jacket", "Jackets", "men", 132, { rating: 4.6, reviews: 61, collections: ["winter", "trending"], colors: ["Navy", "Khaki"], sizes: STD }),
  p("m-jack-03", "Wool Chore Coat", "Jackets", "men", 189, { rating: 4.8, reviews: 33, tags: ["Premium"], collections: ["premium", "signature", "winter"], colors: ["Camel", "Charcoal"], sizes: STD }),
  p("m-blaz-01", "Unstructured Navy Blazer", "Blazers", "men", 195, { rating: 4.7, reviews: 47, tags: ["Best Seller"], collections: ["formal", "classic", "best-sellers"], colors: ["Navy", "Grey"], sizes: STD }),
  p("m-blaz-02", "Wool Check Blazer", "Blazers", "men", 245, { sale: 199, rating: 4.6, reviews: 19, collections: ["luxury", "limited"], colors: ["Brown Check"], sizes: STD }),
  p("m-jeans-01", "Straight Fit Selvedge Jeans", "Jeans", "men", 98, { rating: 4.6, reviews: 167, tags: ["Best Seller"], collections: ["best-sellers", "casual"], colors: ["Indigo", "Black"], sizes: ["28", "30", "32", "34", "36"] }),
  p("m-jeans-02", "Relaxed Taper Jeans", "Jeans", "men", 85, { sale: 68, rating: 4.3, reviews: 74, collections: ["everyday"], colors: ["Mid Wash", "Grey"], sizes: ["28", "30", "32", "34", "36"] }),
  p("m-trou-01", "Tailored Wool Trousers", "Trousers", "men", 110, { rating: 4.7, reviews: 58, tags: ["Premium"], collections: ["formal", "premium"], colors: ["Charcoal", "Navy"], sizes: ["28", "30", "32", "34", "36"] }),
  p("m-trou-02", "Pleated Crease Trousers", "Trousers", "men", 92, { rating: 4.4, reviews: 31, collections: ["classic", "formal"], colors: ["Stone", "Black"], sizes: ["28", "30", "32", "34", "36"] }),
  p("m-chino-01", "Stretch Slim Chinos", "Chinos", "men", 69, { rating: 4.6, reviews: 205, tags: ["Best Seller"], collections: ["best-sellers", "casual", "everyday"], colors: ["Khaki", "Olive", "Navy"], sizes: ["28", "30", "32", "34", "36"] }),
  p("m-chino-02", "Garment Dyed Chinos", "Chinos", "men", 74, { sale: 58, rating: 4.4, reviews: 49, tags: ["Trending"], collections: ["trending", "summer"], colors: ["Sand", "Sage"], sizes: ["28", "30", "32", "34", "36"] }),
  p("m-short-01", "Cargo Utility Shorts", "Shorts", "men", 52, { rating: 4.3, reviews: 90, collections: ["summer", "casual"], colors: ["Khaki", "Black"], sizes: STD }),
  p("m-short-02", "Linen Drawstring Shorts", "Shorts", "men", 48, { sale: 38, rating: 4.5, reviews: 26, tags: ["New"], collections: ["summer", "new-arrivals"], colors: ["Beige", "Navy"], sizes: STD }),
  p("m-trad-01", "Embroidered Kurta Set", "Traditional Wear", "men", 129, { rating: 4.8, reviews: 73, tags: ["Festive"], collections: ["festive", "signature"], colors: ["Ivory", "Maroon"], sizes: STD }),
  p("m-trad-02", "Nehru Jacket", "Traditional Wear", "men", 115, { rating: 4.5, reviews: 34, collections: ["festive", "premium"], colors: ["Black", "Gold Thread"], sizes: STD }),
  p("m-acc-01", "Leather Belt", "Accessories", "men", 42, { rating: 4.6, reviews: 112, tags: ["Best Seller"], collections: ["best-sellers", "classic"], colors: ["Tan", "Black"], sizes: ["S", "M", "L"] }),
  p("m-acc-02", "Knit Beanie", "Accessories", "men", 22, { rating: 4.4, reviews: 58, collections: ["winter", "casual"], colors: ["Grey", "Black", "Rust"], sizes: ["One Size"] }),
  p("m-acc-03", "Silk Pocket Square", "Accessories", "men", 28, { rating: 4.7, reviews: 19, tags: ["Premium"], collections: ["luxury", "formal"], colors: ["Burgundy", "Navy"], sizes: ["One Size"] }),
  p("m-acc-04", "Wool Scarf", "Accessories", "men", 46, { sale: 36, rating: 4.5, reviews: 41, collections: ["winter", "premium"], colors: ["Charcoal", "Camel"], sizes: ["One Size"] })
];

// ---------- WOMEN ----------
const W = [
  p("w-dress-01", "Wrap Midi Dress", "Dresses", "women", 84, { rating: 4.8, reviews: 245, tags: ["Best Seller"], collections: ["best-sellers", "summer", "formal"], colors: ["Emerald", "Black", "Floral"], sizes: WOMEN_SZ }),
  p("w-dress-02", "Satin Slip Dress", "Dresses", "women", 96, { sale: 74, rating: 4.6, reviews: 110, tags: ["Trending"], collections: ["trending", "luxury"], colors: ["Champagne", "Black"], sizes: WOMEN_SZ }),
  p("w-dress-03", "Linen Shirt Dress", "Dresses", "women", 78, { rating: 4.5, reviews: 67, tags: ["New"], collections: ["new-arrivals", "summer", "casual"], colors: ["Sand", "Sky"], sizes: WOMEN_SZ }),
  p("w-dress-04", "Evening Column Gown", "Dresses", "women", 189, { rating: 4.9, reviews: 38, tags: ["Premium"], collections: ["premium", "festive", "signature"], colors: ["Midnight", "Wine"], sizes: WOMEN_SZ }),
  p("w-top-01", "Ribbed Scoop Top", "Tops", "women", 36, { rating: 4.6, reviews: 182, tags: ["Best Seller"], collections: ["best-sellers", "everyday"], colors: ["White", "Black", "Blush"], sizes: WOMEN_SZ }),
  p("w-top-02", "Silk Blend Camisole", "Tops", "women", 49, { sale: 39, rating: 4.4, reviews: 56, collections: ["summer", "luxury"], colors: ["Ivory", "Sage"], sizes: WOMEN_SZ }),
  p("w-top-03", "Puff Sleeve Blouse", "Tops", "women", 58, { rating: 4.5, reviews: 74, tags: ["Trending"], collections: ["trending", "casual"], colors: ["Lilac", "White"], sizes: WOMEN_SZ }),
  p("w-tee-01", "Organic Cotton Tee", "T-Shirts", "women", 26, { rating: 4.7, reviews: 214, tags: ["Best Seller"], collections: ["best-sellers", "classic", "everyday"], colors: ["White", "Black", "Heather"], sizes: WOMEN_SZ }),
  p("w-tee-02", "Crop Graphic Tee", "T-Shirts", "women", 29, { rating: 4.3, reviews: 45, tags: ["New"], collections: ["new-arrivals", "casual"], colors: ["Pink", "Mint"], sizes: WOMEN_SZ }),
  p("w-shirt-01", "Crisp Button Shirt", "Shirts", "women", 62, { rating: 4.6, reviews: 98, collections: ["classic", "formal"], colors: ["White", "Blue Stripe"], sizes: WOMEN_SZ }),
  p("w-shirt-02", "Oversized Denim Shirt", "Shirts", "women", 68, { sale: 52, rating: 4.4, reviews: 39, tags: ["Trending"], collections: ["trending", "casual"], colors: ["Light Wash"], sizes: WOMEN_SZ }),
  p("w-co-01", "Knit Co-Ord Set", "Co-Ord Sets", "women", 98, { rating: 4.7, reviews: 133, tags: ["Best Seller"], collections: ["best-sellers", "casual", "winter"], colors: ["Oat", "Charcoal"], sizes: WOMEN_SZ }),
  p("w-co-02", "Linen Co-Ord Set", "Co-Ord Sets", "women", 112, { sale: 88, rating: 4.5, reviews: 47, collections: ["summer", "new-arrivals"], colors: ["Ecru", "Terracotta"], sizes: WOMEN_SZ }),
  p("w-2p-01", "Tailored Two-Piece Suit", "Two-Piece Sets", "women", 165, { rating: 4.8, reviews: 52, tags: ["Premium"], collections: ["formal", "premium", "signature"], colors: ["Black", "Navy"], sizes: WOMEN_SZ }),
  p("w-2p-02", "Satin Lounge Set", "Two-Piece Sets", "women", 82, { rating: 4.4, reviews: 66, collections: ["casual", "luxury"], colors: ["Mocha", "Sage"], sizes: WOMEN_SZ }),
  p("w-3p-01", "Embroidered Three-Piece", "Three-Piece Sets", "women", 189, { rating: 4.9, reviews: 29, tags: ["Festive"], collections: ["festive", "signature"], colors: ["Rose", "Ivory"], sizes: WOMEN_SZ }),
  p("w-3p-02", "Cotton Lawn Three-Piece", "Three-Piece Sets", "women", 124, { sale: 96, rating: 4.6, reviews: 41, collections: ["summer", "classic"], colors: ["Mint", "Peach"], sizes: WOMEN_SZ }),
  p("w-kurti-01", "Printed Cotton Kurti", "Kurtis", "women", 54, { rating: 4.6, reviews: 120, tags: ["Best Seller"], collections: ["best-sellers", "everyday"], colors: ["Teal", "Mustard"], sizes: WOMEN_SZ }),
  p("w-kurti-02", "Embroidered Silk Kurti", "Kurtis", "women", 96, { sale: 75, rating: 4.7, reviews: 58, tags: ["Festive"], collections: ["festive", "premium"], colors: ["Maroon", "Green"], sizes: WOMEN_SZ }),
  p("w-abaya-01", "Classic Open Abaya", "Abayas", "women", 118, { rating: 4.8, reviews: 88, tags: ["Best Seller"], collections: ["best-sellers", "classic"], colors: ["Black", "Navy"], sizes: ["S", "M", "L", "XL"] }),
  p("w-abaya-02", "Crepe Embroidered Abaya", "Abayas", "women", 158, { rating: 4.7, reviews: 31, collections: ["premium", "festive"], colors: ["Charcoal", "Olive"], sizes: ["S", "M", "L", "XL"] }),
  p("w-trou-01", "Wide Leg Trousers", "Trousers", "women", 79, { rating: 4.5, reviews: 102, tags: ["Trending"], collections: ["trending", "formal"], colors: ["Black", "Beige"], sizes: WOMEN_SZ }),
  p("w-trou-02", "High Waist Pleat Trousers", "Trousers", "women", 86, { sale: 67, rating: 4.4, reviews: 44, collections: ["classic", "everyday"], colors: ["Taupe", "Navy"], sizes: WOMEN_SZ }),
  p("w-jean-01", "High Rise Straight Jeans", "Jeans", "women", 89, { rating: 4.6, reviews: 191, tags: ["Best Seller"], collections: ["best-sellers", "everyday"], colors: ["Mid Wash", "Dark Indigo"], sizes: ["24", "25", "26", "27", "28", "29", "30"] }),
  p("w-jean-02", "Flared Denim Jeans", "Jeans", "women", 94, { sale: 72, rating: 4.3, reviews: 53, tags: ["Trending"], collections: ["trending", "casual"], colors: ["Light Wash"], sizes: ["24", "25", "26", "27", "28", "29", "30"] }),
  p("w-skirt-01", "Pleated Midi Skirt", "Skirts", "women", 72, { rating: 4.7, reviews: 79, tags: ["Best Seller"], collections: ["best-sellers", "classic", "formal"], colors: ["Black", "Camel"], sizes: WOMEN_SZ }),
  p("w-skirt-02", "Satin Mini Skirt", "Skirts", "women", 56, { rating: 4.3, reviews: 34, tags: ["New"], collections: ["new-arrivals", "summer"], colors: ["Champagne", "Forest"], sizes: WOMEN_SZ }),
  p("w-sweat-01", "Cable Knit Sweater", "Sweaters", "women", 84, { rating: 4.6, reviews: 147, tags: ["Best Seller"], collections: ["best-sellers", "winter"], colors: ["Cream", "Rust"], sizes: WOMEN_SZ }),
  p("w-sweat-02", "Merino Roll Neck", "Sweaters", "women", 96, { sale: 75, rating: 4.8, reviews: 61, collections: ["luxury", "winter", "premium"], colors: ["Oatmeal", "Black"], sizes: WOMEN_SZ }),
  p("w-jack-01", "Tailored Blazer Jacket", "Jackets", "women", 168, { rating: 4.7, reviews: 56, tags: ["Premium"], collections: ["formal", "premium"], colors: ["Ivory", "Black"], sizes: WOMEN_SZ }),
  p("w-jack-02", "Denim Trucker Jacket", "Jackets", "women", 98, { sale: 78, rating: 4.4, reviews: 82, collections: ["casual", "trending"], colors: ["Light Wash"], sizes: WOMEN_SZ }),
  p("w-bag-01", "Structured Leather Tote", "Handbags", "women", 148, { rating: 4.8, reviews: 95, tags: ["Best Seller"], collections: ["best-sellers", "luxury", "signature"], colors: ["Tan", "Black"], sizes: ["One Size"] }),
  p("w-bag-02", "Quilted Shoulder Bag", "Handbags", "women", 119, { sale: 92, rating: 4.5, reviews: 63, tags: ["Trending"], collections: ["trending", "premium"], colors: ["Cream", "Burgundy"], sizes: ["One Size"] }),
  p("w-bag-03", "Mini Crossbody Bag", "Handbags", "women", 76, { rating: 4.4, reviews: 38, tags: ["New"], collections: ["new-arrivals", "casual"], colors: ["Sage", "Black"], sizes: ["One Size"] }),
  p("w-acc-01", "Silk Hair Scarf", "Accessories", "women", 34, { rating: 4.6, reviews: 71, collections: ["classic", "luxury"], colors: ["Print Blue", "Print Red"], sizes: ["One Size"] }),
  p("w-acc-02", "Gold Hoop Earrings", "Accessories", "women", 38, { sale: 29, rating: 4.5, reviews: 102, tags: ["Best Seller"], collections: ["best-sellers", "festive"], colors: ["Gold"], sizes: ["One Size"] }),
  p("w-acc-03", "Leather Waist Belt", "Accessories", "women", 44, { rating: 4.4, reviews: 27, collections: ["classic", "everyday"], colors: ["Black", "Tan"], sizes: ["S", "M", "L"] })
];

// ---------- UNISEX ----------
const U = [
  p("u-ot-01", "Oversized Heavy Tee", "Oversized T-Shirts", "unisex", 36, { rating: 4.7, reviews: 233, tags: ["Best Seller"], collections: ["best-sellers", "streetwear", "trending"], colors: ["Black", "Bone", "Sage"], sizes: STD }),
  p("u-ot-02", "Dropped Shoulder Tee", "Oversized T-Shirts", "unisex", 32, { sale: 25, rating: 4.4, reviews: 88, tags: ["New"], collections: ["new-arrivals", "streetwear"], colors: ["Washed Black", "Off White"], sizes: STD }),
  p("u-hood-01", "Oversized Zip Hoodie", "Hoodies", "unisex", 79, { rating: 4.8, reviews: 301, tags: ["Best Seller"], collections: ["best-sellers", "winter", "streetwear"], colors: ["Black", "Stone", "Moss"], sizes: STD }),
  p("u-hood-02", "Boxy Pullover Hoodie", "Hoodies", "unisex", 72, { sale: 56, rating: 4.5, reviews: 110, tags: ["Trending"], collections: ["trending", "casual"], colors: ["Cream", "Grey"], sizes: STD }),
  p("u-sweat-01", "Heavyweight Crew Sweatshirt", "Sweatshirts", "unisex", 58, { rating: 4.6, reviews: 139, collections: ["winter", "everyday"], colors: ["Black", "Oat", "Navy"], sizes: STD }),
  p("u-sweat-02", "Washed Graphic Sweatshirt", "Sweatshirts", "unisex", 64, { rating: 4.3, reviews: 52, tags: ["New"], collections: ["new-arrivals", "streetwear"], colors: ["Faded Black", "Rust"], sizes: STD }),
  p("u-casual-01", "Relaxed Canvas Shirt", "Casual Wear", "unisex", 66, { rating: 4.5, reviews: 47, collections: ["casual", "summer"], colors: ["Sand", "Olive"], sizes: STD }),
  p("u-casual-02", "Utility Joggers", "Casual Wear", "unisex", 68, { sale: 52, rating: 4.4, reviews: 96, tags: ["Trending"], collections: ["trending", "casual", "streetwear"], colors: ["Black", "Khaki"], sizes: STD }),
  p("u-basic-01", "Premium Cotton Tee", "Premium Basics", "unisex", 28, { rating: 4.8, reviews: 402, tags: ["Best Seller"], collections: ["best-sellers", "classic", "everyday"], colors: ["White", "Black", "Grey", "Navy"], sizes: STD }),
  p("u-basic-02", "Long Sleeve Essential Tee", "Premium Basics", "unisex", 34, { rating: 4.6, reviews: 150, collections: ["everyday", "classic"], colors: ["White", "Black"], sizes: STD }),
  p("u-street-01", "Cargo Street Pants", "Streetwear", "unisex", 84, { rating: 4.5, reviews: 118, tags: ["Trending"], collections: ["trending", "streetwear"], colors: ["Black", "Olive"], sizes: STD }),
  p("u-street-02", "Monogram Track Jacket", "Streetwear", "unisex", 112, { sale: 89, rating: 4.6, reviews: 64, tags: ["Limited"], collections: ["limited", "streetwear"], colors: ["Navy", "Black"], sizes: STD }),
  p("u-cap-01", "Six Panel Cotton Cap", "Caps", "unisex", 26, { rating: 4.6, reviews: 189, tags: ["Best Seller"], collections: ["best-sellers", "streetwear", "summer"], colors: ["Black", "Stone", "Navy"], sizes: ["One Size"] }),
  p("u-cap-02", "Embroidered Bucket Hat", "Caps", "unisex", 30, { rating: 4.3, reviews: 44, tags: ["New"], collections: ["new-arrivals", "summer"], colors: ["Sand", "Black"], sizes: ["One Size"] }),
  p("u-acc-01", "Canvas Tote Bag", "Accessories", "unisex", 38, { rating: 4.5, reviews: 77, collections: ["everyday", "casual"], colors: ["Natural", "Black"], sizes: ["One Size"] }),
  p("u-acc-02", "Crossbody Sling Bag", "Accessories", "unisex", 52, { sale: 40, rating: 4.4, reviews: 39, collections: ["trending", "streetwear"], colors: ["Black", "Olive"], sizes: ["One Size"] }),
  p("u-acc-03", "Logo Socks Pack", "Accessories", "unisex", 18, { rating: 4.7, reviews: 260, tags: ["Best Seller"], collections: ["best-sellers", "everyday"], colors: ["Mixed"], sizes: ["One Size"] })
];

const products = M.concat(W, U);

const collections = [
  { id: "new-arrivals", name: "New Arrivals", description: "Fresh pieces just landed in the studio." },
  { id: "best-sellers", name: "Best Sellers", description: "The favourites our customers reach for again and again." },
  { id: "trending", name: "Trending Collection", description: "What the street is wearing right now." },
  { id: "premium", name: "Premium Collection", description: "Elevated fabrics and considered tailoring." },
  { id: "classic", name: "Classic Collection", description: "Timeless silhouettes that never date." },
  { id: "summer", name: "Summer Collection", description: "Breathable linen and light layers." },
  { id: "winter", name: "Winter Collection", description: "Warm knits, jackets and layering staples." },
  { id: "casual", name: "Casual Collection", description: "Easy everyday comfort." },
  { id: "formal", name: "Formal Collection", description: "Sharp tailoring for work and occasions." },
  { id: "luxury", name: "Luxury Essentials", description: "Refined materials, quietly exceptional." },
  { id: "everyday", name: "Everyday Wear", description: "Dependable pieces for every day." },
  { id: "limited", name: "Limited Edition", description: "Small runs, not restocked." },
  { id: "festive", name: "Festive Collection", description: "Occasion pieces with a celebratory finish." },
  { id: "signature", name: "Signature Collection", description: "The house's flagship designs." },
  { id: "streetwear", name: "Streetwear", description: "Relaxed fits with bold details." }
];

const categories = [
  { id: "men", name: "Men's Collection", subcategories: ["T-Shirts", "Polo Shirts", "Casual Shirts", "Formal Shirts", "Hoodies", "Sweatshirts", "Jackets", "Blazers", "Jeans", "Trousers", "Chinos", "Shorts", "Traditional Wear", "Accessories"] },
  { id: "women", name: "Women's Collection", subcategories: ["Dresses", "Tops", "T-Shirts", "Shirts", "Co-Ord Sets", "Two-Piece Sets", "Three-Piece Sets", "Kurtis", "Abayas", "Trousers", "Jeans", "Skirts", "Sweaters", "Jackets", "Handbags", "Accessories"] },
  { id: "unisex", name: "Unisex Collection", subcategories: ["Oversized T-Shirts", "Hoodies", "Sweatshirts", "Casual Wear", "Premium Basics", "Streetwear", "Caps", "Accessories"] }
];

window.OUTFIT = {
  products: products || [],
  collections: collections || [],
  categories: categories || [],
  placeholder: PLACEHOLDER,
  img: img
};