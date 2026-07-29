// ============================================
// WorkNear Router
// ============================================

const Router = {
  routes: {},
  currentPage: null,
  history: [],

  register(name, renderFn) {
    this.routes[name] = renderFn;
  },

  navigate(page, params = {}) {
    if (this.currentPage) {
      this.history.push(this.currentPage);
    }
    this.currentPage = page;
    AppState.set('currentPage', page);

    const container = document.getElementById('page-content');
    if (!container) return;

    // Exit animation
    container.style.opacity = '0';
    container.style.transform = 'translateY(8px)';

    setTimeout(() => {
      if (this.routes[page]) {
        container.innerHTML = this.routes[page](params);
        this.bindPageEvents(page, params);
      } else {
        container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🚧</div><div class="empty-state-title">Coming Soon</div><p class="empty-state-desc">This page is under development</p></div>`;
      }

      // Enter animation
      container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      container.style.opacity = '1';
      container.style.transform = 'translateY(0)';

      // Update navigation
      this.updateNav(page);
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Announce to screen readers
      const title = container.querySelector('h1, h2, .top-bar-title');
      if (title) {
        const announcement = document.getElementById('route-announcement');
        if (announcement) announcement.textContent = `Navigated to ${title.textContent}`;
      }
    }, 150);
  },

  back() {
    if (this.history.length > 0) {
      const prev = this.history.pop();
      this.currentPage = prev;
      AppState.set('currentPage', prev);
      
      const container = document.getElementById('page-content');
      if (!container) return;

      container.style.opacity = '0';
      setTimeout(() => {
        if (this.routes[prev]) {
          container.innerHTML = this.routes[prev]();
          this.bindPageEvents(prev);
        }
        container.style.opacity = '1';
        this.updateNav(prev);
      }, 150);
    }
  },

  updateNav(page) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === page);
    });

    // Show/hide bottom nav based on page
    const bottomNav = document.getElementById('bottom-nav');
    const authPages = ['welcome', 'login', 'register', 'register-worker', 'otp', 'forgot-password', 'role-select'];
    const fullscreenPages = ['tracking', 'payment-success'];
    
    if (bottomNav) {
      const hideNav = authPages.includes(page) || fullscreenPages.includes(page);
      bottomNav.style.display = hideNav ? 'none' : 'flex';
    }

    // Update page container padding
    const pageContent = document.getElementById('page-content');
    if (pageContent) {
      const noNavPadding = authPages.includes(page) || fullscreenPages.includes(page);
      pageContent.style.paddingBottom = noNavPadding ? '0' : 'calc(var(--bottom-nav-height) + var(--space-4))';
    }
  },

  bindPageEvents(page, params) {
    // Delayed binding for animations
    requestAnimationFrame(() => {
      if (window.PageEvents && window.PageEvents[page]) {
        window.PageEvents[page](params);
      }
      // Initialize counter animations
      document.querySelectorAll('[data-count-to]').forEach(el => {
        this.animateCounter(el, parseInt(el.dataset.countTo));
      });
    });
  },

  animateCounter(el, target) {
    const duration = 1000;
    const start = 0;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      
      el.textContent = current.toLocaleString('en-IN');
      
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }
};

if (typeof window !== 'undefined') {
  window.Router = Router;
}
