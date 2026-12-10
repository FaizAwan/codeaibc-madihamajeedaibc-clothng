/* ---------------------------------------------------------
   Outfitly product & collection data
   img() always returns a relative path, so pictures never
   show as "undefined". Put your image files in /images/.
--------------------------------------------------------- */

// Build a safe image path. Falls back to a placeholder when
// the name is missing, so the page never requests "undefined".
function img(name) {
  const file = (typeof name === 'string' && name.trim()) ? name.trim() : 'placeholder.svg';
  return './images/' + file;
}

const PRODUCTS = [
  { id: 1, name: 'Ivory Linen Shirt', cat: 'Men', type: 'Shirts', price: 2499, tag: 'New', image: img('ivory-linen-shirt.jpg'), desc: 'Breathable pure linen with a relaxed tailored fit.' },
  { id: 2, name: 'Black Wool Blazer', cat: 'Men', type: 'Outerwear', price: 6999, tag: 'Bestseller', image: img('black-wool-blazer.jpg'), desc: 'Structured single-breasted blazer in fine wool.' },
  { id: 3, name: 'Gold Satin Slip Dress', cat: 'Women', type: 'Dresses', price: 4299, tag: 'New', image: img('gold-satin-dress.jpg'), desc: 'Liquid satin with a bias cut and delicate straps.' },
  { id: 4, name: 'Cashmere Knit Sweater', cat: 'Women', type: 'Knitwear', price: 5499, tag: 'Bestseller', image: img('cashmere-sweater.jpg'), desc: 'Soft 100% cashmere in a classic crew neckline.' },
  { id: 5, name: 'Tailored Wide Trousers', cat: 'Men', type: 'Bottoms', price: 3199, tag: '', image: img('wide-trousers.jpg'), desc: 'High-rise wide-leg trousers with a crisp drape.' },
  { id: 6, name: 'Pleated Midi Skirt', cat: 'Women', type: 'Bottoms', price: 2899, tag: '', image: img('pleated-skirt.jpg'), desc: 'Sunray pleats with a comfortable elasticated waist.' },
  { id: 7, name: 'Minimal Leather Tote', cat: 'Accessories', type: 'Bags', price: 4899, tag: 'New', image: img('leather-tote.jpg'), desc: 'Full-grain leather tote with a gold-tone clasp.' },
  { id: 8, name: 'Gold Hoop Earrings', cat: 'Accessories', type: 'Jewellery', price: 1299, tag: '', image: img('hoop-earrings.jpg'), desc: 'Polished gold-plated hoops, lightweight and everyday.' }
];

const COLLECTIONS = [
  { id: 'women', name: 'Women', image: img('collection-women.jpg'), link: './shop.html?cat=Women' },
  { id: 'men', name: 'Men', image: img('collection-men.jpg'), link: './shop.html?cat=Men' },
  { id: 'accessories', name: 'Accessories', image: img('collection-accessories.jpg'), link: './shop.html?cat=Accessories' }
];

window.OUTFIT = { PRODUCTS, COLLECTIONS, img };