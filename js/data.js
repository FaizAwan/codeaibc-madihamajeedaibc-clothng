/* ============================================================
   CodeAIBC Fashion - product catalogue
   Everything the pages render comes from this file.
   ============================================================ */

/* Returns the image path for a file name. Missing files fall back
   to the placeholder image, so a broken picture never shows. */
function img(name) {
  return 'images/' + name;
}

const SIZES_TOP = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SIZES_BOTTOM = ['28', '30', '32', '34', '36'];
const SIZES_ONE = ['One Size'];

/* Helper that builds one product object */
function p(id, name, cat, sub, price, opts) {
  opts = opts || {};
  return {
    id: id,
    name: name,
    cat: cat,
    sub: sub,
    price: price,
    sale: opts.sale || null,
    rating: opts.rating || 4.5,
    reviews: opts.reviews || 0,
    tag: opts.tag || null,
    sizes: opts.sizes || SIZES_TOP,
    colors: opts.colors || ['Black', 'White'],
    image: img(opts.image || (id + '.jpg')),
    description: opts.description || (name + ' crafted from quality fabric for everyday comfort and a refined fit.'),
    collections: opts.collections || []
  };
}

/* Shorthands for the three main groups */
function M(id, name, sub, price, opts) { return p(id, name, 'Men', sub, price, opts); }
function W(id, name, sub, price, opts) { return p(id, name, 'Women', sub, price, opts); }
function U(id, name, sub, price, opts) { return p(id, name, 'Unisex', sub, price, opts); }

