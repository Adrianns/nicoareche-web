/**
 * NICOARECHE - Main JavaScript
 * Core functionality and utilities
 */

(function() {
  'use strict';

  const english = document.documentElement.lang === 'en';

  // ========================================
  // DARK MODE TOGGLE
  // ========================================
  const DarkMode = {
    STORAGE_KEY: 'nicoareche-theme',

    // Run in the head before the browser paints any content.
    restore() {
      try {
        if (localStorage.getItem(this.STORAGE_KEY) === 'dark') {
          document.documentElement.classList.add('dark-mode');
        }
      } catch {
        // Storage may be blocked. Keep the default light theme.
      }
    },

    init() {
      this.bindToggle();
      this.updateToggleIcon();
    },

    bindToggle() {
      const toggleBtn = document.getElementById('darkModeToggle');
      if (!toggleBtn) return;

      toggleBtn.addEventListener('click', () => this.toggle());
    },

    toggle() {
      const dark = document.documentElement.classList.toggle('dark-mode');
      try {
        localStorage.setItem(this.STORAGE_KEY, dark ? 'dark' : 'light');
      } catch {
        // The toggle still works for this page without storage.
      }
      this.updateToggleIcon();
    },

    updateToggleIcon() {
      const toggleBtn = document.getElementById('darkModeToggle');
      if (!toggleBtn) return;

      const isLight = !document.documentElement.classList.contains('dark-mode');
      const path = toggleBtn.querySelector('svg path');
      if (path) {
        path.dataset.sun ??= path.getAttribute('d');
        path.setAttribute('d', isLight ? 'M21 12.8A9 9 0 0 1 11.2 3 9 9 0 1 0 21 12.8Z' : path.dataset.sun);
      }

      // Update aria-label
      toggleBtn.setAttribute('aria-label',
        english ? (isLight ? 'Enable dark mode' : 'Enable light mode')
          : (isLight ? 'Activar modo oscuro' : 'Activar modo claro')
      );
    }
  };

  // ========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ========================================
  const SmoothScroll = {
    init() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => this.handleClick(e, anchor));
      });
    },

    handleClick(e, anchor) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.querySelector('.nav-header')?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Update URL without triggering scroll
      history.pushState(null, null, targetId);
    }
  };

  // ========================================
  // FORM VALIDATION
  // ========================================
  const FormValidation = {
    init() {
      const forms = document.querySelectorAll('form[data-validate]');
      forms.forEach(form => this.bindForm(form));
    },

    bindForm(form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e, form));

      // Real-time validation
      form.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('input', () => this.clearError(field));
      });
    },

    handleSubmit(e, form) {
      let isValid = true;

      form.querySelectorAll('[required]').forEach(field => {
        if (!this.validateField(field)) {
          isValid = false;
        }
      });

      if (!isValid) {
        e.preventDefault();
        // Focus first invalid field
        const firstError = form.querySelector('.is-invalid');
        if (firstError) firstError.focus();
      }
    },

    validateField(field) {
      const value = field.value.trim();
      let isValid = true;
      let errorMessage = '';

      // Required check
      if (field.required && !value) {
        isValid = false;
        errorMessage = english ? 'This field is required' : 'Este campo es obligatorio';
      }

      // Email check
      if (isValid && field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = english ? 'Enter a valid email address' : 'Ingresa un email válido';
        }
      }

      // Phone check
      if (isValid && field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]{8,}$/;
        if (!phoneRegex.test(value)) {
          isValid = false;
          errorMessage = english ? 'Enter a valid phone number' : 'Ingresa un teléfono válido';
        }
      }

      // Update field state
      if (isValid) {
        this.clearError(field);
      } else {
        this.showError(field, errorMessage);
      }

      return isValid;
    },

    showError(field, message) {
      field.classList.add('is-invalid');

      // Create or update error message
      let errorEl = field.parentElement.querySelector('.form-error');
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'form-error';
        errorEl.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
        field.parentElement.appendChild(errorEl);
      }
      errorEl.textContent = message;
    },

    clearError(field) {
      field.classList.remove('is-invalid');
      const errorEl = field.parentElement.querySelector('.form-error');
      if (errorEl) errorEl.remove();
    }
  };

  // ========================================
  // COOKIE CONSENT BANNER
  // ========================================
  const CookieConsent = {
    STORAGE_KEY: 'nicoareche-cookies-accepted',

    init() {
      if (localStorage.getItem(this.STORAGE_KEY)) return;

      this.showBanner();
    },

    showBanner() {
      const banner = document.createElement('div');
      banner.id = 'cookie-banner';
      banner.innerHTML = `
        <div style="
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: var(--glass-bg-solid);
          border-top: 1px solid var(--glass-border);
          padding: var(--spacing-lg);
          z-index: 9999;
          backdrop-filter: blur(20px);
        ">
          <div class="container" style="
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: var(--spacing-md);
          ">
            <p style="margin: 0; flex: 1; min-width: 200px; font-size: 0.9375rem;">
              ${english ? 'We use cookies to improve your experience.' : 'Utilizamos cookies para mejorar tu experiencia.'}
              <a href="/legal/cookies.html" style="text-decoration: underline;">${english ? 'Learn more' : 'Más información'}</a>
            </p>
            <div style="display: flex; gap: var(--spacing-sm);">
              <button id="cookie-reject" class="btn btn-ghost btn-sm">${english ? 'Reject' : 'Rechazar'}</button>
              <button id="cookie-accept" class="btn btn-primary btn-sm">${english ? 'Accept' : 'Aceptar'}</button>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(banner);

      document.getElementById('cookie-accept').addEventListener('click', () => {
        this.acceptCookies();
      });

      document.getElementById('cookie-reject').addEventListener('click', () => {
        this.rejectCookies();
      });
    },

    acceptCookies() {
      localStorage.setItem(this.STORAGE_KEY, 'accepted');
      this.hideBanner();
    },

    rejectCookies() {
      localStorage.setItem(this.STORAGE_KEY, 'rejected');
      this.hideBanner();
    },

    hideBanner() {
      const banner = document.getElementById('cookie-banner');
      if (banner) banner.remove();
    }
  };

  // ========================================
  // LAZY LOADING FOR IMAGES
  // ========================================
  const LazyLoad = {
    init() {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
              }
              observer.unobserve(img);
            }
          });
        }, { rootMargin: '50px' });

        document.querySelectorAll('img[data-src]').forEach(img => {
          observer.observe(img);
        });
      } else {
        // Fallback for older browsers
        document.querySelectorAll('img[data-src]').forEach(img => {
          img.src = img.dataset.src;
        });
      }
    }
  };

  // ========================================
  // SCROLL ANIMATIONS
  // ========================================
  const ScrollAnimations = {
    init() {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });

        document.querySelectorAll('[data-animate]').forEach(el => {
          observer.observe(el);
        });
      }
    }
  };

  // ========================================
  // UTILITY FUNCTIONS
  // ========================================
  window.NicoAreche = {
    // Format phone number for WhatsApp link
    formatWhatsAppLink(phone, message = '') {
      const cleanPhone = phone.replace(/\D/g, '');
      const encodedMessage = encodeURIComponent(message);
      return `https://wa.me/${cleanPhone}${message ? '?text=' + encodedMessage : ''}`;
    },

    // Copy to clipboard
    async copyToClipboard(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        console.error('Failed to copy:', err);
        return false;
      }
    },

    // Debounce function
    debounce(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    }
  };

  // ========================================
  // INITIALIZATION
  // ========================================
  DarkMode.restore();
  document.addEventListener('DOMContentLoaded', () => {
    DarkMode.init();
    SmoothScroll.init();
    FormValidation.init();
    CookieConsent.init();
    LazyLoad.init();
    ScrollAnimations.init();
  });

})();
