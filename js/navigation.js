/**
 * NICOARECHE - Navigation JavaScript
 * Responsive navigation and mobile menu handling
 */

(function() {
  'use strict';

  const Navigation = {
    elements: {
      header: null,
      mobileToggle: null,
      mobileMenu: null,
      dropdowns: []
    },

    state: {
      isMobileMenuOpen: false,
      lastScrollTop: 0,
      isScrollingDown: false
    },

    init() {
      this.cacheElements();
      if (!this.elements.header) return;

      this.bindEvents();
      this.handleResize();
    },

    cacheElements() {
      this.elements.header = document.querySelector('.nav-header');
      this.elements.mobileToggle = document.getElementById('mobileMenuToggle');
      this.elements.mobileMenu = document.getElementById('mobileMenu');
      this.elements.dropdowns = document.querySelectorAll('.nav-dropdown');
    },

    bindEvents() {
      // Mobile menu toggle
      if (this.elements.mobileToggle) {
        this.elements.mobileToggle.addEventListener('click', () => this.toggleMobileMenu());
      }

      // Close mobile menu on link click
      if (this.elements.mobileMenu) {
        this.elements.mobileMenu.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => this.closeMobileMenu());
        });
      }

      // Close mobile menu on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.state.isMobileMenuOpen) {
          this.closeMobileMenu();
        }
      });

      // Close mobile menu when clicking outside
      document.addEventListener('click', (e) => {
        if (this.state.isMobileMenuOpen &&
            !this.elements.mobileMenu.contains(e.target) &&
            !this.elements.mobileToggle.contains(e.target)) {
          this.closeMobileMenu();
        }
      });

      // Handle window resize
      window.addEventListener('resize', NicoAreche.debounce(() => this.handleResize(), 150));

      // Handle scroll for header visibility (optional feature)
      // window.addEventListener('scroll', () => this.handleScroll());

      // Keyboard navigation for dropdowns
      this.elements.dropdowns.forEach(dropdown => {
        this.setupDropdownKeyboard(dropdown);
      });
    },

    toggleMobileMenu() {
      this.state.isMobileMenuOpen = !this.state.isMobileMenuOpen;
      this.updateMobileMenu();
    },

    openMobileMenu() {
      this.state.isMobileMenuOpen = true;
      this.updateMobileMenu();
    },

    closeMobileMenu() {
      this.state.isMobileMenuOpen = false;
      this.updateMobileMenu();
    },

    updateMobileMenu() {
      if (!this.elements.mobileMenu || !this.elements.mobileToggle) return;

      const isOpen = this.state.isMobileMenuOpen;

      // Update menu visibility
      this.elements.mobileMenu.classList.toggle('is-open', isOpen);

      // Update toggle button
      this.elements.mobileToggle.setAttribute('aria-expanded', isOpen.toString());

      // Update icon
      const icon = this.elements.mobileToggle.querySelector('svg');
      if (icon) {
        icon.innerHTML = isOpen ? this.getCloseIcon() : this.getMenuIcon();
      }

      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';

      // Focus management
      if (isOpen) {
        const firstLink = this.elements.mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else {
        this.elements.mobileToggle.focus();
      }
    },

    handleResize() {
      // Close mobile menu on larger screens
      if (window.innerWidth >= 1024 && this.state.isMobileMenuOpen) {
        this.closeMobileMenu();
      }
    },

    handleScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      // Determine scroll direction
      this.state.isScrollingDown = scrollTop > this.state.lastScrollTop;
      this.state.lastScrollTop = scrollTop;

      // Hide/show header based on scroll direction (optional feature)
      if (scrollTop > 100) {
        this.elements.header.classList.toggle('is-hidden', this.state.isScrollingDown);
      } else {
        this.elements.header.classList.remove('is-hidden');
      }
    },

    setupDropdownKeyboard(dropdown) {
      const trigger = dropdown.querySelector('button, a');
      const menu = dropdown.querySelector('.nav-dropdown-content');
      const items = menu ? menu.querySelectorAll('a') : [];

      if (!trigger || !menu || items.length === 0) return;

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'Enter') {
          e.preventDefault();
          items[0].focus();
        }
      });

      items.forEach((item, index) => {
        item.addEventListener('keydown', (e) => {
          switch (e.key) {
            case 'ArrowDown':
              e.preventDefault();
              if (index < items.length - 1) {
                items[index + 1].focus();
              }
              break;
            case 'ArrowUp':
              e.preventDefault();
              if (index > 0) {
                items[index - 1].focus();
              } else {
                trigger.focus();
              }
              break;
            case 'Escape':
              e.preventDefault();
              trigger.focus();
              break;
          }
        });
      });
    },

    getMenuIcon() {
      return `
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      `;
    },

    getCloseIcon() {
      return `
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      `;
    }
  };

  // ========================================
  // ACTIVE LINK HIGHLIGHTING
  // ========================================
  const ActiveLinks = {
    init() {
      const currentPath = window.location.pathname;
      const navLinks = document.querySelectorAll('.nav-link, .nav-dropdown-content a');

      navLinks.forEach(link => {
        const linkPath = new URL(link.href, window.location.origin).pathname;

        if (linkPath === currentPath) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'page');
        }
      });
    }
  };

  // ========================================
  // INITIALIZATION
  // ========================================
  document.addEventListener('DOMContentLoaded', () => {
    Navigation.init();
    ActiveLinks.init();
  });

})();
