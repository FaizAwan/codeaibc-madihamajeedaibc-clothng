/* ==========================================================
   Home page: featured, best sellers, new arrivals, collections
   ========================================================== */

// Read the shared data safely. Falls back to empty arrays so a missing source never crashes.
function data() {
  const o = window.OUTFIT || {};
  return {
    products: Array.isArray(o.products) ? o.products : [],
    collections: Array.isArray(o.collections) ? o.collections : []
  };
}

// Build one product card (same markup/classes as before).
function card(product) {
  const wished = window.Store ? window.Store.isWished(product.id) : false;
  const price = product.sale || product.price;
  const tag = (product.tags && product.tags[0]) || '';
  return `
    <article class="product-card reveal">
      <a href="shop.html?item=${product.id}" class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${tag ? `<span class="tag">${tag}</span>` : ''}
      </a>
      <div class="product-info">
        <span class="cat">${product.cat.type}</span>
        <h3>${product.name}</h3>
        <div class="price-row">
          <span class="price">\u20B9${price.toLocaleString('en-IN')}</span>
          ${product.sale ? `<s>\u20B9${product.price.toLocaleString('en-IN')}</s>` : ''}
        </div>
        <button class="add-btn ${wished ? 'active' : ''}" data-wish="${product.id}" aria-label="Add to wishlist">\u2665</button>
      </div>
    </article>`;
}

function renderHome() {
  const { products, collections } = data();

  const featuredEl = document.getElementById('featured');
  const bestEl = document.getElementById('best');
  const newEl = document.getElementById('new');
  const collEl = document.getElementById('collections');

  const featured = products.filter(p => p.tags.includes('Premium')).slice(0, 4);
  const best = products.filter(p => p.tags.includes('Best Seller')).slice(0, 8);
  const fresh = products.filter(p => p.collections.includes('new-arrivals')).slice(0, 8);
  const homeCollections = collections.filter(c => ['best-sellers', 'trending', 'summer', 'winter', 'men', 'women', 'unisex', 'festive'].includes(c.id));

  if (featuredEl) featuredEl.innerHTML = featured.map(card).join('');
  if (bestEl) bestEl.innerHTML = best.map(card).join('');
  if (newEl) newEl.innerHTML = fresh.map(card).join('');
  if (collEl) {
    collEl.innerHTML = homeCollections.map(c => `
      <a href="shop.html?collection=${c.id}" class="collection-card reveal">
        <img src="${c.image}" alt="${c.name}" loading="lazy">
        <div class="collection-info">
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
        </div>
      </a>`).join('');
  }
}

// Wishlist toggles on the home cards.
function bindWish() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-wish]');
    if (!btn || !window.Store) return;
    const id = btn.dataset.wish;
    window.Store.toggleWish(id);
    btn.classList.toggle('active', window.Store.isWished(id));
  });
}

// Newsletter form feedback.
function bindNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const value = input ? input.value.trim() : '';
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const msg = form.querySelector('.form-msg') || form.appendChild(Object.assign(document.createElement('p'), { className: 'form-msg' }));
    msg.classList.toggle('error', !valid);
    msg.classList.toggle('success', valid);
    msg.textContent = valid ? 'Thanks for subscribing!' : 'Please enter a valid email address.';
    if (valid) form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  bindWish();
  bindNewsletter();
});