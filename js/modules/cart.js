/* Cart drawer module. Builds a slide-in cart panel on every page
   and keeps it in sync with store.js (localStorage cart). */
(function () {
  const TAX_RATE = 0.08;

  function getStore() {
    return window.OUTFIT_STORE || window.Store || null;
  }

  function findProduct(id) {
    const data = window.OUTFIT || {};
    const list = data.products || [];
    return list.find(function (p) { return p.id === id; }) || null;
  }

  function money(value) {
    return "$" + Number(value || 0).toFixed(2);
  }

  function buildDrawer() {
    if (document.getElementById("cartDrawer")) return;
    const wrap = document.createElement("div");
    wrap.innerHTML =
      '<div class="cart-overlay" id="cartOverlay" hidden></div>' +
      '<aside class="cart-drawer" id="cartDrawer" aria-hidden="true" aria-label="Shopping cart">' +
        '<header class="cart-drawer-head">' +
          "<h2>Your cart</h2>" +
          '<button class="icon-btn" id="cartClose" aria-label="Close cart">&times;</button>' +
        "</header>" +
        '<div class="cart-drawer-body" id="cartItems"></div>' +
        '<footer class="cart-drawer-foot">' +
          '<div class="cart-totals" id="cartTotals"></div>' +
          '<a class="btn btn-gold" href="shop.html">Continue shopping</a>' +
        "</footer>" +
      "</aside>";
    document.body.appendChild(wrap);
  }

  function renderItems() {
    const store = getStore();
    const box = document.getElementById("cartItems");
    const totalsBox = document.getElementById("cartTotals");
    if (!box || !store) return;

    const cart = store.getCart ? store.getCart() : [];
    if (!cart.length) {
      box.innerHTML = '<p class="muted empty">Your cart is empty.</p>';
      if (totalsBox) totalsBox.innerHTML = "";
      return;
    }

    box.innerHTML = cart.map(function (line) {
      const product = findProduct(line.id) || { name: line.id, price: 0, image: "" };
      return (
        '<div class="cart-line" data-id="' + line.id + '">' +
          '<img src="' + (product.image || "") + '" alt="">' +
          '<div class="cart-line-info">' +
            "<strong>" + product.name + "</strong>" +
            '<span class="muted">' + money(product.price) + "</span>" +
            '<div class="qty">' +
              '<button data-qty="-1" aria-label="Decrease">&minus;</button>' +
              "<span>" + line.qty + "</span>" +
              '<button data-qty="1" aria-label="Increase">+</button>' +
            "</div>" +
          "</div>" +
          '<button class="remove-line" aria-label="Remove item">&times;</button>' +
        "</div>"
      );
    }).join("");

    if (totalsBox) {
      const subtotal = cart.reduce(function (sum, line) {
        const product = findProduct(line.id);
        return sum + (product ? product.price * line.qty : 0);
      }, 0);
      const tax = subtotal * TAX_RATE;
      totalsBox.innerHTML =
        "<div><span>Subtotal</span><span>" + money(subtotal) + "</span></div>" +
        "<div><span>Tax (8%)</span><span>" + money(tax) + "</span></div>" +
        "<div class=\"grand\"><span>Total</span><span>" + money(subtotal + tax) + "</span></div>";
    }
  }

  function open() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (!drawer) return;
    renderItems();
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    if (overlay) overlay.hidden = false;
  }

  function close() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (overlay) overlay.hidden = true;
  }

  function bind() {
    const store = getStore();
    const drawer = document.getElementById("cartDrawer");
    if (!drawer) return;

    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-open-cart]");
      if (trigger) { event.preventDefault(); open(); }
    });

    const closeBtn = document.getElementById("cartClose");
    const overlay = document.getElementById("cartOverlay");
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (overlay) overlay.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    drawer.addEventListener("click", function (event) {
      const line = event.target.closest(".cart-line");
      if (!line || !store) return;
      const id = line.getAttribute("data-id");
      const qtyBtn = event.target.closest("[data-qty]");
      if (qtyBtn) {
        const delta = Number(qtyBtn.getAttribute("data-qty"));
        const current = store.getCart().find(function (l) { return l.id === id; });
        if (current && store.updateQty) store.updateQty(id, current.qty + delta);
      }
      if (event.target.closest(".remove-line") && store.removeFromCart) {
        store.removeFromCart(id);
      }
    });

    window.addEventListener("outfit:cart", renderItems);
  }

  window.OutfitCart = { open: open, close: close, render: renderItems, init: function () {
    buildDrawer();
    bind();
    renderItems();
  } };
})();