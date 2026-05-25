/* =============================================
   MAIN — Scroll Animations, Nav, Form
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =============================================
     HEADER SCROLL EFFECT
     ============================================= */
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    header.classList.toggle('scrolled', currentScroll > 50);
    lastScroll = currentScroll;
  }, { passive: true });

  /* =============================================
     MOBILE NAV TOGGLE
     ============================================= */
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navList.classList.toggle('open');
      document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Close nav on link click
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navList.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* =============================================
     ACTIVE NAV LINK ON SCROLL
     ============================================= */
  const sections = document.querySelectorAll('.section[id]');

  function updateActiveLink() {
    let current = 'hero';
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav__link').forEach(link => {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  /* =============================================
     SCROLL REVEAL ANIMATIONS (Intersection Observer)
     ============================================= */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // If this is a skill bar, animate it
        const skillFill = entry.target.querySelector('.skills__fill');
        if (skillFill && !skillFill.classList.contains('animated')) {
          const width = skillFill.getAttribute('data-width');
          if (width) {
            setTimeout(() => {
              skillFill.style.width = `${width}%`;
              skillFill.classList.add('animated');
            }, 300);
          }
        }
        // Don't unobserve — let animations replay on re-entry since we use reveal class
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* =============================================
     SKILL BARS — Reset when out of view so they
     animate again on re-entry
     ============================================= */
  // We use a two-pass approach: the reveal observer above handles initial animation
  // Skills are children of .skills__category which has .reveal

  /* =============================================
     BACK TO TOP BUTTON
     ============================================= */
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  /* =============================================
     CONTACT FORM
     ============================================= */
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      console.log('Form submitted:', data);

      // Show success feedback
      const originalBtn = contactForm.querySelector('.form__btn');
      const originalText = originalBtn.textContent;
      originalBtn.textContent = '✓ Message Sent!';
      originalBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      originalBtn.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.3)';

      contactForm.reset();

      setTimeout(() => {
        originalBtn.textContent = originalText;
        originalBtn.style.background = '';
        originalBtn.style.boxShadow = '';
      }, 3000);
    });
  }

  /* =============================================
     SMOOTH ANCHOR SCROLL NAVIGATION (fallback)
     ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
