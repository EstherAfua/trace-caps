document.addEventListener('DOMContentLoaded', () => {
  // ---- Dark/Light mode toggle ----
  const themeToggle = document.getElementById('floating-theme-toggle');
  const html = document.documentElement;
  const sun = '\u2600\uFE0F';
  const moon = '\uD83C\uDF19';

  function getPreferredTheme() {
    const saved = localStorage.getItem('trace-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? sun : moon;
    localStorage.setItem('trace-theme', theme);
  }

  setTheme(getPreferredTheme());

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ---- Mobile hamburger nav ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });

  // ---- Cart modal ----
  const modalOverlay = document.getElementById('cart-modal');
  let currentProduct = '';

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      currentProduct = btn.dataset.product || 'Georgia Origin Cap';
      document.getElementById('modal-product-name').textContent = currentProduct;
      modalOverlay.classList.add('open');
    });
  });

  document.getElementById('modal-close').addEventListener('click', () => {
    modalOverlay.classList.remove('open');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('open');
  });

  document.getElementById('cart-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cart-name').value;
    const email = document.getElementById('cart-email').value;
    const location = document.getElementById('cart-location').value;
    const size = document.getElementById('cart-size').value;

    const subject = encodeURIComponent(`Order Inquiry: ${currentProduct}`);
    const body = encodeURIComponent(
      `Product: ${currentProduct}\nName: ${name}\nEmail: ${email}\nLocation: ${location}\nSize: ${size}\n\nThank you for your interest! We'll reach out to you shortly.`
    );
    window.location.href = `mailto:trace@wearwhereyourefrom.com?subject=${subject}&body=${body}`;
    modalOverlay.classList.remove('open');
    e.target.reset();
  });

  // ---- Live counter animation ----
  const countEl = document.getElementById('live-count');
  if (countEl) {
    const target = parseInt(countEl.dataset.target, 10) || 500;
    const duration = 2000;
    const start = performance.now();

    function animateCount(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      countEl.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(animateCount);
      else countEl.textContent = target.toLocaleString() + '+';
    }
    requestAnimationFrame(animateCount);
  }

  // ---- Vote submission ----
  const voteBtn = document.getElementById('vote-submit');
  if (voteBtn) {
    voteBtn.addEventListener('click', () => {
      const select = document.getElementById('vote-select');
      const location = select.value;
      if (!location) return;
      const subject = encodeURIComponent('Vote for Next Location');
      const body = encodeURIComponent(`I'd love to see ${location} as the next TRACE location!`);
      window.location.href = `mailto:trace@wearwhereyourefrom.com?subject=${subject}&body=${body}`;
      select.selectedIndex = 0;
    });
  }

  // ---- Newsletter ----
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input').value;
      if (!email) return;
      const subject = encodeURIComponent('Newsletter Signup');
      const body = encodeURIComponent(`Please add ${email} to the TRACE newsletter.`);
      window.location.href = `mailto:trace@wearwhereyourefrom.com?subject=${subject}&body=${body}`;
      newsletterForm.reset();
    });
  }

  // ---- Contact form ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const country = document.getElementById('contact-country').value;
      const message = document.getElementById('contact-message').value;
      const subject = encodeURIComponent(`Contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCountry: ${country}\n\nMessage:\n${message}`);
      window.location.href = `mailto:trace@wearwhereyourefrom.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }

  // ---- Shop filter ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});
