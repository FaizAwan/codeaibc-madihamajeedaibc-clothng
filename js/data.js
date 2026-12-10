/* ==========================================================
   OUTFIT - product & collection data (single source of truth)
   ========================================================== */

// Returns a relative image path. Falls back to a placeholder when no name is given,
// so the site never shows "undefined" in an image src.
function img(name) {
  if (!name) return 'images/placeholder.svg';
  return 'images/' + name;
}

const categories = [
  { id: 'men', name: "Men's Collection", subs: ['T-Shirts', 'Polo Shirts', 'Casual Shirts', 'Formal Shirts', 'Hoodies', 'Sweatshirts', 'Jackets', 'Blazers', 'Jeans', 'Trousers', 'Chinos', 'Shorts', 'Traditional Wear', 'Accessories'] },
  { id: 'women', name: "Women's Collection", subs: ['Dresses', 'Tops', 'T-Shirts', 'Shirts', 'Co-Ord Sets', 'Two-Piece Sets', 'Three-Piece Sets', 'Kurtis', 'Abayas', 'Trousers', 'Jeans', 'Skirts', 'Sweaters', 'Jackets', 'Handbags', 'Accessories'] },
  { id: 'unisex', name: 'Unisex Collection', subs: ['Oversized T-Shirts', 'Hoodies', 'Sweatshirts', 'Casual Wear', 'Premium Basics', 'Streetwear', 'Caps', 'Accessories'] }
];

const collections = [
  { id: 'new-arrivals', name: 'New Arrivals', desc: 'Fresh drops this season.', image: img('collection-new-arrivals.jpg') },
  { id: 'best-sellers', name: 'Best Sellers', desc: 'Our most loved pieces.', image: img('collection-best-sellers.jpg') },
  { id: 'trending', name: 'Trending Collection', desc: 'What everyone is wearing now.', image: img('collection-trending.jpg') },
  { id: 'premium', name: 'Premium Collection', desc: 'Refined fabrics, tailored fits.', image: img('collection-premium.jpg') },
  { id: 'classic', name: 'Classic Collection', desc: 'Timeless silhouettes.', image: img('collection-classic.jpg') },
  { id: 'summer', name: 'Summer Collection', desc: 'Light, breathable, bright.', image: img('collection-summer.jpg') },
  { id: 'winter', name: 'Winter Collection', desc: 'Warmth with style.', image: img('collection-winter.jpg') },
  { id: 'casual', name: 'Casual Collection', desc: 'Relaxed everyday comfort.', image: img('collection-casual.jpg') },
  { id: 'formal', name: 'Formal Collection', desc: 'Sharp looks for special days.', image: img('collection-formal.jpg') },
  { id: 'luxury', name: 'Luxury Essentials', desc: 'The finest essentials.', image: img('collection-luxury.jpg') },
  { id: 'everyday', name: 'Everyday Wear', desc: 'Built for daily life.', image: img('collection-everyday.jpg') },
  { id: 'limited', name: 'Limited Edition', desc: 'Small runs, big statements.', image: img('collection-limited.jpg') },
  { id: 'festive', name: 'Festive Collection', desc: 'Celebrate in style.', image: img('collection-festive.jpg') },
  { id: 'signature', name: 'Signature Collection', desc: 'The OUTFIT signature line.', image: img('collection-signature.jpg') },
  { id: 'men', name: "Men's Collection", desc: 'Shop every men\u2019s category.', image: img('collection-men.jpg') },
  { id: 'women', name: "Women's Collection", desc: 'Shop every women\u2019s category.', image: img('collection-women.jpg') },
  { id: 'unisex', name: 'Unisex Collection', desc: 'Made for everyone.', image: img('collection-unisex.jpg') }
];

const COLORS = {
  black: '#1a1a1a', white: '#f5f5f0', navy: '#1f2a44', beige: '#d9c7a7',
  olive: '#5d6b3a', burgundy: '#6e1e2b', grey: '#8a8a8a', blue: '#3a6ea5',
  cream: '#efe6d2', brown: '#6b4a2f', pink: '#e8b4bc', green: '#2f6b4f'
};

