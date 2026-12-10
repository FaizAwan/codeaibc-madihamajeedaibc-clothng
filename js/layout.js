/* Shared layout: logo, header, mobile nav, mega menu, footer, loader, toast and counters */
(function () {
  const LOGO = '<span class="logo-word">Out<em>fit</em>ly</span><span class="logo-rule"></span>';

  // Injects the header markup into the page
  function buildHeader() {
    const page = location.pathname.split('/').pop() || 'index.html';
    const link = (href, label) =>
      `<a href="${href}" class="${page === href ? 'active' : ''}">${label}</a>`;

    const header = document.createElement('header');
    header.className = 'site-header';
    header.id = 'siteHeader';
    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="logo logo-link" aria-label="Outfitly home">${LOGO}</a>
        <nav class="nav" id="mainNav">
          ${link('index.html', 'Home')}
          <div class="has-mega">
            <button class="nav-btn" aria-haspopup="true">Collections ▾</button>
            <div class="mega">
              <div><h4>Women</h4><a href="shop.html?cat=Women">Dresses</a><a href="shop.html?cat=Women">Outerwear</a><a href="shop.html?cat=Women">Knitwear</a></div>
              <div><h4>Men</h4><a href="shop.html?cat=Men">Tailoring</a><a href="shop.html?cat=Men">Shirts</a><a href="shop.html?cat=Men">Denim</a></div>
              <div><h4>Accessories</h4><a href="shop.html?cat=Accessories">Bags</a><a href="shop.html?cat=Accessories">Jewellery</a><a href="shop.html?cat=Accessories">Eyewear</a></div>
            </div>
          </div>
          ${link('shop.html', 'Shop')}
          ${link('about.html', 'About')}
        </nav>
        <div class="header-actions">
          <a href="shop.html" class="icon-btn" aria-label="Wishlist">♡<span class="badge" id="wish-count">0</span></a>
          <a href="shop.html" class="icon-btn" aria-label="Bag">🛍<span class="badge" id="cart-count">0</span></a>
          <button class="nav-toggle" id="navToggle" aria-label="Menu"><span></span><span></span><span></span></button>
        </div>
      </div>`;
    document.body.prepend(header);

    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.id = 'loader';
    loader.innerHTML = `<div class="loader-mark">OUTFITLY</div>`;
    document.body.prepend(loader);
  }

  // Injects the footer markup
  function buildFooter() {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="logo">${LOGO}</a>
            <p class="muted" style="margin-top:18px;max-width:280px">Considered essentials and statement pieces for modern wardrobes.</p>
          </div>
          <div><h5>Shop</h5><ul><li><a href="shop.html">All Products</a></li><li><a href="shop.html?cat=Women">Women</a></li><li><a href="shop.html?cat=Men">Men</a></li><li><a href="shop.html?cat=Accessories">Accessories</a></li></ul></div>
          <div><h5>Company</h5><ul><li><a href="about.html">Our Story</a></li><li><a href="index.html#newsletter">Newsletter</a></li><li><a href="about.html">Careers</a></li></ul></div>
          <div><h5>Help</h5><ul><li><a href="about.html">Shipping</a></li><li><a href="about.html">Returns</a></li><li><a href="about.html">Contact</a></li></ul></div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} Outfitly. All rights reserved.</span><span>Crafted with care</span></div>
      </div>`;
    document.body.appendChild(footer);
  }

  // Adds a toast element used for quick notifications
  function buildToast() {
    const t = document.createElement('div');
    t.className = 'toast';
    t.id = 'toast';
    document.body.appendChild(t);
  }

  // Adds or removes the scrolled state of the header
  function onScroll() {
    const h = document.getElementById('siteHeader');
    if (!h) return;
    h.classList.toggle('scrolled', window.scrollY > 40);
  }

  // Refreshes the cart and wishlist counters
  function updateCounts() {
    const c = document.getElementById('cart-count');
    const w = document.getElementById('wish-count');
    if (c) c.textContent = window.Store.cartCount();
    if (w) w.textContent = window.Store.getWishlist().length;
  }

  // Shows a short notification message
  function Toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(Toast._timer);
    Toast._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }
  window.Toast = Toast;

  // Mobile menu toggle
  function bindNav() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('mainNav');
    toggle?.addEventListener('click', () => {
      toggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
  }

  // Scroll reveal for elements with .reveal
  function bindReveal() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
  }

  function init() {
    buildHeader();
    buildFooter();
    buildToast();
    bindNav();
    updateCounts();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('storage', updateCounts);
    window.addEventListener('store:change', updateCounts);
    setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 500);
    bindReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();