// ============================================
// WorkNear Profile & Settings Pages
// ============================================

const ProfilePages = {
  // ---- Customer Profile ----
  profile() {
    const user = MockUsers.customer;
    return `
    <div class="page-content" style="padding-top:0">
      <div class="profile-header">
        ${UI.avatar(user.initials, '2xl', {})}
        <h2 class="profile-name">${user.name}</h2>
        <p class="profile-email">${user.email}</p>
        <div class="profile-stats">
          <div class="profile-stat">
            <div class="stat-value">${user.tasks_completed}</div>
            <div class="stat-label">Tasks</div>
          </div>
          <div class="profile-stat">
            <div class="stat-value">₹${user.wallet.toLocaleString('en-IN')}</div>
            <div class="stat-label">Wallet</div>
          </div>
          <div class="profile-stat">
            <div class="stat-value">${user.favorites.length}</div>
            <div class="stat-label">Favourites</div>
          </div>
        </div>
      </div>

      <div style="padding:var(--space-4)">
        <!-- Personal Info -->
        <div class="profile-section">
          <div class="profile-section-title">Personal Information</div>
          <div class="card" style="padding:0">
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-primary-lightest)">👤</div>
                <div>
                  <div class="setting-label">Full Name</div>
                  <div class="setting-desc">${user.name}</div>
                </div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-secondary-lightest)">📱</div>
                <div>
                  <div class="setting-label">Phone</div>
                  <div class="setting-desc">${user.phone}</div>
                </div>
              </div>
              <span class="badge badge-success">Verified</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-warning-lightest)">📧</div>
                <div>
                  <div class="setting-label">Email</div>
                  <div class="setting-desc">${user.email}</div>
                </div>
              </div>
              <span class="badge badge-success">Verified</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-error-lightest)">📍</div>
                <div>
                  <div class="setting-label">Address</div>
                  <div class="setting-desc">${user.address}</div>
                </div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
          </div>
        </div>

        <!-- Wallet -->
        <div class="profile-section">
          <div class="profile-section-title">Wallet & Payments</div>
          <div class="wallet-card mb-4">
            <div class="wallet-label">Available Balance</div>
            <div class="wallet-balance">₹${user.wallet.toLocaleString('en-IN')}</div>
            <div class="wallet-actions">
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.15);color:white;flex:1" onclick="UI.toast('Add money coming soon','info')">
                + Add Money
              </button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.15);color:white;flex:1">
                History
              </button>
            </div>
          </div>
          <div class="card" style="padding:0">
            <div style="padding:var(--space-3) var(--space-4)">
              ${MockTransactions.slice(0, 4).map(tx => UI.transactionItem(tx)).join('')}
            </div>
          </div>
        </div>

        <!-- Account -->
        <div class="profile-section">
          <div class="profile-section-title">Account</div>
          <div class="card" style="padding:0">
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)" onclick="Router.navigate('settings')">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-bg-secondary)">⚙️</div>
                <div class="setting-label">Settings</div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)" onclick="Router.navigate('help')">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-primary-lightest)">❓</div>
                <div class="setting-label">Help Center</div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-secondary-lightest)">📜</div>
                <div class="setting-label">Privacy Policy</div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-warning-lightest)">📋</div>
                <div class="setting-label">Terms of Service</div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
            <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-primary-lightest)">👨‍👩‍👧</div>
                <div>
                  <div class="setting-label">Family Account</div>
                  <div class="setting-desc">${user.family.length} members</div>
                </div>
              </div>
              <span class="setting-arrow">${Icons.chevronRight}</span>
            </div>
          </div>
        </div>

        <!-- Role Switcher -->
        <div class="profile-section">
          <div class="profile-section-title">Switch Role</div>
          <div class="grid grid-3 gap-3">
            <div class="card card-interactive card-hover" style="text-align:center;padding:var(--space-4);${AppState.currentRole === 'customer' ? 'border:2px solid var(--color-primary)' : ''}" onclick="AppState.set('currentRole','customer');Router.navigate('dashboard');updateBottomNav()">
              <span style="font-size:24px">👤</span>
              <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-1)">Customer</div>
            </div>
            <div class="card card-interactive card-hover" style="text-align:center;padding:var(--space-4);${AppState.currentRole === 'worker' ? 'border:2px solid var(--color-primary)' : ''}" onclick="AppState.set('currentRole','worker');Router.navigate('worker-dashboard');updateBottomNav()">
              <span style="font-size:24px">💼</span>
              <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-1)">Worker</div>
            </div>
            <div class="card card-interactive card-hover" style="text-align:center;padding:var(--space-4);${AppState.currentRole === 'admin' ? 'border:2px solid var(--color-primary)' : ''}" onclick="AppState.set('currentRole','admin');Router.navigate('admin-dashboard');updateBottomNav()">
              <span style="font-size:24px">🛡️</span>
              <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-1)">Admin</div>
            </div>
          </div>
        </div>

        <!-- Logout -->
        <button class="btn btn-outline btn-lg btn-block mt-4" style="color:var(--color-error);border-color:var(--color-error)" onclick="Router.navigate('welcome')">
          ${Icons.logout} Logout
        </button>
        <p class="text-center mt-4" style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">
          WorkNear v1.0.0 • Made with ❤️ in India
        </p>
      </div>
    </div>`;
  },

  // ---- Settings ----
  settings() {
    const isDark = AppState.theme === 'dark';
    const isLargeText = AppState.textSize === 'large';
    const isHighContrast = AppState.contrast === 'high';

    return `
    <div class="page-content">
      ${UI.topBar('Settings', { back: true })}

      <!-- Appearance -->
      <div class="profile-section">
        <div class="profile-section-title">Appearance</div>
        <div class="card" style="padding:0">
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-bg-secondary)">${isDark ? '🌙' : '☀️'}</div>
              <div>
                <div class="setting-label">Dark Mode</div>
                <div class="setting-desc">Easier on the eyes at night</div>
              </div>
            </div>
            ${UI.toggle(isDark, 'dark-toggle', 'ProfilePages.toggleDarkMode()')}
          </div>
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-primary-lightest)">🔤</div>
              <div>
                <div class="setting-label">Large Text</div>
                <div class="setting-desc">Increase font size for readability</div>
              </div>
            </div>
            ${UI.toggle(isLargeText, 'text-toggle', 'ProfilePages.toggleLargeText()')}
          </div>
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-warning-lightest)">🔆</div>
              <div>
                <div class="setting-label">High Contrast</div>
                <div class="setting-desc">Better visibility for accessibility</div>
              </div>
            </div>
            ${UI.toggle(isHighContrast, 'contrast-toggle', 'ProfilePages.toggleHighContrast()')}
          </div>
        </div>
      </div>

      <!-- Language -->
      <div class="profile-section">
        <div class="profile-section-title">Language</div>
        <div class="card" style="padding:var(--space-4)">
          <div class="flex" style="flex-wrap:wrap;gap:var(--space-2)">
            ${['English', 'हिंदी', 'ಕನ್ನಡ', 'தமிழ்', 'తెలుగు', 'മലയാളം'].map((lang, i) => 
              UI.chip(lang, i === 0)
            ).join('')}
          </div>
        </div>
      </div>

      <!-- Notifications -->
      <div class="profile-section">
        <div class="profile-section-title">Notifications</div>
        <div class="card" style="padding:0">
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-success-lightest)">🔔</div>
              <div class="setting-label">Push Notifications</div>
            </div>
            ${UI.toggle(true, 'push-toggle')}
          </div>
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-primary-lightest)">📧</div>
              <div class="setting-label">Email Notifications</div>
            </div>
            ${UI.toggle(true, 'email-toggle')}
          </div>
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-secondary-lightest)">📱</div>
              <div class="setting-label">SMS Notifications</div>
            </div>
            ${UI.toggle(false, 'sms-toggle')}
          </div>
        </div>
      </div>

      <!-- Privacy -->
      <div class="profile-section">
        <div class="profile-section-title">Privacy & Security</div>
        <div class="card" style="padding:0">
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-error-lightest)">🔒</div>
              <div class="setting-label">Change Password</div>
            </div>
            <span class="setting-arrow">${Icons.chevronRight}</span>
          </div>
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-warning-lightest)">📍</div>
              <div>
                <div class="setting-label">Location Sharing</div>
                <div class="setting-desc">Share location during active tasks</div>
              </div>
            </div>
            ${UI.toggle(true)}
          </div>
          <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-primary-lightest)">🗑️</div>
              <div class="setting-label" style="color:var(--color-error)">Delete Account</div>
            </div>
            <span class="setting-arrow">${Icons.chevronRight}</span>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ---- Help Center ----
  help() {
    const faqs = [
      { q: 'How does WorkNear verify helpers?', a: 'All helpers undergo rigorous verification including police background checks, Aadhaar verification, and in-person interviews. Only verified helpers appear on the platform.' },
      { q: 'How do I post a task?', a: 'Tap "Post a Task" from the dashboard, describe your need, set urgency and location. Our AI will analyze the task and suggest pricing. You can then choose from matched workers.' },
      { q: 'Is my payment secure?', a: 'Yes! All payments are processed through RBI-regulated payment gateways with 256-bit SSL encryption. We support UPI, cards, net banking, and wallet payments.' },
      { q: 'What if I\'m not satisfied?', a: 'You can raise a dispute within 24 hours of task completion. Our support team will review and process refunds within 3-5 business days if applicable.' },
      { q: 'How do emergency SOS alerts work?', a: 'Pressing SOS immediately alerts nearby verified helpers and our emergency response team. Your location is shared in real-time with responders.' },
      { q: 'Can I use WorkNear for my elderly parents?', a: 'Yes! WorkNear supports Family Accounts. You can add family members and manage tasks on their behalf with real-time tracking.' }
    ];

    return `
    <div class="page-content">
      ${UI.topBar('Help Center', { back: true })}
      
      <div class="mb-6">
        ${UI.searchBar('Search for help...')}
      </div>

      <div class="grid grid-3 gap-3 mb-6">
        <div class="card card-hover card-interactive" style="text-align:center;padding:var(--space-4)" onclick="UI.toast('Opening chat support...','info')">
          <span style="font-size:24px">💬</span>
          <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-2)">Chat</div>
        </div>
        <div class="card card-hover card-interactive" style="text-align:center;padding:var(--space-4)" onclick="UI.toast('Calling support...','info')">
          <span style="font-size:24px">📞</span>
          <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-2)">Call Us</div>
        </div>
        <div class="card card-hover card-interactive" style="text-align:center;padding:var(--space-4)" onclick="UI.toast('Opening email...','info')">
          <span style="font-size:24px">📧</span>
          <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-2)">Email</div>
        </div>
      </div>

      ${UI.sectionHeader('Frequently Asked Questions')}
      <div class="card" style="padding:0 var(--space-4)">
        ${faqs.map((faq, i) => `
          <div class="faq-item" id="faq-${i}">
            <div class="faq-question" onclick="ProfilePages.toggleFaq(${i})">
              <span style="flex:1">${faq.q}</span>
              <span class="faq-arrow">${Icons.chevronDown}</span>
            </div>
            <div class="faq-answer">${faq.a}</div>
          </div>
        `).join('')}
      </div>
    </div>`;
  },

  toggleFaq(index) {
    const item = document.getElementById(`faq-${index}`);
    if (item) item.classList.toggle('open');
  },

  toggleDarkMode() {
    const toggle = document.getElementById('dark-toggle');
    const isDark = toggle.classList.toggle('active');
    toggle.setAttribute('aria-checked', isDark);
    AppState.theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', AppState.theme);
    localStorage.setItem('wn-theme', AppState.theme);
    UI.toast(isDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', 'info');
  },

  toggleLargeText() {
    const toggle = document.getElementById('text-toggle');
    const isLarge = toggle.classList.toggle('active');
    toggle.setAttribute('aria-checked', isLarge);
    AppState.textSize = isLarge ? 'large' : 'normal';
    document.documentElement.setAttribute('data-text-size', AppState.textSize);
    localStorage.setItem('wn-text-size', AppState.textSize);
    UI.toast(isLarge ? '🔤 Large text enabled' : '🔤 Normal text restored', 'info');
  },

  toggleHighContrast() {
    const toggle = document.getElementById('contrast-toggle');
    const isHigh = toggle.classList.toggle('active');
    toggle.setAttribute('aria-checked', isHigh);
    AppState.contrast = isHigh ? 'high' : 'normal';
    document.documentElement.setAttribute('data-contrast', isHigh ? 'high' : '');
    localStorage.setItem('wn-contrast', AppState.contrast);
    UI.toast(isHigh ? '🔆 High contrast enabled' : '🔆 Normal contrast restored', 'info');
  }
};

Router.register('profile', () => ProfilePages.profile());
Router.register('settings', () => ProfilePages.settings());
Router.register('help', () => ProfilePages.help());

if (typeof window !== 'undefined') {
  window.ProfilePages = ProfilePages;
}
