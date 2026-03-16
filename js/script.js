/* =========================================================
   Padala Harika Vani — Portfolio JavaScript
   ========================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------------
     Dark Mode Toggle (with localStorage persistence)
  --------------------------------------------------------- */
  const toggleBtn = document.querySelector('.toggle-btn');
  const body = document.body;

  function applyDarkMode(enabled) {
    if (enabled) {
      body.classList.add('dark-mode');
      if (toggleBtn) toggleBtn.textContent = '☀️';
    } else {
      body.classList.remove('dark-mode');
      if (toggleBtn) toggleBtn.textContent = '🌙';
    }
  }

  // Restore saved preference
  const savedMode = localStorage.getItem('darkMode');
  applyDarkMode(savedMode === 'true');

  window.toggleMode = function () {
    const isDark = body.classList.contains('dark-mode');
    applyDarkMode(!isDark);
    localStorage.setItem('darkMode', String(!isDark));
  };

  /* ---------------------------------------------------------
     Mobile Hamburger Menu
  --------------------------------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a nav link is clicked
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside the header
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------------------------------------------------
     Scroll-to-Top Button
  --------------------------------------------------------- */
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     Project Filtering
  --------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.dataset.filter;

        // Toggle active state
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        // Show/hide cards
        projectCards.forEach(function (card) {
          const category = card.dataset.category || '';
          if (filter === 'all' || category === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ---------------------------------------------------------
     Contact Form Validation
  --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.querySelector('.form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.field-error').forEach(function (el) {
        el.remove();
      });
      contactForm.querySelectorAll('.error').forEach(function (el) {
        el.classList.remove('error');
      });

      const nameField = contactForm.querySelector('input[name="name"]');
      const emailField = contactForm.querySelector('input[name="email"]');
      const messageField = contactForm.querySelector('textarea[name="message"]');

      // Validate name
      if (nameField && nameField.value.trim().length < 2) {
        showFieldError(nameField, 'Please enter your name (at least 2 characters).');
        valid = false;
      }

      // Validate email
      if (emailField) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value.trim())) {
          showFieldError(emailField, 'Please enter a valid email address.');
          valid = false;
        }
      }

      // Validate message
      if (messageField && messageField.value.trim().length < 10) {
        showFieldError(messageField, 'Please enter a message (at least 10 characters).');
        valid = false;
      }

      if (valid) {
        // Show success message (real submission can be wired up later)
        if (formSuccess) {
          formSuccess.style.display = 'block';
        }
        contactForm.reset();
        contactForm.style.display = 'none';

        // Allow the user to send another message
        var sendAnotherBtn = document.querySelector('.send-another-btn');
        if (sendAnotherBtn) {
          sendAnotherBtn.addEventListener('click', function () {
            contactForm.style.display = 'flex';
            if (formSuccess) formSuccess.style.display = 'none';
          });
        }
      }
    });
  }

  function showFieldError(field, message) {
    field.classList.add('error');
    const errorEl = document.createElement('p');
    errorEl.className = 'field-error';
    errorEl.textContent = message;
    field.insertAdjacentElement('afterend', errorEl);
  }

})();
