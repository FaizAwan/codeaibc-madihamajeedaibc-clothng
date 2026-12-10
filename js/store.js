/* Outfitly store: cart, wishlist and promo codes saved in localStorage */
const Store = (function () {
  const KEYS = { cart: 'outfitly_cart', wish: 'outfitly_wishlist', promo: 'outfitly_promo' };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getCart() {
    return read(KEYS.cart, []);
  }

  function saveCart(cart) {
    write(KEYS.cart, cart);
    emit();
  }

  function addToCart(id, size, color, qty) {
    const cart = getCart();
    const found = cart.find((i) => i.id === id && i.size === size && i.color === color);
    if (found) found.qty += qty || 1;
    else cart.push({ id, size, color, qty: qty || 1 });
    saveCart(cart);
  }

  function updateQty(index, qty) {
    const cart = getCart();
    if (!cart[index]) return;
    if (qty <= 0) cart.splice(index, 1);
    else cart[index].qty = qty;
    saveCart(cart);
  }

  function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function cartCount() {
    return getCart().reduce((n, i) => n + i.qty, 0);
  }

  function getWishlist() {
    return read(KEYS.wish, []);
  }

  function isWished(id) {
    return getWishlist().includes(id);
  }

  function toggleWish(id) {
    const list = getWishlist();
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    write(KEYS.wish, list);
    emit();
    return idx < 0;
  }

  function getPromo() {
    return read(KEYS.promo, null);
  }

  function applyPromo(code) {
    const key = (code || '').trim().toUpperCase();
    const promo = window.OUTFIT.promos[key];
    if (!promo) return null;
    write(KEYS.promo, { code: key, ...promo });
    emit();
    return key;
  }

  function removePromo() {
    localStorage.removeItem(KEYS.promo);
    emit();
  }

  function productById(id) {
    return window.OUTFIT.products.find((p) => p.id === id);
  }

  function totals() {
    const subtotal = getCart().reduce((sum, i) => {
      const p = productById(i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
    const promo = getPromo();
    let discount = 0;
    if (promo) {
      discount = promo.type === 'percent' ? subtotal * (promo.value / 100) : Math.min(promo.value, subtotal);
    }
    const shipping = subtotal > 0 && subtotal - discount < 500 ? 25 : 0;
    return { subtotal, discount, shipping, total: subtotal - discount + shipping };
  }

  function emit() {
    window.dispatchEvent(new CustomEvent('outfit:update'));
  }

  return {
    getCart, saveCart, addToCart, updateQty, removeFromCart, clearCart, cartCount,
    getWishlist, isWished, toggleWish, getPromo, applyPromo, removePromo, productById, totals
  };
})();
window.Store = Store;