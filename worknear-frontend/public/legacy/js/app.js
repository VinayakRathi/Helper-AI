// ============================================
// WorkNear App Shell
// ============================================

function initApp() {
  // Apply saved preferences
  const theme = localStorage.getItem('wn-theme') || 'light';
  const textSize = localStorage.getItem('wn-text-size') || 'normal';
  const contrast = localStorage.getItem('wn-contrast') || 'normal';

  document.documentElement.setAttribute('data-theme', theme);
  if (textSize === 'large') document.documentElement.setAttribute('data-text-size', 'large');
  if (contrast === 'high') document.documentElement.setAttribute('data-contrast', 'high');

  AppState.theme = theme;
  AppState.textSize = textSize;
  AppState.contrast = contrast;

  // Build app shell
  const app = document.getElementById('app');
  app.innerHTML = `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <div id="toast-container" class="toast-container" aria-live="polite"></div>
    <div id="route-announcement" class="sr-only" aria-live="polite" aria-atomic="true"></div>
    <main id="page-content" role="main" aria-label="Main content" style="flex:1;width:100%;max-width:430px;margin:0 auto;position:relative"></main>
    ${UI.bottomNav(AppState.currentRole)}
  `;

  // Navigate to welcome page
  Router.navigate('welcome');
}

function updateBottomNav() {
  const nav = document.getElementById('bottom-nav');
  if (nav) {
    const temp = document.createElement('div');
    temp.innerHTML = UI.bottomNav(AppState.currentRole);
    nav.replaceWith(temp.firstElementChild);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Global keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Escape to close modals
  if (e.key === 'Escape') {
    const modal = document.querySelector('.modal-overlay');
    if (modal) modal.remove();
  }
});

// Make functions globally available
if (typeof window !== 'undefined') {
  window.initApp = initApp;
  window.updateBottomNav = updateBottomNav;
}