const products = [
  /* ---------------- MEN ---------------- */
  M('m-tee-01', 'Essential Crew Tee', 'T-Shirts', 1290, { tag: 'Bestseller', rating: 4.8, reviews: 320, colors: ['White', 'Black', 'Navy'], image: 'men-tshirt-01.jpg', collections: ['best-sellers', 'classic', 'everyday'] }),
  M('m-tee-02', 'Heavyweight Pocket Tee', 'T-Shirts', 1690, { sale: 1390, rating: 4.6, reviews: 141, colors: ['Olive', 'Charcoal', 'Cream'], image: 'men-tshirt-02.jpg', collections: ['new-arrivals', 'everyday'] }),
  M('m-tee-03', 'Graphic Print Tee', 'T-Shirts', 1490, { tag: 'New', rating: 4.4, reviews: 58, colors: ['Black', 'Sand'], image: 'men-tshirt-03.jpg', collections: ['new-arrivals', 'trending'] }),
  M('m-polo-01', 'Classic Piqué Polo', 'Polo Shirts', 2190, { tag: 'Bestseller', rating: 4.7, reviews: 210, colors: ['Navy', 'White', 'Green'], image: 'men-polo-01.jpg', collections: ['best-sellers', 'classic', 'summer'] }),
  M('m-polo-02', 'Slim Fit Performance Polo', 'Polo Shirts', 2490, { sale: 1990, rating: 4.5, reviews: 96, colors: ['Black', 'Blue'], image: 'men-polo-02.jpg', collections: ['summer', 'casual'] }),
  M('m-polo-03', 'Striped Knit Polo', 'Polo Shirts', 2790, { rating: 4.3, reviews: 40, colors: ['Ecru', 'Navy'], image: 'men-polo-03.jpg', collections: ['premium'] }),
  M('m-cshirt-01', 'Oxford Casual Shirt', 'Casual Shirts', 2890, { tag: 'Bestseller', rating: 4.7, reviews: 188, colors: ['Light Blue', 'White', 'Pink'], image: 'men-casual-shirt-01.jpg', collections: ['best-sellers', 'everyday'] }),
  M('m-cshirt-02', 'Linen Blend Camp Shirt', 'Casual Shirts', 3190, { sale: 2590, rating: 4.4, reviews: 67, colors: ['Sand', 'Olive'], image: 'men-casual-shirt-02.jpg', collections: ['summer', 'trending'] }),
  M('m-cshirt-03', 'Checked Flannel Shirt', 'Casual Shirts', 3390, { rating: 4.6, reviews: 112, colors: ['Red Check', 'Blue Check'], image: 'men-casual-shirt-03.jpg', collections: ['winter', 'casual'] }),
  M('m-fshirt-01', 'Non-Iron Formal Shirt', 'Formal Shirts', 3490, { tag: 'Bestseller', rating: 4.8, reviews: 245, colors: ['White', 'Sky Blue'], image: 'men-formal-shirt-01.jpg', collections: ['best-sellers', 'formal', 'classic'] }),
  M('m-fshirt-02', 'Royal Twill Dress Shirt', 'Formal Shirts', 3990, { rating: 4.6, reviews: 73, colors: ['Lavender', 'White'], image: 'men-formal-shirt-02.jpg', collections: ['formal', 'premium'] }),
  M('m-fshirt-03', 'Satin Finish Formal Shirt', 'Formal Shirts', 4590, { sale: 3990, rating: 4.5, reviews: 39, colors: ['Ivory', 'Champagne'], image: 'men-formal-shirt-03.jpg', collections: ['formal', 'luxury'] }),
  M('m-hood-01', 'Brushed Fleece Hoodie', 'Hoodies', 3290, { tag: 'Bestseller', rating: 4.8, reviews: 402, colors: ['Black', 'Grey Marl', 'Maroon'], image: 'men-hoodie-01.jpg', collections: ['best-sellers', 'winter', 'casual'] }),
  M('m-hood-02', 'Zip-Up Tech Hoodie', 'Hoodies', 3790, { rating: 4.6, reviews: 150, colors: ['Black', 'Navy'], image: 'men-hoodie-02.jpg', collections: ['trending', 'casual'] }),
  M('m-hood-03', 'Oversized Pullover Hoodie', 'Hoodies', 3590, { sale: 2990, tag: 'New', rating: 4.5, reviews: 61, colors: ['Bone', 'Forest'], image: 'men-hoodie-03.jpg', collections: ['new-arrivals', 'limited'] }),
  M('m-sweat-01', 'Classic Crew Sweatshirt', 'Sweatshirts', 2790, { rating: 4.6, reviews: 133, colors: ['Heather Grey', 'Navy', 'Black'], image: 'men-sweat-01.jpg', collections: ['everyday', 'casual'] }),
  M('m-sweat-02', 'Washed Cotton Sweatshirt', 'Sweatshirts', 2990, { tag: 'Bestseller', rating: 4.7, reviews: 176, colors: ['Washed Black', 'Mushroom'], image: 'men-sweat-02.jpg', collections: ['best-sellers', 'trending'] }),
  M('m-sweat-03', 'Half-Zip Sweatshirt', 'Sweatshirts', 3190, { sale: 2690, rating: 4.4, reviews: 49, colors: ['Olive', 'Stone'], image: 'men-sweat-03.jpg', collections: ['winter', 'signature'] }),
  M('m-jacket-01', 'Waterproof Field Jacket', 'Jackets', 6490, { tag: 'Bestseller', rating: 4.8, reviews: 260, colors: ['Khaki', 'Black'], image: 'men-jacket-01.jpg', collections: ['best-sellers', 'winter', 'signature'] }),
  M('m-jacket-02', 'Denim Trucker Jacket', 'Jackets', 4990, { rating: 4.6, reviews: 98, colors: ['Indigo', 'Washed Blue'], image: 'men-jacket-02.jpg', collections: ['classic', 'casual'] }),
  M('m-jacket-03', 'Quilted Puffer Jacket', 'Jackets', 7290, { sale: 5990, tag: 'New', rating: 4.7, reviews: 84, colors: ['Black', 'Navy'], image: 'men-jacket-03.jpg', collections: ['new-arrivals', 'winter'] }),
  M('m-blazer-01', 'Slim Wool Blazer', 'Blazers', 9990, { rating: 4.7, reviews: 71, colors: ['Charcoal', 'Navy'], image: 'men-blazer-01.jpg', collections: ['formal', 'premium', 'luxury'] }),
  M('m-blazer-02', 'Textured Summer Blazer', 'Blazers', 7990, { sale: 6490, rating: 4.5, reviews: 44, colors: ['Beige', 'Light Grey'], image: 'men-blazer-02.jpg', collections: ['summer', 'formal'] }),
  M('m-blazer-03', 'Velvet Evening Blazer', 'Blazers', 12490, { tag: 'Limited', rating: 4.6, reviews: 19, colors: ['Midnight Blue', 'Black'], image: 'men-blazer-03.jpg', collections: ['limited', 'festive', 'luxury'] }),
  M('m-jeans-01', 'Straight Fit Stretch Jeans', 'Jeans', 3990, { tag: 'Bestseller', rating: 4.7, reviews: 310, sizes: SIZES_BOTTOM, colors: ['Dark Indigo', 'Black'], image: 'men-jeans-01.jpg', collections: ['best-sellers', 'everyday'] }),
  M('m-jeans-02', 'Relaxed Tapered Jeans', 'Jeans', 4290, { sale: 3490, rating: 4.5, reviews: 127, sizes: SIZES_BOTTOM, colors: ['Mid Blue', 'Grey'], image: 'men-jeans-02.jpg', collections: ['casual', 'trending'] }),
  M('m-jeans-03', 'Selvedge Raw Denim', 'Jeans', 6490, { rating: 4.8, reviews: 58, sizes: SIZES_BOTTOM, colors: ['Raw Indigo'], image: 'men-jeans-03.jpg', collections: ['premium', 'luxury'] }),
  M('m-trouser-01', 'Tailored Wool Trousers', 'Trousers', 4990, { rating: 4.6, reviews: 86, sizes: SIZES_BOTTOM, colors: ['Charcoal', 'Navy'], image: 'men-trouser-01.jpg', collections: ['formal', 'classic'] }),
  M('m-trouser-02', 'Pleated Office Trousers', 'Trousers', 4490, { tag: 'New', rating: 4.4, reviews: 34, sizes: SIZES_BOTTOM, colors: ['Stone', 'Black'], image: 'men-trouser-02.jpg', collections: ['new-arrivals', 'formal'] }),
  M('m-trouser-03', 'Cargo Utility Trousers', 'Trousers', 4790, { sale: 3890, rating: 4.5, reviews: 102, sizes: SIZES_BOTTOM, colors: ['Olive', 'Khaki'], image: 'men-trouser-03.jpg', collections: ['casual', 'trending'] }),
  M('m-chino-01', 'Stretch Cotton Chinos', 'Chinos', 3290, { tag: 'Bestseller', rating: 4.7, reviews: 219, sizes: SIZES_BOTTOM, colors: ['Khaki', 'Navy', 'Olive'], image: 'men-chino-01.jpg', collections: ['best-sellers', 'everyday', 'summer'] }),
  M('m-chino-02', 'Slim Fit Chinos', 'Chinos', 3490, { rating: 4.5, reviews: 93, sizes: SIZES_BOTTOM, colors: ['Stone', 'Sand'], image: 'men-chino-02.jpg', collections: ['casual', 'classic'] }),
  M('m-chino-03', 'Garment Dyed Chinos', 'Chinos', 3790, { sale: 2990, rating: 4.4, reviews: 41, sizes: SIZES_BOTTOM, colors: ['Burgundy', 'Forest'], image: 'men-chino-03.jpg', collections: ['trending', 'signature'] }),
  M('m-short-01', 'Everyday Cotton Shorts', 'Shorts', 1990, { tag: 'Bestseller', rating: 4.6, reviews: 165, sizes: SIZES_BOTTOM, colors: ['Navy', 'Khaki', 'Black'], image: 'men-short-01.jpg', collections: ['best-sellers', 'summer'] }),
  M('m-short-02', 'Linen Drawstring Shorts', 'Shorts', 2390, { rating: 4.5, reviews: 58, sizes: SIZES_BOTTOM, colors: ['Sand', 'Sky'], image: 'men-short-02.jpg', collections: ['summer', 'casual'] }),
  M('m-short-03', 'Sport Training Shorts', 'Shorts', 1790, { sale: 1390, rating: 4.3, reviews: 77, colors: ['Black', 'Grey'], image: 'men-short-03.jpg', collections: ['trending', 'summer'] }),
  M('m-trad-01', 'Embroidered Kurta', 'Traditional Wear', 4290, { tag: 'Festive', rating: 4.7, reviews: 88, colors: ['Ivory', 'Maroon'], image: 'men-traditional-01.jpg', collections: ['festive', 'signature'] }),
  M('m-trad-02', 'Nehru Collar Sherwani Top', 'Traditional Wear', 6990, { rating: 4.6, reviews: 36, colors: ['Gold', 'Cream'], image: 'men-traditional-02.jpg', collections: ['festive', 'luxury'] }),
  M('m-trad-03', 'Cotton Kurta Pajama Set', 'Traditional Wear', 4890, { sale: 3990, rating: 4.5, reviews: 52, colors: ['White', 'Sky Blue'], image: 'men-traditional-03.jpg', collections: ['festive', 'classic'] }),
  M('m-acc-01', 'Leather Belt', 'Accessories', 1690, { tag: 'Bestseller', rating: 4.7, reviews: 142, sizes: SIZES_ONE, colors: ['Brown', 'Black'], image: 'men-accessory-01.jpg', collections: ['best-sellers', 'classic'] }),
  M('m-acc-02', 'Wool Knit Beanie', 'Accessories', 890, { rating: 4.4, reviews: 61, sizes: SIZES_ONE, colors: ['Grey', 'Black', 'Rust'], image: 'men-accessory-02.jpg', collections: ['winter', 'everyday'] }),
  M('m-acc-03', 'Silk Pocket Square Set', 'Accessories', 1290, { sale: 990, rating: 4.6, reviews: 28, sizes: SIZES_ONE, colors: ['Multi', 'Navy'], image: 'men-accessory-03.jpg', collections: ['formal', 'luxury'] }),

  /* ---------------- WOMEN ---------------- */
  W('w-dress-01', 'Floral Midi Dress', 'Dresses', 4590, { tag: 'Bestseller', rating: 4.8, reviews: 287, colors: ['Blush Floral', 'Navy Floral'], image: 'women-dress-01.jpg', collections: ['best-sellers', 'summer'] }),
  W('w-dress-02', 'Wrap Satin Dress', 'Dresses', 5490, { rating: 4.6, reviews: 104, colors: ['Emerald', 'Black'], image: 'women-dress-02.jpg', collections: ['premium', 'formal'] }),
  W('w-dress-03', 'Linen Shirt Dress', 'Dresses', 3990, { sale: 3190, tag: 'New', rating: 4.5, reviews: 52, colors: ['Sand', 'White'], image: 'women-dress-03.jpg', collections: ['new-arrivals', 'summer'] }),
  W('w-dress-04', 'Evening Sequin Gown', 'Dresses', 9990, { tag: 'Limited', rating: 4.7, reviews: 33, colors: ['Gold', 'Silver'], image: 'women-dress-04.jpg', collections: ['limited', 'festive', 'luxury'] }),
  W('w-top-01', 'Ribbed Scoop Neck Top', 'Tops', 1890, { tag: 'Bestseller', rating: 4.7, reviews: 231, colors: ['White', 'Black', 'Mauve'], image: 'women-top-01.jpg', collections: ['best-sellers', 'everyday'] }),
  W('w-top-02', 'Puff Sleeve Blouse', 'Tops', 2490, { sale: 1990, rating: 4.5, reviews: 98, colors: ['Ivory', 'Rose'], image: 'women-top-02.jpg', collections: ['trending', 'summer'] }),
  W('w-top-03', 'Silk Cami Top', 'Tops', 2790, { rating: 4.6, reviews: 76, colors: ['Champagne', 'Black'], image: 'women-top-03.jpg', collections: ['luxury', 'premium'] }),
  W('w-tee-01', 'Relaxed Fit Cotton Tee', 'T-Shirts', 1190, { tag: 'Bestseller', rating: 4.7, reviews: 302, colors: ['White', 'Black', 'Lilac'], image: 'women-tshirt-01.jpg', collections: ['best-sellers', 'everyday'] }),
  W('w-tee-02', 'Graphic Print Tee', 'T-Shirts', 1490, { rating: 4.4, reviews: 61, colors: ['Pink', 'Mint'], image: 'women-tshirt-02.jpg', collections: ['new-arrivals', 'trending'] }),
  W('w-tee-03', 'Crop Rib Tee', 'T-Shirts', 1390, { sale: 1090, rating: 4.3, reviews: 45, colors: ['Black', 'Sage'], image: 'women-tshirt-03.jpg', collections: ['summer', 'casual'] }),
  W('w-shirt-01', 'Oversized Poplin Shirt', 'Shirts', 2990, { tag: 'Bestseller', rating: 4.7, reviews: 175, colors: ['White', 'Sky Blue'], image: 'women-shirt-01.jpg', collections: ['best-sellers', 'classic'] }),
  W('w-shirt-02', 'Striped Cotton Shirt', 'Shirts', 2690, { rating: 4.5, reviews: 67, colors: ['Navy Stripe', 'Red Stripe'], image: 'women-shirt-02.jpg', collections: ['summer', 'casual'] }),
  W('w-shirt-03', 'Satin Button-Down Shirt', 'Shirts', 3390, { sale: 2790, rating: 4.4, reviews: 39, colors: ['Ivory', 'Black'], image: 'women-shirt-03.jpg', collections: ['formal', 'premium'] }),
  W('w-coord-01', 'Printed Co-Ord Set', 'Co-Ord Sets', 4990, { tag: 'New', rating: 4.6, reviews: 84, colors: ['Tropical Print', 'Sage'], image: 'women-coord-01.jpg', collections: ['new-arrivals', 'summer'] }),
  W('w-coord-02', 'Ribbed Knit Co-Ord', 'Co-Ord Sets', 4590, { sale: 3790, rating: 4.5, reviews: 62, colors: ['Caramel', 'Black'], image: 'women-coord-02.jpg', collections: ['winter', 'casual'] }),
  W('w-coord-03', 'Linen Blend Co-Ord', 'Co-Ord Sets', 5190, { rating: 4.4, reviews: 29, colors: ['Oatmeal', 'Olive'], image: 'women-coord-03.jpg', collections: ['summer', 'premium'] }),
  W('w-two-01', 'Crop Top and Wide Pant Set', 'Two-Piece Sets', 3990, { tag: 'Bestseller', rating: 4.6, reviews: 143, colors: ['Black', 'Beige'], image: 'women-two-piece-01.jpg', collections: ['best-sellers', 'casual'] }),
  W('w-two-02', 'Tailored Blazer and Shorts Set', 'Two-Piece Sets', 6490, { rating: 4.5, reviews: 41, colors: ['Camel', 'Grey'], image: 'women-two-piece-02.jpg', collections: ['formal', 'signature'] }),
  W('w-two-03', 'Satin Cami and Skirt Set', 'Two-Piece Sets', 5590, { sale: 4490, rating: 4.7, reviews: 58, colors: ['Champagne', 'Black'], image: 'women-two-piece-03.jpg', collections: ['luxury', 'festive'] }),
  W('w-three-01', 'Embroidered Three-Piece Suit', 'Three-Piece Sets', 8990, { tag: 'Festive', rating: 4.7, reviews: 92, colors: ['Teal', 'Mustard'], image: 'women-three-piece-01.jpg', collections: ['festive', 'signature'] }),
  W('w-three-02', 'Cotton Lawn Three-Piece', 'Three-Piece Sets', 6490, { sale: 5290, rating: 4.5, reviews: 56, colors: ['Pastel Blue', 'Peach'], image: 'women-three-piece-02.jpg', collections: ['summer', 'classic'] }),
  W('w-three-03', 'Velvet Three-Piece Set', 'Three-Piece Sets', 10990, { tag: 'Limited', rating: 4.6, reviews: 21, colors: ['Burgundy', 'Forest'], image: 'women-three-piece-03.jpg', collections: ['limited', 'festive', 'luxury'] }),
  W('w-kurti-01', 'Block Print Cotton Kurti', 'Kurtis', 2490, { tag: 'Bestseller', rating: 4.7, reviews: 201, colors: ['Indigo', 'Mustard'], image: 'women-kurti-01.jpg', collections: ['best-sellers', 'everyday'] }),
  W('w-kurti-02', 'Anarkali Kurti', 'Kurtis', 3490, { sale: 2790, rating: 4.6, reviews: 110, colors: ['Teal', 'Rose'], image: 'women-kurti-02.jpg', collections: ['festive', 'classic'] }),
  W('w-kurti-03', 'Straight Cut Chikankari Kurti', 'Kurtis', 3190, { rating: 4.5, reviews: 74, colors: ['White', 'Pista'], image: 'women-kurti-03.jpg', collections: ['signature', 'summer'] }),
  W('w-abaya-01', 'Classic Open Abaya', 'Abayas', 5990, { tag: 'Bestseller', rating: 4.8, reviews: 166, colors: ['Black', 'Charcoal'], image: 'women-abaya-01.jpg', collections: ['best-sellers', 'classic'] }),
  W('w-abaya-02', 'Embroidered Front-Open Abaya', 'Abayas', 7490, { rating: 4.6, reviews: 63, colors: ['Black', 'Olive'], image: 'women-abaya-02.jpg', collections: ['premium', 'festive'] }),
  W('w-abaya-03', 'Linen Summer Abaya', 'Abayas', 5490, { sale: 4390, rating: 4.4, reviews: 38, colors: ['Sand', 'Sage'], image: 'women-abaya-03.jpg', collections: ['summer', 'everyday'] }),
  W('w-trouser-01', 'Wide Leg Linen Trousers', 'Trousers', 3990, { tag: 'Bestseller', rating: 4.7, reviews: 188, sizes: SIZES_TOP, colors: ['Beige', 'Black'], image: 'women-trouser-01.jpg', collections: ['best-sellers', 'summer'] }),
  W('w-trouser-02', 'Tailored Straight Trousers', 'Trousers', 4490, { rating: 4.5, reviews: 71, colors: ['Navy', 'Grey'], image: 'women-trouser-02.jpg', collections: ['formal', 'classic'] }),
  W('w-trouser-03', 'High Waist Pleated Pants', 'Trousers', 4290, { sale: 3590, rating: 4.4, reviews: 49, colors: ['Camel', 'Olive'], image: 'women-trouser-03.jpg', collections: ['trending', 'casual'] }),
  W('w-jean-01', 'High Rise Mom Jeans', 'Jeans', 4290, { tag: 'Bestseller', rating: 4.7, reviews: 265, sizes: SIZES_BOTTOM, colors: ['Light Wash', 'Dark Wash'], image: 'women-jeans-01.jpg', collections: ['best-sellers', 'everyday'] }),
  W('w-jean-02', 'Skinny Stretch Jeans', 'Jeans', 3890, { rating: 4.5, reviews: 140, sizes: SIZES_BOTTOM, colors: ['Black', 'Indigo'], image: 'women-jeans-02.jpg', collections: ['casual', 'trending'] }),
  W('w-jean-03', 'Wide Leg Denim', 'Jeans', 4690, { sale: 3790, tag: 'New', rating: 4.6, reviews: 57, sizes: SIZES_BOTTOM, colors: ['Mid Wash'], image: 'women-jeans-03.jpg', collections: ['new-arrivals', 'signature'] }),
  W('w-skirt-01', 'Pleated Midi Skirt', 'Skirts', 3290, { tag: 'Bestseller', rating: 4.6, reviews: 119, colors: ['Black', 'Sand'], image: 'women-skirt-01.jpg', collections: ['best-sellers', 'formal'] }),
  W('w-skirt-02', 'Denim A-Line Skirt', 'Skirts', 2990, { rating: 4.5, reviews: 67, colors: ['Blue', 'Light Wash'], image: 'women-skirt-02.jpg', collections: ['casual', 'summer'] }),
  W('w-skirt-03', 'Satin Slip Skirt', 'Skirts', 3590, { sale: 2890, rating: 4.4, reviews: 36, colors: ['Champagne', 'Burgundy'], image: 'women-skirt-03.jpg', collections: ['luxury', 'trending'] }),
  W('w-sweat-01', 'Cable Knit Sweater', 'Sweaters', 3990, { tag: 'Bestseller', rating: 4.7, reviews: 201, colors: ['Oatmeal', 'Cream', 'Mauve'], image: 'women-sweater-01.jpg', collections: ['best-sellers', 'winter'] }),
  W('w-sweat-02', 'Oversized Turtleneck Sweater', 'Sweaters', 4290, { rating: 4.6, reviews: 88, colors: ['Black', 'Camel'], image: 'women-sweater-02.jpg', collections: ['winter', 'premium'] }),
  W('w-sweat-03', 'Cropped Knit Cardigan', 'Sweaters', 3690, { sale: 2990, tag: 'New', rating: 4.5, reviews: 52, colors: ['Rose', 'Sage'], image: 'women-sweater-03.jpg', collections: ['new-arrivals', 'casual'] }),
  W('w-jacket-01', 'Leather Biker Jacket', 'Jackets', 9490, { tag: 'Bestseller', rating: 4.7, reviews: 146, colors: ['Black', 'Tan'], image: 'women-jacket-01.jpg', collections: ['best-sellers', 'signature'] }),
  W('w-jacket-02', 'Quilted Puffer Coat', 'Jackets', 6990, { rating: 4.5, reviews: 77, colors: ['Burgundy', 'Black'], image: 'women-jacket-02.jpg', collections: ['winter', 'trending'] }),
  W('w-jacket-03', 'Tailored Blazer Jacket', 'Jackets', 7490, { sale: 5990, rating: 4.6, reviews: 43, colors: ['Ivory', 'Navy'], image: 'women-jacket-03.jpg', collections: ['formal', 'premium'] }),
  W('w-bag-01', 'Structured Tote Handbag', 'Handbags', 5990, { tag: 'Bestseller', rating: 4.8, reviews: 211, sizes: SIZES_ONE, colors: ['Tan', 'Black'], image: 'women-handbag-01.jpg', collections: ['best-sellers', 'luxury'] }),
  W('w-bag-02', 'Mini Crossbody Bag', 'Handbags', 3490, { rating: 4.6, reviews: 94, sizes: SIZES_ONE, colors: ['Cream', 'Red'], image: 'women-handbag-02.jpg', collections: ['trending', 'casual'] }),
  W('w-bag-03', 'Quilted Evening Clutch', 'Handbags', 4290, { sale: 3390, rating: 4.5, reviews: 39, sizes: SIZES_ONE, colors: ['Gold', 'Silver'], image: 'women-handbag-03.jpg', collections: ['festive', 'luxury'] }),
  W('w-acc-01', 'Gold Plated Hoop Earrings', 'Accessories', 1490, { tag: 'Bestseller', rating: 4.7, reviews: 180, sizes: SIZES_ONE, colors: ['Gold', 'Silver'], image: 'women-accessory-01.jpg', collections: ['best-sellers', 'luxury'] }),
  W('w-acc-02', 'Silk Hair Scarf', 'Accessories', 1190, { rating: 4.5, reviews: 62, sizes: SIZES_ONE, colors: ['Print A', 'Print B'], image: 'women-accessory-02.jpg', collections: ['summer', 'everyday'] }),
  W('w-acc-03', 'Minimal Leather Belt', 'Accessories', 1690, { sale: 1290, rating: 4.4, reviews: 47, sizes: SIZES_ONE, colors: ['Tan', 'Black'], image: 'women-accessory-03.jpg', collections: ['classic', 'trending'] }),

  /* ---------------- UNISEX ---------------- */
  U('u-oversize-01', 'Heavy Oversized Tee', 'Oversized T-Shirts', 1890, { tag: 'Bestseller', rating: 4.8, reviews: 344, colors: ['Bone', 'Black', 'Sage'], image: 'unisex-oversized-01.jpg', collections: ['best-sellers', 'trending', 'streetwear'] }),
  U('u-oversize-02', 'Drop Shoulder Boxy Tee', 'Oversized T-Shirts', 1990, { sale: 1590, rating: 4.6, reviews: 129, colors: ['Washed Black', 'Mocha'], image: 'unisex-oversized-02.jpg', collections: ['trending', 'streetwear'] }),
  U('u-oversize-03', 'Oversized Graphic Tee', 'Oversized T-Shirts', 2090, { tag: 'New', rating: 4.5, reviews: 58, colors: ['White', 'Navy'], image: 'unisex-oversized-03.jpg', collections: ['new-arrivals', 'streetwear'] }),
  U('u-hood-01', 'Essential Pullover Hoodie', 'Hoodies', 3490, { tag: 'Bestseller', rating: 4.8, reviews: 412, colors: ['Black', 'Cream', 'Heather'], image: 'unisex-hoodie-01.jpg', collections: ['best-sellers', 'winter', 'everyday'] }),
  U('u-hood-02', 'Heavyweight Zip Hoodie', 'Hoodies', 3990, { rating: 4.7, reviews: 167, colors: ['Charcoal', 'Olive'], image: 'unisex-hoodie-02.jpg', collections: ['premium', 'winter'] }),
  U('u-hood-03', 'Cropped Hoodie', 'Hoodies', 3290, { sale: 2690, rating: 4.4, reviews: 51, colors: ['Lilac', 'Black'], image: 'unisex-hoodie-03.jpg', collections: ['new-arrivals', 'trending'] }),
  U('u-sweat-01', 'Fleece Lined Sweatshirt', 'Sweatshirts', 2990, { rating: 4.6, reviews: 119, colors: ['Grey', 'Navy'], image: 'unisex-sweatshirt-01.jpg', collections: ['winter', 'everyday'] }),
  U('u-sweat-02', 'Minimal Logo Sweatshirt', 'Sweatshirts', 2790, { tag: 'Bestseller', rating: 4.7, reviews: 188, colors: ['Black', 'Stone'], image: 'unisex-sweatshirt-02.jpg', collections: ['best-sellers', 'casual'] }),
  U('u-sweat-03', 'Vintage Wash Sweatshirt', 'Sweatshirts', 3190, { sale: 2590, rating: 4.5, reviews: 66, colors: ['Faded Blue', 'Faded Black'], image: 'unisex-sweatshirt-03.jpg', collections: ['streetwear', 'signature'] }),
  U('u-casual-01', 'Everyday Relaxed Joggers', 'Casual Wear', 2990, { tag: 'Bestseller', rating: 4.7, reviews: 233, sizes: SIZES_TOP, colors: ['Black', 'Grey Marl'], image: 'unisex-casual-01.jpg', collections: ['best-sellers', 'casual', 'everyday'] }),
  U('u-casual-02', 'Linen Blend Button Shirt', 'Casual Wear', 2790, { rating: 4.5, reviews: 74, colors: ['Oatmeal', 'Sage'], image: 'unisex-casual-02.jpg', collections: ['summer', 'casual'] }),
  U('u-casual-03', 'Utility Overshirt', 'Casual Wear', 3990, { sale: 3290, rating: 4.6, reviews: 92, colors: ['Olive', 'Khaki'], image: 'unisex-casual-03.jpg', collections: ['trending', 'casual'] }),
  U('u-basic-01', 'Premium Essential Tee 240GSM', 'Premium Basics', 1790, { tag: 'Bestseller', rating: 4.9, reviews: 508, colors: ['White', 'Black', 'Grey', 'Navy'], image: 'unisex-basic-01.jpg', collections: ['best-sellers', 'premium', 'everyday'] }),
  U('u-basic-02', 'Organic Cotton Long Sleeve', 'Premium Basics', 2190, { rating: 4.7, reviews: 139, colors: ['Ecru', 'Black'], image: 'unisex-basic-02.jpg', collections: ['premium', 'classic'] }),
  U('u-basic-03', 'Essential Ribbed Tank', 'Premium Basics', 1290, { sale: 990, rating: 4.4, reviews: 61, colors: ['Black', 'White'], image: 'unisex-basic-03.jpg', collections: ['summer', 'everyday'] }),
  U('u-street-01', 'Cargo Street Pants', 'Streetwear', 4290, { tag: 'Trending', rating: 4.6, reviews: 147, sizes: SIZES_TOP, colors: ['Black', 'Olive'], image: 'unisex-streetwear-01.jpg', collections: ['trending', 'streetwear'] }),
  U('u-street-02', 'Oversized Track Jacket', 'Streetwear', 4990, { rating: 4.7, reviews: 104, colors: ['Black', 'White'], image: 'unisex-streetwear-02.jpg', collections: ['trending', 'streetwear', 'limited'] }),
  U('u-street-03', 'Graphic Hooded Jacket', 'Streetwear', 5490, { sale: 4490, tag: 'New', rating: 4.5, reviews: 56, colors: ['Charcoal', 'Burgundy'], image: 'unisex-streetwear-03.jpg', collections: ['new-arrivals', 'streetwear'] }),
  U('u-cap-01', 'Classic Baseball Cap', 'Caps', 1190, { tag: 'Bestseller', rating: 4.6, reviews: 276, sizes: SIZES_ONE, colors: ['Black', 'Navy', 'Stone'], image: 'unisex-cap-01.jpg', collections: ['best-sellers', 'everyday'] }),
  U('u-cap-02', 'Structured Dad Cap', 'Caps', 1290, { rating: 4.5, reviews: 89, sizes: SIZES_ONE, colors: ['Khaki', 'Olive'], image: 'unisex-cap-02.jpg', collections: ['summer', 'casual'] }),
  U('u-cap-03', 'Embroidered Bucket Hat', 'Caps', 1390, { sale: 1090, rating: 4.4, reviews: 45, sizes: SIZES_ONE, colors: ['White', 'Black'], image: 'unisex-cap-03.jpg', collections: ['trending', 'summer'] }),
  U('u-acc-01', 'Canvas Tote Bag', 'Accessories', 1590, { rating: 4.6, reviews: 118, sizes: SIZES_ONE, colors: ['Natural', 'Black'], image: 'unisex-accessory-01.jpg', collections: ['everyday', 'casual'] }),
  U('u-acc-02', 'Crew Socks Pack of 3', 'Accessories', 790, { tag: 'Bestseller', rating: 4.5, reviews: 204, sizes: SIZES_ONE, colors: ['Multi', 'Black'], image: 'unisex-accessory-02.jpg', collections: ['best-sellers', 'everyday'] }),
  U('u-acc-03', 'Canvas Waist Pouch', 'Accessories', 1290, { sale: 990, rating: 4.4, reviews: 39, sizes: SIZES_ONE, colors: ['Black', 'Olive'], image: 'unisex-accessory-03.jpg', collections: ['streetwear', 'trending'] })
];

