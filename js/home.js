/* Homepage: renders collections, best sellers, new arrivals and handles the newsletter */
(function () {
  const OUT = window.OUTFIT;
  const Store = window.Store;

  // Builds one product card
  function card(p, i) {
    const wished = Store.isWished(p.id);
    return `
      <article class="product-card reveal" style="transition-delay:${i * 80}ms">
        <div class="product-media">
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
          <button class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Add to wishlist">${wished ? '♥' : '♡'}</button>
          <img src="${p.img}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product-info">
          <span class="cat">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="price-row">
            <span class="price">$${p.price}${p.old ? `<s>$${p.old}</s>` : ''}</span>
            <button class="add-btn" data-add="${p.id}">Add</button>
          </div>
        </div>
      </article>`;
  }

  // Renders the three product sections and the collection tiles
  function renderHome() {
    const feat = document.getElementById('featured');
    const best = document.getElementById('best');
    const news = document.getElementById('new');
    const colls = document.getElementById('collections');

    if (colls && OUT.collections) {
      colls.innerHTML = OUT.collections.map(c => `
        <a class="collection-card reveal" href="shop.html?cat=${encodeURIComponent(c.cat)}">
          <img src="${c.img}" alt="${c.title}" loading="lazy">
          <div class="collection-info"><h3>${c.title}</h3><span>${c.sub}</span></div>
        </a>`).join('');
    }

    const bestList = OUT.products.filter(p => p.best).slice(0, 4);
    const newList = OUT.products.filter(p => p.isNew).slice(0, 4);
    const featList = OUT.products.slice(0, 8);

    if (feat) feat.innerHTML = featList.map(card).join('');
    if (best) best.innerHTML = bestList.map(card).join('');
    if (news) news.innerHTML = newList.map(card).join('');

    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal').forEach(el => requestAnimationFrame(() => el.classList.add('in')));
    });
  }

  // Binds wishlist and add-to-bag clicks inside product sections
  function bindWish() {
    document.addEventListener('click', e => {
      const wish = e.target.closest('[data-wish]');
      const add = e.target.closest('[data-add]');
      if (wish) {
        const on = Store.toggleWish(wish.dataset.wish);
        window.Toast?.(on ? 'Saved to wishlist' : 'Removed from wishlist');
        wish.classList.toggle('active', on);
        wish.textContent = on ? '♥' : '♡';
      } else if (add) {
        Store.addToCart(add.dataset.add, 1);
        window.Toast?.('Added to your bag');
      }
    });
  }

  // Newsletter signup with simple validation
  function bindNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const err = form.querySelector('.error');
      const ok = /^\S+@\S+\.\S+$/.test(input.value.trim());
      if (err) err.textContent = ok ? '' : 'Please enter a valid email address.';
      if (ok) {
        form.innerHTML = '<p class="success">Thank you. Your welcome offer is on its way.</p>';
        window.Toast?.('Subscribed');
      }
    });
  }

  renderHome();
  bindWish();
  bindNewsletter();
})();