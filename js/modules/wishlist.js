/* Wishlist page module. Renders saved items from store.js when a
   #wishlist-grid container exists on the page. */
(function () {
  function getStore() {
    return window.OUTFIT_STORE || window.Store || null;
  }

  function products() {
    const data = window.OUTFIT || {};
    return data.products || [];
  }

  function render() {
    const grid = document.getElementById("wishlist-grid");
    const store = getStore();
    if (!grid || !store) return;

    const ids = store.getWishlist ? store.getWishlist() : [];
    const list = products().filter(function (p) { return ids.indexOf(p.id) !== -1; });
    const count = document.getElementById("wishlist-count");
    if (count) count.textContent = list.length + " saved";

    if (!list.length) {
      grid.innerHTML = '<p class="muted empty">Your wishlist is empty. Tap the heart on any product to save it.</p>';
      return;
    }

    const card = window.OutfitProduct ? window.OutfitProduct.card : null;
    grid.innerHTML = list.map(function (p) {
      return card ? card(p, true) : "<div>" + p.name + "</div>";
    }).join("");
  }

  function bind() {
    const grid = document.getElementById("wishlist-grid");
    if (!grid) return;
    grid.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-wish]");
      const store = getStore();
      if (btn && store && store.toggleWish) {
        store.toggleWish(btn.getAttribute("data-wish"));
      }
    });
    window.addEventListener("outfit:wishlist", render);
  }

  window.OutfitWishlist = { render: render, init: function () {
    bind();
    render();
  } };
})();