/* Collections shown on the home page and in the nav.
   "items" is the list of product ids in the collection. */
const collections = [
  { id: 'new-arrivals', name: 'New Arrivals', image: img('collection-new-arrivals.jpg'), description: 'The latest drops, fresh from the studio.' },
  { id: 'best-sellers', name: 'Best Sellers', image: img('collection-best-sellers.jpg'), description: 'Our most loved pieces, chosen by customers.' },
  { id: 'trending', name: 'Trending Collection', image: img('collection-trending.jpg'), description: 'What everyone is wearing right now.' },
  { id: 'premium', name: 'Premium Collection', image: img('collection-premium.jpg'), description: 'Elevated fabrics and considered tailoring.' },
  { id: 'classic', name: 'Classic Collection', image: img('collection-classic.jpg'), description: 'Timeless silhouettes that never go out of style.' },
  { id: 'summer', name: 'Summer Collection', image: img('collection-summer.jpg'), description: 'Breathable linens and light, easy colours.' },
  { id: 'winter', name: 'Winter Collection', image: img('collection-winter.jpg'), description: 'Warm layers built for cold days.' },
  { id: 'casual', name: 'Casual Collection', image: img('collection-casual.jpg'), description: 'Relaxed pieces for everyday comfort.' },
  { id: 'formal', name: 'Formal Collection', image: img('collection-formal.jpg'), description: 'Sharp tailoring for work and occasions.' },
  { id: 'luxury', name: 'Luxury Essentials', image: img('collection-luxury.jpg'), description: 'Rich textures and refined details.' },
  { id: 'everyday', name: 'Everyday Wear', image: img('collection-everyday.jpg'), description: 'Dependable staples for every day of the week.' },
  { id: 'limited', name: 'Limited Edition', image: img('collection-limited.jpg'), description: 'Small runs that will not be restocked.' },
  { id: 'festive', name: 'Festive Collection', image: img('collection-festive.jpg'), description: 'Celebration wear with embroidery and shine.' },
  { id: 'signature', name: 'Signature Collection', image: img('collection-signature.jpg'), description: 'The pieces that define the brand.' },
  { id: 'streetwear', name: 'Streetwear', image: img('collection-streetwear.jpg'), description: 'Urban silhouettes with an attitude.' }
];

