/* Module boot file. Loads after layout.js and store.js.
   Each module starts only if the page has the elements it needs. */
(function () {
  function start() {
    if (window.OutfitProduct) { /* helper only, nothing to start */ }
    if (window.OutfitCart) window.OutfitCart.init();
    if (window.OutfitSearch) window.OutfitSearch.init();
    if (window.OutfitWishlist && document.getElementById("wishlist-grid")) {
      window.OutfitWishlist.init();
    }
    if (window.OutfitNewsletter) window.OutfitNewsletter.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();