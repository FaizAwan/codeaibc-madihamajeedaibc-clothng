/* Shared product card helper, used by home and shop pages.
   Exposes window.OutfitProduct so every module can build the same card. */
(function () {
  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function priceText(product) {
    const current = Number(product.price || 0).toFixed(2);
    if (product.oldPrice && product.oldPrice > product.price) {
      return (
        '<span class="price">$' + current + "</span>" +
        '<span class="old-price">$' + Number(product.oldPrice).toFixed(2) + "</span>"
      );
    }
    return '<span class="price">$' + current + "</span>";
  }

  function card(product, wished) {
    const id = escapeHtml(product.id);
    const name = escapeHtml(product.name);
    const image = escapeHtml(product.image || "");
    const category = escapeHtml(product.category || "");
    const badge = product.badge
      ? '<span class="tag">' + escapeHtml(product.badge) + "</span>"
      : "";
    return (
      '<article class="product-card reveal" data-id="' + id + '">' +
        '<div class="product-media">' +
          '<img src="' + image + '" alt="' + name + '" loading="lazy">' +
          badge +
          '<button class="wish-btn' + (wished ? " active" : "") + '" data-wish="' + id + '" aria-label="Add to wishlist">&#9825;</button>' +
        "</div>" +
        '<div class="product-info">' +
          '<span class="cat">' + category + "</span>" +
          '<h3>' + name + "</h3>" +
          '<div class="price-row">' + priceText(product) + "</div>" +
          '<button class="add-btn" data-add="' + id + '">Add to cart</button>' +
        "</div>" +
      "</article>"
    );
  }

  window.OutfitProduct = { card: card, escapeHtml: escapeHtml, priceText: priceText };
})();