/* ==========================================================
   Outfitly - product & collection data
   All image paths are relative (images/...) so the site works
   from any sub-folder. img() never returns "undefined".
   ========================================================== */

// Build a safe relative image path. Falls back to a placeholder.
function img(name) {
  if (!name || typeof name !== 'string') return 'images/placeholder.svg';
  return 'images/' + name.replace(/^\/+/, '');
}

// Product catalogue
const PRODUCTS = [
  // ---- Women ----
  { id: 'w-01', name: 'Ivory Linen Shirt Dress', cat: 'Women', type: 'Dresses', price: 3200, tag: 'New', image: img('women-ivory-dress.jpg'), desc: 'Breathable linen dress with a relaxed fit and tie waist.' },
  { id: 'w-02', name: 'Gold Trim Blazer', cat: 'Women', type: 'Outerwear', price: 4500, tag: 'Best Seller', image: img('women-gold-blazer.jpg'), desc: 'Tailored blazer with subtle gold piping and structured shoulders.' },
  { id: 'w-03', name: 'Black Satin Slip Skirt', cat: 'Women', type: 'Bottoms', price: 2100, tag: '', image: img('women-satin-skirt.jpg'), desc: 'Fluid satin midi skirt with a hidden side zip.' },
  { id: 'w-04', name: 'Cream Knit Cardigan', cat: 'Women', type: 'Knitwear', price: 2600, tag: '', image: img('women-knit-cardigan.jpg'), desc: 'Soft merino-blend cardigan with pearl buttons.' },
  { id: 'w-05', name: 'Wide Leg Trousers', cat: 'Women', type: 'Bottoms', price: 2800, tag: 'New', image: img('women-wide-trousers.jpg'), desc: 'High-rise wide leg trousers with a crisp drape.' },
  { id: 'w-06', name: 'Floral Wrap Top', cat: 'Women', type: 'Tops', price: 1900, tag: '', image: img('women-wrap-top.jpg'), desc: 'Lightweight wrap top with a feminine floral print.' },

  // ---- Men ----
  { id: 'm-01', name: 'Charcoal Tailored Suit', cat: 'Men', type: 'Suits', price: 9800, tag: 'Best Seller', image: img('men-charcoal-suit.jpg'), desc: 'Two-piece suit in fine wool with a slim, modern cut.' },
  { id: 'm-02', name: 'Oxford Cotton Shirt', cat: 'Men', type: 'Shirts', price: 1500, tag: '', image: img('men-oxford-shirt.jpg'), desc: 'Classic button-down in soft brushed oxford cotton.' },
  { id: 'm-03', name: 'Relaxed Chino Trousers', cat: 'Men', type: 'Bottoms', price: 2200, tag: 'New', image: img('men-chino.jpg'), desc: 'Everyday chinos with a tapered leg and stretch comfort.' },
  { id: 'm-04', name: 'Black Leather Jacket', cat: 'Men', type: 'Outerwear', price: 7400, tag: '', image: img('men-leather-jacket.jpg'), desc: 'Genuine leather biker jacket with brushed hardware.' },
  { id: 'm-05', name: 'Navy Polo Shirt', cat: 'Men', type: 'Tops', price: 1200, tag: '', image: img('men-navy-polo.jpg'), desc: 'Premium pique polo with a refined collar.' },
  { id: 'm-06', name: 'Grey Merino Sweater', cat: 'Men', type: 'Knitwear', price: 3100, tag: 'New', image: img('men-grey-sweater.jpg'), desc: 'Fine-knit merino crewneck for layering all season.' },

  // ---- Kids ----
  { id: 'k-01', name: 'Little Explorer Hoodie', cat: 'Kids', type: 'Tops', price: 1300, tag: 'New', image: img('kids-hoodie.jpg'), desc: 'Cosy fleece hoodie with a playful front pocket.' },
  { id: 'k-02', name: 'Denim Play Dungarees', cat: 'Kids', type: 'Bottoms', price: 1700, tag: '', image: img('kids-dungarees.jpg'), desc: 'Durable denim dungarees built for active days.' },
  { id: 'k-03', name: 'Striped Summer Dress', cat: 'Kids', type: 'Dresses', price: 1400, tag: '', image: img('kids-striped-dress.jpg'), desc: 'Light cotton dress with a fun striped pattern.' },
  { id: 'k-04', name: 'Mini Puffer Jacket', cat: 'Kids', type: 'Outerwear', price: 2300, tag: 'Best Seller', image: img('kids-puffer.jpg'), desc: 'Warm, water-resistant puffer jacket for cold mornings.' },

  // ---- Accessories ----
  { id: 'a-01', name: 'Gold Hoop Earrings', cat: 'Accessories', type: 'Jewellery', price: 950, tag: 'New', image: img('acc-hoop-earrings.jpg'), desc: 'Polished gold-tone hoops with a lightweight finish.' },
  { id: 'a-02', name: 'Leather Tote Bag', cat: 'Accessories', type: 'Bags', price: 5200, tag: 'Best Seller', image: img('acc-tote-bag.jpg'), desc: 'Structured tote in full-grain leather with a zip top.' },
  { id: 'a-03', name: 'Silk Printed Scarf', cat: 'Accessories', type: 'Scarves', price: 1100, tag: '', image: img('acc-silk-scarf.jpg'), desc: 'Pure silk scarf with an elegant botanical print.' },
  { id: 'a-04', name: 'Classic Aviator Sunglasses', cat: 'Accessories', type: 'Eyewear', price: 1800, tag: '', image: img('acc-sunglasses.jpg'), desc: 'UV400 aviators with a lightweight metal frame.' },

  // ---- Footwear ----
  { id: 'f-01', name: 'Ivory Leather Loafers', cat: 'Footwear', type: 'Shoes', price: 4200, tag: 'New', image: img('shoe-loafers.jpg'), desc: 'Handcrafted leather loafers with a cushioned insole.' },
  { id: 'f-02', name: 'Black Ankle Boots', cat: 'Footwear', type: 'Boots', price: 5600, tag: '', image: img('shoe-ankle-boots.jpg'), desc: 'Sleek ankle boots with a block heel and side zip.' },
  { id: 'f-03', name: 'White Canvas Sneakers', cat: 'Footwear', type: 'Sneakers', price: 2400, tag: 'Best Seller', image: img('shoe-sneakers.jpg'), desc: 'Clean low-top sneakers with a flexible rubber sole.' },
  { id: 'f-04', name: 'Strappy Gold Sandals', cat: 'Footwear', type: 'Sandals', price: 2900, tag: '', image: img('shoe-gold-sandals.jpg'), desc: 'Metallic strappy sandals for evening and summer.' }
];

// One collection per category, each with a picture
const COLLECTIONS = [
  { id: 'c-women', name: 'Women', slug: 'Women', desc: 'Elegant dresses, tailoring and everyday essentials.', image: img('collection-women.jpg') },
  { id: 'c-men', name: 'Men', slug: 'Men', desc: 'Sharp suits, crisp shirts and refined knitwear.', image: img('collection-men.jpg') },
  { id: 'c-kids', name: 'Kids', slug: 'Kids', desc: 'Comfortable, playful styles for every adventure.', image: img('collection-kids.jpg') },
  { id: 'c-accessories', name: 'Accessories', slug: 'Accessories', desc: 'Bags, jewellery, eyewear and finishing touches.', image: img('collection-accessories.jpg') },
  { id: 'c-footwear', name: 'Footwear', slug: 'Footwear', desc: 'Loafers, boots, sneakers and sandals for every step.', image: img('collection-footwear.jpg') }
];

// Expose globally for the other scripts (unchanged)
window.OUTFIT = { PRODUCTS, COLLECTIONS, img };