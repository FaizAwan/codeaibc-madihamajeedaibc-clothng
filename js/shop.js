/* Shop page: filtering, sorting, search, product grid and quick-view modal.
   Uses window.OUTFIT from js/data.js. All array access is guarded. */

const state = { cat: "", type: "", sort: "featured", q: "", collection: "", id: "" };

// Read URL params such as shop.html?collection=summer or ?id=m-tee-01.
function readParams() {
  const params = new URLSearchParams(window.location.search);
  state.collection = params.get("collection") || "";
  state.id = params.get("id") || "";
  state.cat = params.get("cat") || "";
}

function allProducts() {
  const o = window.OUTFIT || {};
  return Array.isArray(o.products) ? o.products : [];
}

// Apply gender, subcategory, collection, search and sort filters.
function filtered() {
  let list = allProducts().slice();
  if (state.cat) list = list.filter(p => p.gender === state.cat);
  if (state.type) list = list.filter(p => p.cat === state.type);
  if (state.collection) list = list.filter(p => (p.collections || []).indexOf(state.collection) !== -1);
  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().indexOf(q) !== -1 ||
      p.cat.toLowerCase().indexOf(q) !== -1 ||
      (p.description || "").toLowerCase().indexOf(q) !== -1
    );
  }
  const price = p => (p.sale != null ? p.sale : p.price);
  if (state.sort === "price-asc") list.sort((a, b) => price(a) - price(b));
  if (state.sort === "price-desc") list.sort((a, b) => price(b) - price(a));
  if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  return list;
}

// Render the product grid and result count.
function render() {
  const grid = document.getElementById("shop-grid");
  const count = document.getElementById("resultCount");
  const list = filtered();
  if (count) count.textContent = list.length + " pieces";
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = '<p class="empty muted">No pieces match these filters.</p>';
    return;
  }
  grid.innerHTML = list.map(item => {
    const wished = typeof isWished === "function" ? isWished(item.id) : false;
    const onSale = item.sale != null;
    return (
      '<article class="product-card reveal in">' +
        '<button class="product-media" data-open="' + item.id + '" aria-label="View ' + item.name + '">' +
          '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy" ' +
          'onerror="this.onerror=null;this.src=\'' + item.fallback + '\'">' +
          (item.tags && item.tags.length ? '<span class="tag">' + item.tags[0] + '</span>' : '') +
        '</button>' +
        '<button class="wish-btn' + (wished ? ' active' : '') + '" data-wish="' + item.id + '" aria-label="Wishlist">&#10084;</button>' +
        '<div class="product-info">' +
          '<span class="cat">' + item.cat + '</span>' +
          '<h3>' + item.name + '</h3>' +
          '<div class="price-row">' +
            (onSale
              ? '<span class="price">$' + item.sale + '</span><s class="muted">$' + item.price + '</s>'
              : '<span class="price">$' + item.price + '</span>') +
          '</div>' +
          '<button class="add-btn" data-add="' + item.id + '">Add to cart</button>' +
        '</div>' +
      '</article>'
    );
  }).join("");
}

// Open the quick-view modal for one product.
function openQuick(id) {
  const modal = document.getElementById("quickModal");
  const body = document.getElementById("modalBody");
  const item = allProducts().find(p => p.id === id);
  if (!modal || !body || !item) return;
  body.innerHTML =
    '<div class="modal-grid">' +
      '<img src="' + item.image + '" alt="' + item.name + '" onerror="this.onerror=null;this.src=\'' + item.fallback + '\'">' +
      '<div>' +
        '<span class="cat">' + item.cat + '</span>' +
        '<h2>' + item.name + '</h2>' +
        '<p class="muted">' + (item.description || "") + '</p>' +
        '<p class="price">$' + (item.sale != null ? item.sale : item.price) + '</p>' +
        '<p class="muted">Sizes: ' + (item.sizes || []).join(", ") + '</p>' +
        '<p class="muted">Colors: ' + (item.colors || []).join(", ") + '</p>' +
        '<button class="btn btn-gold" data-add="' + item.id + '">Add to cart</button>' +
      '</div>' +
    '</div>';
  modal.classList.add("open");
}

function closeQuick() {
  const modal = document.getElementById("quickModal");
  if (modal) modal.classList.remove("open");
}

// Wire up all controls on the shop page.
function bind() {
  const cat = document.getElementById("filterCat");
  const type = document.getElementById("filterType");
  const sort = document.getElementById("sortBy");
  const search = document.getElementById("searchBox");
  const close = document.getElementById("modalClose");
  const modal = document.getElementById("quickModal");

  if (cat) cat.addEventListener("change", e => { state.cat = e.target.value; render(); });
  if (type) type.addEventListener("change", e => { state.type = e.target.value; render(); });
  if (sort) sort.addEventListener("change", e => { state.sort = e.target.value; render(); });
  if (search) search.addEventListener("input", e => { state.q = e.target.value.trim(); render(); });
  if (close) close.addEventListener("click", closeQuick);
  if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeQuick(); });

  document.addEventListener("click", function (e) {
    const open = e.target.closest("[data-open]");
    if (open) return openQuick(open.getAttribute("data-open"));
    const wish = e.target.closest("[data-wish]");
    if (wish) {
      const id = wish.getAttribute("data-wish");
      if (typeof toggleWish === "function") toggleWish(id);
      wish.classList.toggle("active");
    }
    const add = e.target.closest("[data-add]");
    if (add && typeof addToCart === "function") {
      addToCart(add.getAttribute("data-add"), 1);
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  readParams();
  if (state.cat) {
    const cat = document.getElementById("filterCat");
    if (cat) cat.value = state.cat;
  }
  bind();
  render();
  if (state.id) openQuick(state.id);
});