const SIZES_APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SIZES_BOTTOM = ['28', '30', '32', '34', '36'];
const SIZES_ONE = ['One Size'];

// Helper that builds a product with consistent fields.
function p(id, name, cat, collectionIds, price, sale, rating, tags, sizes, colors, desc, image) {
  return {
    id, name, cat, collections: collectionIds, price, sale: sale || null,
    rating, tags: tags || [], sizes, colors, desc,
    image: img(image || (id + '.jpg')),
    gender: cat.gender, type: cat.type
  };
}

const M = (sub) => ({ gender: 'men', type: sub });
const W = (sub) => ({ gender: 'women', type: sub });
const U = (sub) => ({ gender: 'unisex', type: sub });

const products = [
  // ---------- MEN ----------
  p('m-tee-01', 'Essential Crew Cotton Tee', M('T-Shirts'), ['best-sellers', 'everyday', 'men'], 1490, 1190, 4.6, ['Best Seller'], SIZES_APPAREL, ['black', 'white', 'navy'], 'A soft 100% combed cotton crew-neck tee with a relaxed fit and reinforced seams.', 'men-tshirt-01.jpg'),
  p('m-tee-02', 'Heavyweight Graphic Tee', M('T-Shirts'), ['trending', 'casual', 'men'], 1890, null, 4.4, ['New'], SIZES_APPAREL, ['olive', 'black'], 'Heavyweight 220gsm cotton with a screen-printed botanical graphic on the chest.', 'men-tshirt-02.jpg'),
  p('m-tee-03', 'Henley Long Sleeve Tee', M('T-Shirts'), ['classic', 'men'], 1690, null, 4.3, [], SIZES_APPAREL, ['beige', 'grey', 'navy'], 'Classic henley placket with three buttons and a slim athletic fit.', 'men-tshirt-03.jpg'),
  p('m-polo-01', 'Pique Classic Polo', M('Polo Shirts'), ['classic', 'summer', 'men'], 2290, 1890, 4.5, ['Best Seller'], SIZES_APPAREL, ['navy', 'white', 'burgundy'], 'Breathable pique cotton polo with a ribbed collar and mother-of-pearl buttons.', 'men-polo-01.jpg'),
  p('m-polo-02', 'Merino Blend Polo', M('Polo Shirts'), ['premium', 'winter', 'men'], 3290, null, 4.7, ['Premium'], SIZES_APPAREL, ['grey', 'navy'], 'Fine merino and cotton blend polo that stays soft and temperature-regulating.', 'men-polo-02.jpg'),
  p('m-polo-03', 'Striped Summer Polo', M('Polo Shirts'), ['summer', 'new-arrivals', 'men'], 1990, null, 4.2, ['New'], SIZES_APPAREL, ['blue', 'white'], 'Lightweight striped polo in a breezy cotton blend for warm days.', 'men-polo-03.jpg'),
  p('m-cas-01', 'Oxford Button-Down Casual Shirt', M('Casual Shirts'), ['casual', 'best-sellers', 'men'], 2490, 2090, 4.6, ['Best Seller'], SIZES_APPAREL, ['white', 'blue', 'navy'], 'Brushed cotton Oxford shirt with a button-down collar and a tailored yet relaxed cut.', 'men-casual-shirt-01.jpg'),
  p('m-cas-02', 'Linen Blend Resort Shirt', M('Casual Shirts'), ['summer', 'trending', 'men'], 2790, null, 4.4, ['Trending'], SIZES_APPAREL, ['beige', 'olive', 'white'], 'A breathable linen blend shirt with a camp collar for effortless summer style.', 'men-casual-shirt-02.jpg'),
  p('m-cas-03', 'Checked Flannel Shirt', M('Casual Shirts'), ['winter', 'casual', 'men'], 2190, null, 4.5, [], SIZES_APPAREL, ['burgundy', 'navy'], 'Soft brushed flannel in a classic check pattern, perfect for layering.', 'men-casual-shirt-03.jpg'),
  p('m-for-01', 'Slim Fit Formal Shirt', M('Formal Shirts'), ['formal', 'classic', 'men'], 2890, 2490, 4.6, ['Best Seller'], SIZES_APPAREL, ['white', 'blue'], 'Non-iron poplin formal shirt with a slim fit and a spread collar.', 'men-formal-shirt-01.jpg'),
  p('m-for-02', 'Satin Finish Dress Shirt', M('Formal Shirts'), ['luxury', 'formal', 'men'], 3990, null, 4.7, ['Premium'], SIZES_APPAREL, ['cream', 'grey'], 'Luxurious satin-finish cotton dress shirt with a subtle sheen and French cuffs.', 'men-formal-shirt-02.jpg'),
  p('m-hood-01', 'Essential Pullover Hoodie', M('Hoodies'), ['best-sellers', 'casual', 'men'], 3290, 2790, 4.7, ['Best Seller'], SIZES_APPAREL, ['black', 'grey', 'navy'], 'Brushed fleece-lined hoodie with a kangaroo pocket and ribbed cuffs.', 'men-hoodie-01.jpg'),
  p('m-hood-02', 'Zip-Up Tech Hoodie', M('Hoodies'), ['trending', 'winter', 'men'], 3890, null, 4.5, ['New'], SIZES_APPAREL, ['olive', 'black'], 'Full-zip hoodie with a water-resistant shell and hidden zip pockets.', 'men-hoodie-02.jpg'),
  p('m-sw-01', 'Crew Neck Sweatshirt', M('Sweatshirts'), ['everyday', 'casual', 'men'], 2490, null, 4.4, [], SIZES_APPAREL, ['grey', 'navy', 'beige'], 'Midweight French-terry sweatshirt with a relaxed crew neck and soft interior.', 'men-sweatshirt-01.jpg'),
  p('m-sw-02', 'Washed Oversized Sweatshirt', M('Sweatshirts'), ['trending', 'streetwear', 'men'], 2790, 2390, 4.3, ['Trending'], SIZES_APPAREL, ['black', 'burgundy'], 'Garment-washed oversized sweatshirt with dropped shoulders and a boxy silhouette.', 'men-sweatshirt-02.jpg'),
  p('m-jac-01', 'Lightweight Bomber Jacket', M('Jackets'), ['trending', 'new-arrivals', 'men'], 5490, 4790, 4.6, ['New'], SIZES_APPAREL, ['olive', 'black'], 'Lightweight bomber with ribbed trims, two side pockets and a satin lining.', 'men-jacket-01.jpg'),
  p('m-jac-02', 'Quilted Puffer Jacket', M('Jackets'), ['winter', 'premium', 'men'], 6990, null, 4.8, ['Premium'], SIZES_APPAREL, ['navy', 'black'], 'Insulated quilted puffer with a water-repellent finish and a stand-up collar.', 'men-jacket-02.jpg'),
  p('m-jac-03', 'Denim Trucker Jacket', M('Jackets'), ['classic', 'casual', 'men'], 4290, null, 4.4, [], SIZES_APPAREL, ['blue', 'grey'], 'Classic trucker jacket in washed denim with chest pockets and button front.', 'men-jacket-03.jpg'),
  p('m-bla-01', 'Single-Breasted Wool Blazer', M('Blazers'), ['formal', 'luxury', 'men'], 8990, 7990, 4.7, ['Premium'], SIZES_APPAREL, ['navy', 'grey'], 'Tailored blazer in a wool blend with notch lapels and two functional buttons.', 'men-blazer-01.jpg'),
  p('m-bla-02', 'Unstructured Linen Blazer', M('Blazers'), ['summer', 'casual', 'men'], 6490, null, 4.3, ['New'], SIZES_APPAREL, ['beige', 'olive'], 'Soft unstructured blazer in linen for a breezy, smart-casual look.', 'men-blazer-02.jpg'),
  p('m-jea-01', 'Slim Straight Dark Jeans', M('Jeans'), ['best-sellers', 'casual', 'men'], 3490, 2990, 4.5, ['Best Seller'], SIZES_BOTTOM, ['blue', 'black'], 'Stretch denim jeans with a slim straight leg and a comfortable mid-rise.', 'men-jeans-01.jpg'),
  p('m-jea-02', 'Relaxed Tapered Jeans', M('Jeans'), ['everyday', 'men'], 3290, null, 4.2, [], SIZES_BOTTOM, ['blue', 'grey'], 'Relaxed tapered jeans with a soft hand feel and classic five-pocket styling.', 'men-jeans-02.jpg'),
  p('m-tro-01', 'Tailored Wool Trousers', M('Trousers'), ['formal', 'men'], 4290, null, 4.6, [], SIZES_BOTTOM, ['navy', 'grey', 'black'], 'Tailored trousers with a pleated front and a smooth wool-blend finish.', 'men-trousers-01.jpg'),
  p('m-tro-02', 'Everyday Stretch Trousers', M('Trousers'), ['everyday', 'trending', 'men'], 2890, 2490, 4.4, ['Trending'], SIZES_BOTTOM, ['black', 'olive'], 'Four-way stretch trousers that move with you from desk to dinner.', 'men-trousers-02.jpg'),
  p('m-chi-01', 'Cotton Stretch Chinos', M('Chinos'), ['casual', 'best-sellers', 'men'], 2990, null, 4.6, ['Best Seller'], SIZES_BOTTOM, ['beige', 'navy', 'olive'], 'Soft stretch cotton chinos with a tailored taper and a smooth finish.', 'men-chinos-01.jpg'),
  p('m-chi-02', 'Garment-Dyed Chinos', M('Chinos'), ['summer', 'new-arrivals', 'men'], 3190, null, 4.3, ['New'], SIZES_BOTTOM, ['cream', 'brown'], 'Garment-dyed chinos with a lived-in look and a relaxed straight leg.', 'men-chinos-02.jpg'),
  p('m-sho-01', 'Tailored Chino Shorts', M('Shorts'), ['summer', 'men'], 1990, 1690, 4.2, [], SIZES_BOTTOM, ['beige', 'navy'], 'Cotton chino shorts with a clean finish and a comfortable waistband.', 'men-shorts-01.jpg'),
  p('m-sho-02', 'Sports Training Shorts', M('Shorts'), ['summer', 'casual', 'men'], 1490, null, 4.4, ['Trending'], SIZES_APPAREL, ['black', 'blue'], 'Quick-dry training shorts with an elastic waist and side zip pocket.', 'men-shorts-02.jpg'),
  p('m-tra-01', 'Embroidered Kurta Set', M('Traditional Wear'), ['festive', 'signature', 'men'], 5990, 5290, 4.7, ['Festive'], SIZES_APPAREL, ['cream', 'navy'], 'Two-piece kurta and pajama set with fine thread embroidery on the placket.', 'men-traditional-01.jpg'),
  p('m-tra-02', 'Nehru Jacket Blend', M('Traditional Wear'), ['festive', 'luxury', 'men'], 7490, null, 4.6, ['Limited'], SIZES_APPAREL, ['burgundy', 'black'], 'Structured Nehru jacket with mandarin collar, ideal for celebrations.', 'men-traditional-02.jpg'),
  p('m-acc-01', 'Leather Belt', M('Accessories'), ['classic', 'men'], 1690, null, 4.5, [], SIZES_ONE, ['brown', 'black'], 'Full-grain leather belt with a brushed metal buckle.', 'men-accessory-01.jpg'),
  p('m-acc-02', 'Knit Beanie', M('Accessories'), ['winter', 'men'], 990, null, 4.3, [], SIZES_ONE, ['grey', 'navy', 'black'], 'Soft ribbed knit beanie that fits most head sizes.', 'men-accessory-02.jpg'),

  // ---------- WOMEN ----------
  p('w-dre-01', 'Wrap Midi Dress', W('Dresses'), ['best-sellers', 'summer', 'women'], 3490, 2990, 4.7, ['Best Seller'], SIZES_APPAREL, ['burgundy', 'navy', 'green'], 'Flowy wrap midi dress with a tie waist and a soft crepe finish.', 'women-dress-01.jpg'),
  p('w-dre-02', 'Floral Print Maxi Dress', W('Dresses'), ['summer', 'trending', 'women'], 4290, null, 4.5, ['Trending'], SIZES_APPAREL, ['pink', 'cream'], 'Lightweight floral maxi with a flutter sleeve and a fitted bodice.', 'women-dress-02.jpg'),
  p('w-dre-03', 'Satin Slip Dress', W('Dresses'), ['luxury', 'formal', 'women'], 3990, null, 4.6, ['Premium'], SIZES_APPAREL, ['black', 'champagne'], 'Bias-cut satin slip dress with thin straps and a graceful drape.', 'women-dress-03.jpg'),
  p('w-top-01', 'Ribbed Scoop Top', W('Tops'), ['everyday', 'best-sellers', 'women'], 1690, 1390, 4.5, ['Best Seller'], SIZES_APPAREL, ['white', 'black', 'beige'], 'Stretch ribbed top with a scoop neckline and a slim fit.', 'women-top-01.jpg'),
  p('w-top-02', 'Ruffle Blouse', W('Tops'), ['trending', 'women'], 2490, null, 4.3, ['New'], SIZES_APPAREL, ['pink', 'cream'], 'Airy blouse with ruffle detailing along the neckline and cuffs.', 'women-top-02.jpg'),
  p('w-tee-01', 'Boxy Cotton Tee', W('T-Shirts'), ['casual', 'everyday', 'women'], 1390, null, 4.4, [], SIZES_APPAREL, ['white', 'olive', 'black'], 'Boxy-fit cotton tee with a relaxed drape and a rounded hem.', 'women-tshirt-01.jpg'),
  p('w-tee-02', 'Graphic Crop Tee', W('T-Shirts'), ['trending', 'streetwear', 'women'], 1590, 1290, 4.2, ['Trending'], SIZES_APPAREL, ['black', 'pink'], 'Cropped graphic tee with a bold print and a soft jersey finish.', 'women-tshirt-02.jpg'),
  p('w-shi-01', 'Classic Poplin Shirt', W('Shirts'), ['classic', 'formal', 'women'], 2690, null, 4.6, ['Best Seller'], SIZES_APPAREL, ['white', 'blue'], 'Crisp cotton poplin shirt with a relaxed collar and a tailored fit.', 'women-shirt-01.jpg'),
  p('w-shi-02', 'Oversized Denim Shirt', W('Shirts'), ['casual', 'new-arrivals', 'women'], 2990, 2590, 4.4, ['New'], SIZES_APPAREL, ['blue', 'grey'], 'Oversized denim shirt with a pocket and a slightly cropped length.', 'women-shirt-02.jpg'),
  p('w-co-01', 'Linen Co-Ord Set', W('Co-Ord Sets'), ['summer', 'best-sellers', 'women'], 4990, 4490, 4.6, ['Best Seller'], SIZES_APPAREL, ['beige', 'olive', 'white'], 'Matching linen shirt and wide-leg trousers in a breathable blend.', 'women-coord-01.jpg'),
  p('w-co-02', 'Knit Co-Ord Set', W('Co-Ord Sets'), ['winter', 'trending', 'women'], 4290, null, 4.5, ['Trending'], SIZES_APPAREL, ['grey', 'black', 'burgundy'], 'Soft ribbed knit top and matching skirt for an easy coordinated look.', 'women-coord-02.jpg'),
  p('w-two-01', 'Crop Top and Wide Pants Set', W('Two-Piece Sets'), ['summer', 'trending', 'women'], 3290, null, 4.3, ['New'], SIZES_APPAREL, ['pink', 'white'], 'A two-piece set with a cropped top and high-waist wide-leg pants.', 'women-twopiece-01.jpg'),
  p('w-two-02', 'Tailored Blazer and Skirt Set', W('Two-Piece Sets'), ['formal', 'premium', 'women'], 6490, null, 4.7, ['Premium'], SIZES_APPAREL, ['navy', 'black'], 'Sharp two-piece set with a tailored blazer and a pencil skirt.', 'women-twopiece-02.jpg'),
  p('w-three-01', 'Three-Piece Festive Set', W('Three-Piece Sets'), ['festive', 'signature', 'women'], 8990, 7990, 4.8, ['Festive'], SIZES_APPAREL, ['burgundy', 'cream'], 'Three-piece set with a top, wide pants and a sheer jacket for celebrations.', 'women-threepiece-01.jpg'),
  p('w-three-02', 'Embroidered Three-Piece Lawn', W('Three-Piece Sets'), ['festive', 'limited', 'women'], 7490, null, 4.6, ['Limited'], SIZES_APPAREL, ['green', 'pink'], 'Embroidered three-piece lawn set with a dupatta and tailored trousers.', 'women-threepiece-02.jpg'),
  p('w-kur-01', 'Printed Straight Kurti', W('Kurtis'), ['festive', 'classic', 'women'], 2490, 1990, 4.5, ['Best Seller'], SIZES_APPAREL, ['navy', 'green', 'pink'], 'Straight-cut printed kurti in soft cotton with side slits.', 'women-kurti-01.jpg'),
  p('w-kur-02', 'Embroidered Anarkali Kurti', W('Kurtis'), ['festive', 'premium', 'women'], 3690, null, 4.7, ['Premium'], SIZES_APPAREL, ['cream', 'burgundy'], 'Flared anarkali kurti with fine thread work along the yoke and hem.', 'women-kurti-02.jpg'),
  p('w-aba-01', 'Classic Black Abaya', W('Abayas'), ['classic', 'signature', 'women'], 5490, null, 4.6, ['Best Seller'], SIZES_APPAREL, ['black', 'navy'], 'Flowing abaya in a soft crepe with a subtle belt and wide sleeves.', 'women-abaya-01.jpg'),
  p('w-aba-02', 'Embellished Open Abaya', W('Abayas'), ['luxury', 'festive', 'women'], 6990, 6290, 4.7, ['Premium'], SIZES_APPAREL, ['black', 'burgundy'], 'Open-front abaya with delicate embellishment along the edges.', 'women-abaya-02.jpg'),
  p('w-tro-01', 'High-Waist Wide Trousers', W('Trousers'), ['everyday', 'women'], 3290, null, 4.4, [], SIZES_BOTTOM, ['black', 'beige', 'navy'], 'High-waist wide-leg trousers with a fluid fabric and a sleek front.', 'women-trousers-01.jpg'),
  p('w-tro-02', 'Pleated Tailored Trousers', W('Trousers'), ['formal', 'women'], 3490, 2990, 4.5, ['Best Seller'], SIZES_BOTTOM, ['navy', 'grey'], 'Pleated tailored trousers with a sharp crease and a comfortable waistband.', 'women-trousers-02.jpg'),
  p('w-jea-01', 'Mom Fit High-Rise Jeans', W('Jeans'), ['best-sellers', 'casual', 'women'], 3490, null, 4.6, ['Best Seller'], SIZES_BOTTOM, ['blue', 'grey'], 'Relaxed mom-fit jeans with a high rise and a tapered leg.', 'women-jeans-01.jpg'),
  p('w-jea-02', 'Skinny Stretch Jeans', W('Jeans'), ['everyday', 'trending', 'women'], 3190, 2790, 4.4, ['Trending'], SIZES_BOTTOM, ['black', 'blue'], 'Stretch skinny jeans that hug the shape and keep their fit all day.', 'women-jeans-02.jpg'),
  p('w-ski-01', 'Pleated Midi Skirt', W('Skirts'), ['classic', 'formal', 'women'], 2890, null, 4.5, [], SIZES_APPAREL, ['beige', 'navy', 'black'], 'Pleated midi skirt with an elastic waist and a soft flowing hem.', 'women-skirt-01.jpg'),
  p('w-ski-02', 'Satin Mini Skirt', W('Skirts'), ['summer', 'trending', 'women'], 2490, 2090, 4.3, ['New'], SIZES_APPAREL, ['champagne', 'black'], 'Satin mini skirt with a sleek finish and a discreet side zip.', 'women-skirt-02.jpg'),
  p('w-swe-01', 'Cable Knit Sweater', W('Sweaters'), ['winter', 'best-sellers', 'women'], 3290, null, 4.6, ['Best Seller'], SIZES_APPAREL, ['cream', 'grey', 'burgundy'], 'Chunky cable knit sweater in a soft wool blend with a relaxed fit.', 'women-sweater-01.jpg'),
  p('w-swe-02', 'Fine Knit Turtleneck', W('Sweaters'), ['winter', 'premium', 'women'], 2990, null, 4.5, [], SIZES_APPAREL, ['black', 'navy', 'beige'], 'Fine knit turtleneck that layers beautifully under blazers and jackets.', 'women-sweater-02.jpg'),
  p('w-jac-01', 'Cropped Denim Jacket', W('Jackets'), ['casual', 'trending', 'women'], 4290, 3790, 4.4, ['Trending'], SIZES_APPAREL, ['blue', 'black'], 'Cropped denim jacket with a classic button front and two chest pockets.', 'women-jacket-01.jpg'),
  p('w-jac-02', 'Tailored Wool Coat', W('Jackets'), ['winter', 'luxury', 'women'], 9490, null, 4.8, ['Premium'], SIZES_APPAREL, ['camel', 'black'], 'Long tailored coat in a wool blend with a belted waist and notch lapels.', 'women-jacket-02.jpg'),
  p('w-hand-01', 'Structured Leather Handbag', W('Handbags'), ['luxury', 'signature', 'women'], 7990, null, 4.7, ['Premium'], SIZES_ONE, ['black', 'brown'], 'Structured handbag in smooth leather with a top handle and a detachable strap.', 'women-handbag-01.jpg'),
  p('w-hand-02', 'Everyday Tote Bag', W('Handbags'), ['everyday', 'women'], 3990, 3490, 4.4, [], SIZES_ONE, ['beige', 'black', 'olive'], 'Spacious canvas tote with leather trims and an interior zip pocket.', 'women-handbag-02.jpg'),
  p('w-acc-01', 'Silk Hair Scarf', W('Accessories'), ['luxury', 'women'], 1490, null, 4.5, [], SIZES_ONE, ['pink', 'navy', 'cream'], 'Printed silk-feel scarf that adds color to any outfit.', 'women-accessory-01.jpg'),
  p('w-acc-02', 'Minimal Hoop Earrings', W('Accessories'), ['classic', 'women'], 1290, null, 4.6, ['Best Seller'], SIZES_ONE, ['cream'], 'Lightweight gold-tone hoop earrings with a polished finish.', 'women-accessory-02.jpg'),

  // ---------- UNISEX ----------
  p('u-ovs-01', 'Oversized Heavy Tee', U('Oversized T-Shirts'), ['trending', 'streetwear', 'unisex'], 1990, 1690, 4.6, ['Trending'], SIZES_APPAREL, ['black', 'cream', 'olive'], 'Heavyweight oversized tee with dropped shoulders and a boxy fit.', 'unisex-oversized-01.jpg'),
  p('u-ovs-02', 'Washed Oversized Tee', U('Oversized T-Shirts'), ['best-sellers', 'unisex'], 1790, null, 4.5, ['Best Seller'], SIZES_APPAREL, ['grey', 'navy', 'brown'], 'Garment-washed oversized tee with a soft hand feel and a relaxed drape.', 'unisex-oversized-02.jpg'),
  p('u-hood-01', 'Unisex Essential Hoodie', U('Hoodies'), ['best-sellers', 'casual', 'unisex'], 3090, 2690, 4.7, ['Best Seller'], SIZES_APPAREL, ['black', 'grey', 'beige'], 'Cozy fleece-lined hoodie with a relaxed unisex fit and kangaroo pocket.', 'unisex-hoodie-01.jpg'),
  p('u-hood-02', 'Oversized Zip Hoodie', U('Hoodies'), ['streetwear', 'trending', 'unisex'], 3690, null, 4.5, ['New'], SIZES_APPAREL, ['olive', 'black', 'burgundy'], 'Oversized full-zip hoodie with a drop-shoulder cut and utility pockets.', 'unisex-hoodie-02.jpg'),
  p('u-sw-01', 'Relaxed Crew Sweatshirt', U('Sweatshirts'), ['casual', 'everyday', 'unisex'], 2390, null, 4.4, [], SIZES_APPAREL, ['navy', 'grey', 'cream'], 'Relaxed crew sweatshirt in a midweight cotton blend.', 'unisex-sweatshirt-01.jpg'),
  p('u-cas-01', 'Everyday Casual Wear Set', U('Casual Wear'), ['everyday', 'casual', 'unisex'], 3490, 2990, 4.3, ['Trending'], SIZES_APPAREL, ['beige', 'olive'], 'Matching casual top and jogger set for relaxed days out.', 'unisex-casual-01.jpg'),
  p('u-pb-01', 'Premium Basic Tee', U('Premium Basics'), ['premium', 'classic', 'unisex'], 1690, null, 4.8, ['Premium'], SIZES_APPAREL, ['white', 'black', 'navy'], 'Premium heavyweight basic tee in long-staple cotton with a clean finish.', 'unisex-basic-01.jpg'),
  p('u-pb-02', 'Premium Basic Crew Neck', U('Premium Basics'), ['luxury', 'unisex'], 2190, 1990, 4.7, ['Premium'], SIZES_APPAREL, ['cream', 'grey', 'black'], 'Supima cotton crew neck built to last with a refined, structured feel.', 'unisex-basic-02.jpg'),
  p('u-st-01', 'Graphic Streetwear Tee', U('Streetwear'), ['streetwear', 'trending', 'unisex'], 1890, null, 4.4, ['Trending'], SIZES_APPAREL, ['black', 'white'], 'Streetwear tee with a bold graphic print and an oversized silhouette.', 'unisex-streetwear-01.jpg'),
  p('u-st-02', 'Cargo Streetwear Joggers', U('Streetwear'), ['streetwear', 'limited', 'unisex'], 3290, 2890, 4.5, ['Limited'], SIZES_APPAREL, ['olive', 'black'], 'Tapered cargo joggers with multiple pockets and an adjustable hem.', 'unisex-streetwear-02.jpg'),
  p('u-cap-01', 'Classic Baseball Cap', U('Caps'), ['classic', 'unisex'], 1190, null, 4.5, ['Best Seller'], SIZES_ONE, ['black', 'navy', 'beige'], 'Six-panel cotton cap with an adjustable strap and embroidered logo.', 'unisex-cap-01.jpg'),
  p('u-cap-02', 'Bucket Hat', U('Caps'), ['summer', 'trending', 'unisex'], 1290, 1090, 4.2, ['New'], SIZES_ONE, ['olive', 'cream', 'black'], 'Cotton bucket hat with a soft brim, perfect for sunny days.', 'unisex-cap-02.jpg'),
  p('u-acc-01', 'Canvas Crossbody Bag', U('Accessories'), ['everyday', 'unisex'], 2490, null, 4.3, [], SIZES_ONE, ['black', 'olive', 'beige'], 'Simple canvas crossbody bag with an adjustable strap and a secure zip.', 'unisex-accessory-01.jpg'),
  p('u-acc-02', 'Limited Edition Logo Socks Pack', U('Accessories'), ['limited', 'signature', 'unisex'], 1490, null, 4.6, ['Limited'], SIZES_ONE, ['black', 'white', 'grey'], 'Three-pair pack of soft cotton socks with a limited edition logo.', 'unisex-accessory-02.jpg')
];

// Expose on window so every page script can read the same data.
window.OUTFIT = { img, categories, collections, products, colors: COLORS };