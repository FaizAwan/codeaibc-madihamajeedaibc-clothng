/* Shop page: filters, sorting, quick view, search */
(function () {
  const { products } = window.OUTFIT;
  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  const state = {
    cat: params.get('cat') || 'all',
    type: params.get('type') || 'all',
    sort: params.get('sort') || 'featured',
    q: ''
  };

  const catSel = document.getElementById('filterCat');
  const typeSel = document.getElementById('filterType');
  const sortSel = document.getElementById('sortBy');
  const search = document.getElementById('searchBox');
  const countEl = document.getElementById('resultCount');

  catSel.value = state.cat;
  typeSel.value = state.type;
  sortSel.value = state.sort;

  function filtered() {
    let list = products.filter((p) => {
      if (state.cat === 'new') return p.badge === 'New';
      if (state.cat === 'essentials') return p.type === 'essentials';
      if (state.cat !== 'all' && p.category !== state.cat) return false;
      if (state.type !== 'all' && p.type !== state.type) return false;
      if (state.q && !p.name.toLowerCase().includes(state.q)) return false;
      return true;
    });
    if (state.sort === 'low') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'high') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'best') list = list.filter((p) => p.badge === 'Best Seller').concat(list.filter((p) => p.badge !== 'Best Seller'));
    if (state.sort === 'new') list = list.filter((p) => p.badge === 'New').concat(list.filter((p) => p.badge !== 'New'));
    return list;
  }

  function render() {
    const list = filtered();
    countEl.textContent = `${list.length} piece${list.length === 1 ? '' : 's'}`;
    grid.innerHTML = list.length ? list.map((p) => `
      <article class="product-card reveal in-view">
        <a href="product.html?id=${p.id}" class="product-img">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
          ${p.badge ? `<span class="tag">${p.badge}</span>` : ''}
          <span class="quick-view" data-quick="${p.id}">Quick View</span>
        </a>
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="price">$${p.price.toLocaleString()}</p>
        </div>
        <button class="wish-btn ${window.Store.isWished(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Wishlist">&#9825;</button>
      </article>`).join('') : '<p class="empty">No pieces match these filters yet.</p>';
    bind();
  }

  function bind() {
    grid.querySelectorAll('[data-wish]').forEach((b) => b.addEventListener('click', () => {
      const on = window.Store.toggleWish(b.dataset.wish);
      b.classList.toggle('on', on);
      window.Toast(on ? 'Added to wishlist' : 'Removed from wishlist');
    }));
    grid.querySelectorAll('[data-quick]').forEach((b) => b.addEventListener('click', (e) => {
      e.preventDefault();
      openQuick(b.dataset.quick);
    }));
  }

  function openQuick(id) {
    const p = window.Store.productById(id);
    const modal = document.getElementById('quickModal');
    modal.querySelector('.modal-body').innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}">
      <div>
        <h3>${p.name}</h3>
        <p class="price">$${p.price.toLocaleString()}</p>
        <p class="muted">${p.description}</p>
        <a class="btn btn-gold" href="product.html?id=${p.id}">View Details</a>
      </div>`;
    modal.classList.add('open');
  }

  document.getElementById('modalClose').addEventListener('click', () => document.getElementById('quickModal').classList.remove('open'));

  catSel.addEventListener('change', () => { state.cat = catSel.value; render(); });
  typeSel.addEventListener('change', () => { state.type = typeSel.value; render(); });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; render(); });
  search.addEventListener('input', () => { state.q = search.value.trim().toLowerCase(); render(); });

  render();
})();