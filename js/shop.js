/* Shop page: filters, sorting, grid rendering and quick view */
(function () {
  const OUT = window.OUTFIT;
  const Store = window.Store;
  const grid = document.getElementById('shop-grid');
  const catSel = document.getElementById('filterCat');
  const typeSel = document.getElementById('filterType');
  const sortSel = document.getElementById('sortBy');
  const search = document.getElementById('searchBox');
  const countEl = document.getElementById('resultCount');
  const modal = document.getElementById('quickModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  if (!grid) return;

  // Returns the products matching current filter, search and sort settings
  function filtered() {
    const q = (search?.value || '').trim().toLowerCase();
    const cat = catSel?.value || 'all';
    const type = typeSel?.value || 'all';
    const sort = sortSel?.value || 'featured';

    let list = OUT.products.filter(p => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (type !== 'all' && p.type !== type) return false;
      if (q && !(p.name + ' ' + p.category + ' ' + p.type).toLowerCase().includes(q)) return false;
      return true;
    });

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  // Draws the product grid
  function render() {
    const list = filtered();
    if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' product' : ' products');

    if (!list.length) {
      grid.innerHTML = '<div class="empty"><h3>No products found</h3><p class="muted">Try a different filter or search term.</p></div>';
      return;
    }

    grid.innerHTML = list.map((p, i) => {
      const wished = Store.isWished(p.id);
      return `
        <article class="product-card reveal" style="transition-delay:${(i % 8) * 60}ms">
          <div class="product-media">
            ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
            <button class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Add to wishlist">${wished ? '♥' : '♡'}</button>
            <img src="${p.img}" alt="${p.name}" loading="lazy">
          </div>
          <div class="product-info">
            <span class="cat">${p.category} · ${p.type}</span>
            <h3>${p.name}</h3>
            <div class="price-row">
              <span class="price">$${p.price}${p.old ? `<s>$${p.old}</s>` : ''}</span>
              <button class="add-btn" data-add="${p.id}">Add</button>
            </div>
            <button class="muted" data-quick="${p.id}" style="font-size:.8rem;margin-top:10px;text-decoration:underline">Quick view</button>
          </div>
        </article>`;
    }).join('');

    requestAnimationFrame(() => {
      grid.querySelectorAll('.reveal').forEach(el => requestAnimationFrame(() => el.classList.add('in')));
    });
  }

  // Opens the quick view modal for a product
  function openQuick(id) {
    const p = Store.productById(id);
    if (!p || !modal || !modalBody) return;
    modalBody.innerHTML = `
      <span class="cat muted">${p.category} · ${p.type}</span>
      <h3>${p.name}</h3>
      <p class="muted">${p.desc || 'A considered piece crafted for everyday luxury.'}</p>
      <span class="price">$${p.price}${p.old ? `<s>$${p.old}</s>` : ''}</span>
      <button class="btn btn-gold" data-add="${p.id}">Add to bag</button>`;
    const img = modal.querySelector('img');
    if (img) img.src = p.img;
    modal.classList.add('open');
  }

  function closeQuick() {
    modal?.classList.remove('open');
  }

  // Wires up all interactive controls on the page
  function bind() {
    [catSel, typeSel, sortSel].forEach(el => el?.addEventListener('change', render));
    search?.addEventListener('input', render);

    grid.addEventListener('click', e => {
      const add = e.target.closest('[data-add]');
      const wish = e.target.closest('[data-wish]');
      const quick = e.target.closest('[data-quick]');
      if (add) {
        Store.addToCart(add.dataset.add, 1);
        window.Toast?.('Added to your bag');
      } else if (wish) {
        const on = Store.toggleWish(wish.dataset.wish);
        window.Toast?.(on ? 'Saved to wishlist' : 'Removed from wishlist');
        render();
      } else if (quick) {
        openQuick(quick.dataset.quick);
      }
    });

    modal?.addEventListener('click', e => {
      if (e.target === modal) closeQuick();
      const add = e.target.closest('[data-add]');
      if (add) {
        Store.addToCart(add.dataset.add, 1);
        window.Toast?.('Added to your bag');
        closeQuick();
      }
    });
    modalClose?.addEventListener('click', closeQuick);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeQuick(); });
  }

  bind();
  render();
})();