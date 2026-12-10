/* Homepage rendering: collections, best sellers, new arrivals, gallery, newsletter */
(function () {
  const { products, collections } = window.OUTFIT;

  function card(p) {
    const wished = window.Store.isWished(p.id);
    return `
    <article class="product-card reveal">
      <a href="product.html?id=${p.id}" class="product-img">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="tag">${p.badge}</span>` : ''}
      </a>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="price">$${p.price.toLocaleString()}</p>
      </div>
      <button class="wish-btn ${wished ? 'on' : ''}" data-wish="${p.id}" aria-label="Wishlist">&#9825;</button>
    </article>`;
  }

  function renderHome() {
    const collEl = document.getElementById('featured');
    if (collEl) {
      collEl.innerHTML = collections.map((c) => `
        <a href="shop.html?cat=${c.id}" class="collection-card reveal">
          <img src="${c.image}" alt="${c.name}" loading="lazy">
          <div class="collection-text"><span>${c.tagline}</span><h3>${c.name}</h3></div>
        </a>`).join('');
    }
    const best = document.getElementById('best');
    if (best) best.innerHTML = products.filter((p) => p.badge === 'Best Seller').slice(0, 4).map(card).join('');
    const news = document.getElementById('new');
    if (news) news.innerHTML = products.filter((p) => p.badge === 'New').slice(0, 4).map(card).join('');
    bindWish();
  }

  function bindWish() {
    document.querySelectorAll('[data-wish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const on = window.Store.toggleWish(btn.dataset.wish);
        btn.classList.toggle('on', on);
        window.Toast(on ? 'Added to wishlist' : 'Removed from wishlist');
      });
    });
  }

  const form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const err = form.querySelector('.error');
      if (!/^\S+@\S+\.\S+$/.test(input.value.trim())) {
        err.textContent = 'Please enter a valid email address.';
        return;
      }
      err.textContent = '';
      form.reset();
      window.Toast('Welcome to the Outfitly circle.');
    });
  }

  renderHome();
  window.addEventListener('outfit:update', bindWish);
})();