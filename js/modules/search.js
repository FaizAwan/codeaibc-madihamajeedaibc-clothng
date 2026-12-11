/* Live search overlay. Creates a search panel on every page and
   filters the catalog from data.js as the visitor types. */
(function () {
  function products() {
    return (window.OUTFIT && window.OUTFIT.products) || [];
  }

  function buildOverlay() {
    if (document.getElementById("searchOverlay")) return;
    const wrap = document.createElement("div");
    wrap.innerHTML =
      '<div class="search-overlay" id="searchOverlay" hidden role="dialog" aria-modal="true" aria-label="Search">' +
        '<div class="search-panel">' +
          '<div class="search-bar">' +
            '<input type="search" id="searchInput" placeholder="Search dresses, jackets, bags..." autocomplete="off">' +
            '<button class="icon-btn" id="searchClose" aria-label="Close search">&times;</button>' +
          "</div>" +
          '<ul class="search-results" id="searchResults"></ul>' +
        "</div>" +
      "</div>";
    document.body.appendChild(wrap);
  }

  function matches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products().filter(function (p) {
      const haystack = [p.name, p.category, p.subcategory, p.collection]
        .filter(Boolean).join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    }).slice(0, 8);
  }

  function renderResults(query) {
    const list = document.getElementById("searchResults");
    if (!list) return;
    const found = matches(query);
    if (!query.trim()) { list.innerHTML = ""; return; }
    if (!found.length) {
      list.innerHTML = '<li class="muted">No products match "' + query.replace(/</g, "&lt;") + '".</li>';
      return;
    }
    list.innerHTML = found.map(function (p) {
      return (
        '<li><a href="shop.html?q=' + encodeURIComponent(p.name) + '">' +
          '<img src="' + (p.image || "") + '" alt="">' +
          "<span>" + p.name + "</span>" +
          '<span class="muted">$' + Number(p.price).toFixed(2) + "</span>" +
        "</a></li>"
      );
    }).join("");
  }

  function open() {
    const overlay = document.getElementById("searchOverlay");
    const input = document.getElementById("searchInput");
    if (!overlay) return;
    overlay.hidden = false;
    if (input) { input.value = ""; input.focus(); }
    renderResults("");
  }

  function close() {
    const overlay = document.getElementById("searchOverlay");
    if (overlay) overlay.hidden = true;
  }

  function bind() {
    document.addEventListener("click", function (event) {
      if (event.target.closest("[data-open-search]")) { event.preventDefault(); open(); }
    });
    const input = document.getElementById("searchInput");
    if (input) input.addEventListener("input", function () { renderResults(input.value); });
    const closeBtn = document.getElementById("searchClose");
    if (closeBtn) closeBtn.addEventListener("click", close);
    const overlay = document.getElementById("searchOverlay");
    if (overlay) overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  window.OutfitSearch = { open: open, close: close, init: function () {
    buildOverlay();
    bind();
  } };
})();