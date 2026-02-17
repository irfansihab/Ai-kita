/* ===========================
   AI-KITA.ID — SCRIPT.JS
   =========================== */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) closeMobile();
});

// ===== SMOOTH SCROLL for nav links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
      let delay = 0;
      siblings.forEach((sib, idx) => {
        if (sib === entry.target) delay = idx * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => {
  revealObserver.observe(el);
});

// ===== PORTFOLIO FILTER =====
const tabs = document.querySelectorAll('.ptab');
const cards = document.querySelectorAll('.pcard');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const cat = tab.dataset.tab;
    cards.forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'fade-in-card 0.4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  // Open this if it was closed
  if (!isOpen) item.classList.add('open');
}

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  const form = e.target;

  // Validate
  const required = form.querySelectorAll('[required]');
  let valid = true;
  required.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#FF6B6B';
      valid = false;
      field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
    }
  });
  if (!valid) return;

  // Loading state
  btn.disabled = true;
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-opacity=".3"/><path d="M21 12a9 9 0 00-9-9"/></svg> Mengirim...`;

  // Simulate submission (replace with real API call)
  setTimeout(() => {
    btn.style.display = 'none';
    success.classList.add('show');
    form.reset();

    // In production, replace the setTimeout above with:
    // fetch('/api/contact', { method: 'POST', body: new FormData(form) })
    //   .then(res => res.json())
    //   .then(data => { ... })
    //   .catch(err => { ... });
  }, 1500);
}

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix = '', duration = 2000) {
  let start = null;
  const startVal = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Observe trust items for counter animation
const trustObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const strongs = entry.target.querySelectorAll('.trust-item strong');
      const data = [
        { val: 30, suffix: '+' },
        { val: 70, suffix: '%' },
        { val: 100, suffix: '%' },
      ];
      strongs.forEach((el, i) => {
        if (data[i]) animateCounter(el, data[i].val, data[i].suffix);
      });
      trustObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const trustEl = document.querySelector('.hero-trust');
if (trustEl) trustObserver.observe(trustEl);

// ===== SPARKLINE ANIMATION =====
// Animate flow-dot continuously
const flowDot = document.querySelector('.flow-dot');
if (flowDot) {
  // Already handled by CSS animation
}

// ===== INJECT KEYFRAMES =====
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes fade-in-card {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// ===== ACTIVE NAV LINK on scroll =====
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--green)';
        }
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => sectionObserver.observe(s));

// ===== PARTICLES (simple dots background for hero) =====
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = Math.random() * 6 + 6;
    const opacity = Math.random() * 0.3 + 0.05;

    Object.assign(dot.style, {
      position: 'absolute',
      width: size + 'px',
      height: size + 'px',
      borderRadius: '50%',
      background: 'rgba(0, 200, 150, ' + opacity + ')',
      left: x + '%',
      top: y + '%',
      animation: `float-particle ${duration}s ${delay}s ease-in-out infinite alternate`,
      pointerEvents: 'none',
    });
    container.appendChild(dot);
  }

  const ks = document.createElement('style');
  ks.textContent = `
    @keyframes float-particle {
      from { transform: translate(0, 0); opacity: 1; }
      to { transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.round(Math.random()*20+5)}px, -${Math.round(Math.random()*20+5)}px); opacity: 0.3; }
    }
  `;
  document.head.appendChild(ks);
})();
