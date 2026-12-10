/* Outfitly product catalogue and collections (demo data) */
window.OUTFIT = (function () {
  const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

  const products = [
    { id: 'm-001', name: 'Cashmere Overcoat', category: 'men', type: 'formal', price: 1290, badge: 'Best Seller', colors: ['Camel', 'Charcoal'], sizes: ['S', 'M', 'L', 'XL'], images: [img('1539533018447-63fcce2678e3'), img('1617137968427-85924c800a22')], description: 'A double-faced cashmere overcoat with a soft notch lapel, hand-finished seams and a tailored silhouette built to last decades.' },
    { id: 'm-002', name: 'Tailored Wool Suit', category: 'men', type: 'formal', price: 1850, badge: 'New', colors: ['Navy', 'Black'], sizes: ['S', 'M', 'L', 'XL'], images: [img('1507679799987-c73779587ccf'), img('1594938298603-c8148c4dist-6e5')], description: 'Super 150s Italian wool, half-canvassed construction and a sharp single-breasted cut for effortless sophistication.' },
    { id: 'm-003', name: 'Linen Resort Shirt', category: 'men', type: 'casual', price: 240, badge: '', colors: ['Ivory', 'Sand'], sizes: ['S', 'M', 'L', 'XL'], images: [img('1620012253295-c15cc3e65df4'), img('1598033129183-c4f50c736f10')], description: 'Breathable European linen with a relaxed collar and mother-of-pearl buttons for warm-weather elegance.' },
    { id: 'm-004', name: 'Merino Knit Polo', category: 'men', type: 'casual', price: 320, badge: 'Best Seller', colors: ['Black', 'Cream'], sizes: ['S', 'M', 'L', 'XL'], images: [img('1576566588028-4147f3842f27'), img('1516257984-b1b4d707412e')], description: 'Fine-gauge extra-fine merino with a refined placket and a subtle sheen that looks as good on the weekend as it does at dinner.' },
    { id: 'w-001', name: 'Silk Evening Gown', category: 'women', type: 'formal', price: 1640, badge: 'New', colors: ['Black', 'Champagne'], sizes: ['XS', 'S', 'M', 'L'], images: [img('1566174053879-31528523f8ae'), img('1496747611176-843222e1e57c')], description: 'Bias-cut mulberry silk that drapes fluidly from the shoulder, finished with a open back and hidden zip.' },
    { id: 'w-002', name: 'Structured Blazer', category: 'women', type: 'formal', price: 980, badge: 'Best Seller', colors: ['Ivory', 'Black'], sizes: ['XS', 'S', 'M', 'L'], images: [img('1591047139829-d91aecb6caea'), img('1485968579580-b6d095142e6e')], description: 'A sculpted single-button blazer in fine virgin wool with peak lapels and a clean, architectural shoulder.' },
    { id: 'w-003', name: 'Cream Wool Coat', category: 'women', type: 'casual', price: 1150, badge: '', colors: ['Cream', 'Mocha'], sizes: ['XS', 'S', 'M', 'L'], images: [img('1544022613-e87ca75a784a'), img('1551232864-3f0890e580d9')], description: 'A relaxed wrap silhouette in brushed wool blend, designed to layer effortlessly over everything in your wardrobe.' },
    { id: 'w-004', name: 'Essential Cashmere Knit', category: 'women', type: 'casual', price: 420, badge: 'New', colors: ['Beige', 'Charcoal'], sizes: ['XS', 'S', 'M', 'L'], images: [img('1434389677669-e08b4cac3105'), img('1490481651871-ab68de25d43d')], description: 'Grade-A cashmere with a fitted crew neck and ribbed cuffs — the quiet luxury essential.' },
    { id: 'l-001', name: 'Leather Tote', category: 'women', type: 'essentials', price: 760, badge: 'Luxury Essential', colors: ['Black', 'Tan'], sizes: ['One Size'], images: [img('1584917865442-de89df76afd3'), img('1591561954557-26941169b49e')], description: 'Full-grain Italian calfskin with hand-stitched edges, a suede-lined interior and gold-tone hardware.' },
    { id: 'l-002', name: 'Gold-Plated Chain Belt', category: 'men', type: 'essentials', price: 290, badge: 'Luxury Essential', colors: ['Gold', 'Black'], sizes: ['S', 'M', 'L'], images: [img('1594223274512-ad4803739b7c'), img('1606760227091-3dd870d97f1d')], description: 'A slim chain belt in brushed gold plate over calfskin, a refined finishing detail for tailored looks.' },
    { id: 'l-003', name: 'Silk Scarf', category: 'women', type: 'essentials', price: 210, badge: '', colors: ['Ivory', 'Gold'], sizes: ['One Size'], images: [img('1601924994987-69e26d50dc26'), img('1520903920243-00d872a2d1c9')], description: 'Hand-rolled twill silk with a delicate print, ideal for knotting at the neck or wearing in your hair.' },
    { id: 'l-004', name: 'Leather Derby Shoes', category: 'men', type: 'formal', price: 890, badge: 'Best Seller', colors: ['Black', 'Espresso'], sizes: ['40', '41', '42', '43', '44'], images: [img('1614252235316-8c857d38b5f4'), img('1560343090-f0409e92791a')], description: 'Goodyear-welted calfskin derbies with a leather sole, built to be resoled and worn for a lifetime.' }
  ];

  const collections = [
    { id: 'men', name: "Men's Collection", tagline: 'Precision in every line', image: img('1507679799987-c73779587ccf') },
    { id: 'women', name: "Women's Collection", tagline: 'Grace, cut to measure', image: img('1490481651871-ab68de25d43d') },
    { id: 'new', name: 'New Arrivals', tagline: 'The season, unveiled', image: img('1539533018447-63fcce2678e3') },
    { id: 'essentials', name: 'Luxury Essentials', tagline: 'Pieces that outlast trends', image: img('1584917865442-de89df76afd3') }
  ];

  const promos = {
    OUTFIT10: { label: '10% off', type: 'percent', value: 10 },
    WELCOME50: { label: '$50 off', type: 'flat', value: 50 }
  };

  return { products, collections, promos };
})();