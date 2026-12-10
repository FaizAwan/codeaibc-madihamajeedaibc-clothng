/* Shared layout: logo, header, mega menu, mobile nav, footer, loader, reveal animations */
(function () {
  const LOGO = '<a href="index.html" class="logo" aria-label="Outfitly home"><span class="logo-word">OUTFITLY</span><span class="logo-rule"></span></a>';

  const header = `
  <header class="site-header" id="siteHeader">
    <div class="header-inner">
      <button class="icon-btn nav-toggle" id="navToggle" aria-label="Open menu"><span></span><span></span></button>
      <nav class="main-nav" id="mainNav" aria-label="Primary">
        <div class="nav-item has-mega">
          <a href="shop.html">Shop</a>
          <div class="mega">
            <div class="mega-col">
              <h4>Men</h4>
              <a href="shop.html?cat=men&type=formal">Formal Wear</a>
              <a href="shop.html?cat=men&type=casual">Casual Wear</a>
              <a href="shop.html?cat=men">Men's Collection</a>
            </div>
            <div class="mega-col">
              <h4>Women</h4>
              <a href="shop.html?cat=women&type=formal">Formal Wear</a>
              <a href="shop.html?cat=women&type=casual">Casual Wear</a>
              <a href="shop.html?cat=women">Women's Collection</a>
            </div>
            <div class="mega-col">
              <h4>Discover</h4>
              <a href="shop.html?sort=new">New Arrivals</a>
              <a href="shop.html?sort=best">Best Sellers</a>
              <a href="shop.html?cat=essentials">Luxury Essentials</a>
            </div>
          </div>
        </div>
        <a href="shop.html?cat=men">Men</a>
        <a href="shop.html?cat=women">Women</a>
        <a href="about.html">Our House</a>
        <a href="contact.html">Contact</a>
      </nav>
      ${LOGO}
      <div class="header-actions">
        <a href="shop.html" class="icon-btn" aria-label="Search">&#x2315;</a>
        <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">&#9825;<span class="badge" id="wish-count">0</span></a>
        <a href="cart.html" class="icon-btn" aria-label="Cart">&#9633;<span class="badge" id="cart-count">0</span></a>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="footer-grid">
      <div>
        ${LOGO}
        <p class="muted">Timeless style. Unmatched elegance. Crafted in Milan and Florence since 1989.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="shop.html?cat=men">Men</a>
        <a href="shop.html?cat=women">Women</a>
        <a href="shop.html?sort=new">New Arrivals</a>
        <a href="shop.html?sort=best">Best Sellers</a>
      </div>
      <div>
        <h4>House</h4>
        <a href="about.html">About Us</a>
        <a href="contact.html">Contact</a>
        <a href="account.html">My Account</a>
        <a href="track.html">Order Tracking</a>
      </div>
      <div>
        <h4>Connect</h4>
        <a href="mailto:hello@outfitly.com">hello@outfitly.com</a>
        <a href="https://wa.me/390000000000" target="_blank" rel="noopener">WhatsApp</a>
        <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a>
      </div>
    </div>
    <p class="copy">&copy; ${new Date().getFullYear()} Outfitly. All rights reserved.</p>
  </footer>`;

  const loader = `<div class="loader" id="loader"><div class="loader-mark">OUTFITLY</div></div>`;

  document.body.insertAdjacentHTML('afterbegin', loader + header);
  document.body.insertAdjacentHTML('beforeend', footer);

  const siteHeader = document.getElementById('siteHeader');
  const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.classList.toggle('active', open);
  });

  function updateCounts() {
    const c = document.getElementById('cart-count');
    const w = document.getElementById('wish-count');
    if (c) c.textContent = window.Store.cartCount();
    if (w) w.textContent = window.Store.getWishlist().length;
  }
  window.addEventListener('outfit:update', updateCounts);
  updateCounts();

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hide'), 450);
  });
  window.Toast = function (msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };
})();