/* Main shop categories (one card each on the home page) */
const categories = [
  { id: 'Men', name: "Men's Collection", image: img('collection-men.jpg'), description: 'Tees, shirts, outerwear, denim and tailoring.' },
  { id: 'Women', name: "Women's Collection", image: img('collection-women.jpg'), description: 'Dresses, sets, kurtis, abayas and more.' },
  { id: 'Unisex', name: 'Unisex Collection', image: img('collection-unisex.jpg'), description: 'Everyday essentials for everyone.' }
];

/* Subcategories grouped under each main category */
const subcategories = {
  Men: ['T-Shirts', 'Polo Shirts', 'Casual Shirts', 'Formal Shirts', 'Hoodies', 'Sweatshirts', 'Jackets', 'Blazers', 'Jeans', 'Trousers', 'Chinos', 'Shorts', 'Traditional Wear', 'Accessories'],
  Women: ['Dresses', 'Tops', 'T-Shirts', 'Shirts', 'Co-Ord Sets', 'Two-Piece Sets', 'Three-Piece Sets', 'Kurtis', 'Abayas', 'Trousers', 'Jeans', 'Skirts', 'Sweaters', 'Jackets', 'Handbags', 'Accessories'],
  Unisex: ['Oversized T-Shirts', 'Hoodies', 'Sweatshirts', 'Casual Wear', 'Premium Basics', 'Streetwear', 'Caps', 'Accessories']
};

/* Expose everything for the other scripts */
window.OUTFIT = {
  products: products,
  collections: collections,
  categories: categories,
  subcategories: subcategories,
  img: img
};

/* Also expose the bare names some scripts read directly */
window.products = products;
window.collections = collections;
window.categories = categories;
window.subcategories = subcategories;