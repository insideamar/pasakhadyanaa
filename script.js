/**
 * PASA KHADYANNA SUPPLIERS PVT. LTD.
 * script.js — Complete Interactive JavaScript
 */

'use strict';

/* ============================================================
   1. DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollReveal();
  initCounterAnimation();
  initProductFilter();
  initInquiryForm();
  initContactForm();
  initBackToTop();
  initActiveLinkHighlight();
  updateCurrentYear();
});

/* ============================================================
   2. HEADER — Scroll behavior
   ============================================================ */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ============================================================
   3. MOBILE NAVIGATION
   ============================================================ */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close on nav link click
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

/* ============================================================
   4. SCROLL REVEAL ANIMATIONS
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  // Fallback: if IntersectionObserver not supported, show all
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ============================================================
   5. COUNTER ANIMATION
   ============================================================ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.counter-number');
  if (!counters.length) return;

  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const animateCounter = (el, target, duration = 2000) => {
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutQuart(progress);
      const current  = Math.round(eased * target);

      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => {
      animateCounter(el, parseInt(el.dataset.target, 10));
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target, 10);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   6. PRODUCT FILTER
   ============================================================ */
function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  if (!filterBtns.length || !productCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter cards with smooth animation
      productCards.forEach(card => {
        const category = card.dataset.category;

        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.animation = 'cardAppear 0.4s cubic-bezier(0.4,0,0.2,1) forwards';
            });
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Inject keyframe for card appearance
  if (!document.getElementById('filterKeyframes')) {
    const style = document.createElement('style');
    style.id = 'filterKeyframes';
    style.textContent = `
      @keyframes cardAppear {
        from { opacity: 0; transform: scale(0.92) translateY(16px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ============================================================
   7. INQUIRY / ORDER FORM
   ============================================================ */
function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateInquiryForm(form)) return;

    const submitBtn = form.querySelector('#submitBtn');
    const originalText = submitBtn.innerHTML;

    // Show loading state
    submitBtn.innerHTML = `<span style="display:inline-block;animation:spin 0.8s linear infinite">⏳</span> Sending...`;
    submitBtn.disabled = true;

    // Inject spin keyframe
    injectKeyframe('spinKeyframe', `@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`);

    // Simulate form submission (replace with real backend in production)
    setTimeout(() => {
      const phoneVal = form.querySelector('#phone').value;

      // Show success message
      form.querySelector('#formSuccess').removeAttribute('hidden');
      form.querySelector('#successPhone').textContent = phoneVal;
      form.style.display = 'none';

      // Scroll to success message
      form.closest('.inquiry-wrapper').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1800);
  });

  // Real-time validation feedback
  form.querySelectorAll('input[required], select[required]').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.value.trim()) clearError(field);
    });
  });
}

function validateInquiryForm(form) {
  let isValid = true;

  // Name
  const name = form.querySelector('#fullName');
  if (!name.value.trim()) {
    showError(name, 'fullNameError', 'Please enter your full name.');
    isValid = false;
  } else {
    clearError(name, 'fullNameError');
  }

  // Phone
  const phone = form.querySelector('#phone');
  const phoneVal = phone.value.trim().replace(/\s/g, '');
  if (!phoneVal) {
    showError(phone, 'phoneError', 'Please enter your phone number.');
    isValid = false;
  } else if (!/^[0-9]{10}$/.test(phoneVal)) {
    showError(phone, 'phoneError', 'Please enter a valid 10-digit phone number.');
    isValid = false;
  } else {
    clearError(phone, 'phoneError');
  }

  // Address
  const address = form.querySelector('#address');
  if (!address.value.trim()) {
    showError(address, 'addressError', 'Please enter your address.');
    isValid = false;
  } else {
    clearError(address, 'addressError');
  }

  // Customer Type
  const custType = form.querySelector('#customerType');
  if (!custType.value) {
    showError(custType, 'customerTypeError', 'Please select your customer type.');
    isValid = false;
  } else {
    clearError(custType, 'customerTypeError');
  }

  // Products
  const products = form.querySelectorAll('input[name="products"]:checked');
  if (products.length === 0) {
    const errEl = form.querySelector('#productsError');
    if (errEl) errEl.textContent = 'Please select at least one product.';
    isValid = false;
  } else {
    const errEl = form.querySelector('#productsError');
    if (errEl) errEl.textContent = '';
  }

  if (!isValid) {
    // Focus first invalid field
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
  }

  return isValid;
}

function validateField(field) {
  if (!field.value.trim() && field.required) {
    field.setAttribute('aria-invalid', 'true');
    const errId = field.id + 'Error';
    const errEl = document.getElementById(errId);
    if (errEl && !errEl.textContent) errEl.textContent = 'This field is required.';
  }
}

function showError(field, errorId, message) {
  field.setAttribute('aria-invalid', 'true');
  field.style.borderColor = '#E53935';
  const errEl = document.getElementById(errorId);
  if (errEl) errEl.textContent = message;
}

function clearError(field, errorId) {
  field.removeAttribute('aria-invalid');
  field.style.borderColor = '';
  if (errorId) {
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = '';
  }
}

/* ============================================================
   8. CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = form.querySelector('#contactName').value.trim();
    const phoneVal = form.querySelector('#contactPhone').value.trim();

    if (!nameVal || !phoneVal) {
      if (!nameVal) form.querySelector('#contactName').focus();
      else form.querySelector('#contactPhone').focus();
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.innerHTML = `⏳ Sending...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = `✅ Message Sent! We'll call you soon.`;
      submitBtn.style.background = '#2D7D3A';
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg> Send Message`;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 4000);
    }, 1500);
  });
}

/* ============================================================
   9. BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   10. ACTIVE NAV LINK HIGHLIGHT (Intersection Observer)
   ============================================================ */
function initActiveLinkHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.25,
    rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72}px 0px -30% 0px`
  });

  sections.forEach(section => observer.observe(section));
}

/* ============================================================
   11. UTILITY: Update Year in Footer
   ============================================================ */
function updateCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ============================================================
   12. UTILITY: Inject CSS Keyframe once
   ============================================================ */
function injectKeyframe(id, css) {
  if (!document.getElementById(id)) {
    const style = document.createElement('style');
    style.id = id;
    style.textContent = css;
    document.head.appendChild(style);
  }
}

/* ============================================================
   13. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const headerH = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-h')
    ) || 72;

    const targetY = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
});

/* ============================================================
   14. PRODUCT CARD — touch/tap support for mobile flip
   ============================================================ */
(function initMobileCardFlip() {
  const isTouchDevice = window.matchMedia('(hover: none)').matches;
  if (!isTouchDevice) return;

  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't flip if clicking the Inquire button
      if (e.target.closest('.btn')) return;

      const inner = card.querySelector('.product-card-inner');
      if (!inner) return;

      // Toggle flip
      const isFlipped = inner.style.transform === 'rotateY(180deg)';
      inner.style.transform = isFlipped ? '' : 'rotateY(180deg)';
    });
  });
})();
