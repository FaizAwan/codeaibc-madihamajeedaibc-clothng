/* Homepage rendering: featured, best sellers, new arrivals and collections.
   Reads from window.OUTFIT (see js/data.js). All data access is guarded so a
   missing array never throws "Cannot read properties of undefined". */

// Safely read the OUTFIT data with defaults.
function data() {
  const o = window.OUTFIT || {};
  return {
    products: Array.isArray(o.products) ? o.products : [],
    collections: Array.isArray(o.collections) ? o.collections : []
  };
}

// Render one product card. Uses the existing product-card markup classes.
function card(item) {
  const onSale = item.sale != null;
  const wished = typeof isWished === "function" ? isWished(item.id) : false;
  const tag = item.tags && item.tags.length ? item.tags[0] : "";
  return (
    '<article class="product-card reveal">' +
      '<a class="product-media" href="shop.html?id=' + item.id + '">' +
        '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy" ' +
        'onerror="this.onerror=null;this.src=\'' + item.fallback + '\'">' +
        (tag ? '<span class="tag">' + tag + '</span>' : '') +
      '</a>' +
      '<button class="wish-btn' + (wished ? ' active' : '') + '" data-wish="' + item.id + '" aria-label="Add to wishlist">&#10084;</button>' +
      '<div class="product-info">' +
        '<span class="cat">' + item.cat + '</span>' +
        '<h3>' + item.name + '</h3>' +
        '<div class="price-row">' +
          (onSale
            ? '<span class="price">$' + item.sale + '</span><s class="muted">$' + item.price + '</s>'
            : '<span class="price">$' + item.price + '</span>') +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

// Fill a grid with cards for a list of products.
function fill(el, list) {
  if (!el) return;
  el.innerHTML = list.map(card).join("");
}

// Pick products belonging to a collection id, or matching a tag.
function pick(all, test, limit) {
  return all.filter(test).slice(0, limit || 8);
}

function renderHome() {
  const d = data();
  const all = d.products;

  // Featured: a mix of best-sellers first.
  fill(document.getElementById("featured"), pick(all, p => p.collections.indexOf("best-sellers") !== -1, 8));

  // Best sellers
  fill(document.getElementById("best"), pick(all, p => (p.tags || []).indexOf("Best Seller") !== -1, 8));

  // New arrivals
  fill(document.getElementById("new"), pick(all, p => p.collections.indexOf("new-arrivals") !== -1, 8));

  // Collections grid
  const coll = document.getElementById("collections");
  if (coll) {
    coll.innerHTML = d.collections.map(c => {
      const count = all.filter(p => p.collections.indexOf(c.id) !== -1).length;
      return (
        '<a class="collection-card reveal" href="shop.html?collection=' + c.id + '">' +
          '<div class="collection-info">' +
            '<h3>' + c.name + '</h3>' +
            '<p class="muted">' + c.description + '</p>' +
            '<span class="muted">' + count + ' pieces</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }
}

// Wishlist buttons on home cards.
function bindWish() {
  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-wish]");
    if (!btn) return;
    const id = btn.getAttribute("data-wish");
    if (typeof toggleWish === "function") toggleWish(id);
    btn.classList.toggle("active");
  });
}

// Newsletter form feedback.
function bindNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    const value = input ? input.value.trim() : "";
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    form.classList.toggle("error", !ok);
    form.classList.toggle("success", ok);
    if (ok) form.reset();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderHome();
  bindWish();
  bindNewsletter();
});