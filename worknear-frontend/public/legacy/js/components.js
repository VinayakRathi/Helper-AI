// ============================================
// WorkNear Reusable UI Components
// ============================================

const Icons = {
  home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
  search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  mic: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,
  back: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  bell: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  user: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  briefcase: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>`,
  chat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg>`,
  settings: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starEmpty: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  chevronRight: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  chevronDown: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  mapPin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  phone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  send: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>`,
  plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  camera: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  upload: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
  wallet: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
  shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  eye: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`,
  mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  logout: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  moon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  filter: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  navigation: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
  barChart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  image: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
  calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
};

// ---- Component Builders ----
const UI = {
  topBar(title, options = {}) {
    const { back = false, actions = '', transparent = false } = options;
    return `
      <div class="top-bar ${transparent ? 'top-bar-transparent' : ''}" role="banner">
        ${back ? `<button class="btn btn-icon-sm btn-ghost" onclick="Router.back()" aria-label="Go back">${Icons.back}</button>` : '<div style="width:36px"></div>'}
        <h2 class="top-bar-title">${title}</h2>
        <div class="flex items-center gap-2">${actions}</div>
      </div>`;
  },

  searchBar(placeholder = 'Search services, tasks...') {
    return `
      <div class="search-bar" role="search">
        <span class="search-icon">${Icons.search}</span>
        <input type="text" placeholder="${placeholder}" aria-label="${placeholder}" />
        <button class="voice-btn" aria-label="Voice search" onclick="UI.startVoiceSearch()">
          ${Icons.mic}
        </button>
      </div>`;
  },

  avatar(initials, size = '', options = {}) {
    const { verified = false, online = false } = options;
    const classes = ['avatar', size ? `avatar-${size}` : '', verified ? 'avatar-verified' : '', online ? 'avatar-online' : ''].filter(Boolean).join(' ');
    return `<div class="${classes}" role="img" aria-label="${initials}">${initials}</div>`;
  },

  starRating(rating, total = 5) {
    let stars = '';
    for (let i = 1; i <= total; i++) {
      stars += `<span class="star ${i <= Math.round(rating) ? 'filled' : ''}">${i <= Math.round(rating) ? Icons.star : Icons.starEmpty}</span>`;
    }
    return `<div class="star-rating" aria-label="Rating: ${rating} out of ${total}">${stars}<span class="rating-value">${rating}</span></div>`;
  },

  badge(text, type = 'primary') {
    return `<span class="badge badge-${type}">${text}</span>`;
  },

  badgeDot(text, type = 'primary') {
    return `<span class="badge badge-${type} badge-dot">${text}</span>`;
  },

  chip(text, active = false, onclick = '') {
    return `<button class="chip ${active ? 'active' : ''}" ${onclick ? `onclick="${onclick}"` : ''}>${text}</button>`;
  },

  toggle(active = false, id = '', onclick = '') {
    return `<button class="toggle ${active ? 'active' : ''}" id="${id}" role="switch" aria-checked="${active}" ${onclick ? `onclick="${onclick}"` : ''}>
      <div class="toggle-thumb"></div>
    </button>`;
  },

  progressBar(percent, color) {
    return `<div class="progress-bar" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-fill" style="width: ${percent}%;${color ? ` background: ${color}` : ''}"></div>
    </div>`;
  },

  sectionHeader(title, action = '', actionClick = '') {
    return `<div class="section-header">
      <h3 class="section-title">${title}</h3>
      ${action ? `<button class="section-action" ${actionClick ? `onclick="${actionClick}"` : ''}>${action}</button>` : ''}
    </div>`;
  },

  dividerText(text) {
    return `<div class="divider-text">${text}</div>`;
  },

  skeleton(type = 'text', count = 1) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `<div class="skeleton skeleton-${type}" aria-hidden="true"></div>`;
    }
    return html;
  },

  toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type]}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()" aria-label="Close">✕</button>`;
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  },

  modal(content, options = {}) {
    const { center = false, onClose } = options;
    const overlay = document.createElement('div');
    overlay.className = `modal-overlay ${center ? 'center' : ''}`;
    overlay.innerHTML = `<div class="modal-content">
      ${!center ? '<div class="modal-handle"></div>' : ''}
      ${content}
    </div>`;
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.remove();
        if (onClose) onClose();
      }
    });
    
    document.body.appendChild(overlay);
    return overlay;
  },

  serviceCard(service) {
    return `<div class="service-card card-interactive" onclick="Router.navigate('post-task', {service: '${service.id}'})" role="button" tabindex="0" aria-label="${service.name}">
      <div class="service-icon" style="background: ${service.bgColor}">${service.icon}</div>
      <span class="service-name">${service.name}</span>
    </div>`;
  },

  workerCard(worker, showAccept = true) {
    return `<div class="worker-card card-hover" role="article" aria-label="Worker ${worker.name}">
      <div>
        ${this.avatar(worker.initials, 'lg', { verified: worker.verified, online: worker.online })}
      </div>
      <div class="worker-info">
        <div class="worker-name">
          ${worker.name}
          ${worker.verified ? `<span class="badge badge-verified" style="font-size:10px">${Icons.shield} Verified</span>` : ''}
        </div>
        <div>${this.starRating(worker.rating)}</div>
        <div class="worker-meta">
          <span>📍 ${worker.distance}</span>
          <span>⏱️ ${worker.eta}</span>
          <span>✅ ${worker.completedTasks} tasks</span>
        </div>
        <div class="worker-tags">
          ${worker.languages.map(l => this.chip(l)).join('')}
        </div>
        ${showAccept ? `<div class="flex gap-3 mt-3">
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="Router.navigate('tracking')">Accept • ₹${worker.price}</button>
          <button class="btn btn-ghost btn-sm" onclick="Router.navigate('chat-worker')">${Icons.chat}</button>
        </div>` : ''}
      </div>
    </div>`;
  },

  statCard(icon, iconBg, value, label, change = null) {
    return `<div class="stat-card">
      <div class="stat-icon" style="background: ${iconBg}">${icon}</div>
      <div class="stat-value" data-count-to="${typeof value === 'number' ? value : ''}">${value}</div>
      <div class="stat-label">${label}</div>
      ${change !== null ? `<div class="stat-change ${change >= 0 ? 'positive' : 'negative'}">${change >= 0 ? '↑' : '↓'} ${Math.abs(change)}%</div>` : ''}
    </div>`;
  },

  notificationItem(notif) {
    return `<div class="notification-item ${notif.read ? '' : 'unread'}" role="article" tabindex="0">
      <div class="notification-icon" style="background: ${notif.iconBg}">${notif.icon}</div>
      <div class="notification-body">
        <div class="notification-title">${notif.title}</div>
        <div class="notification-text">${notif.text}</div>
      </div>
      <div class="notification-time">${notif.time}</div>
    </div>`;
  },

  transactionItem(tx) {
    return `<div class="transaction-item">
      <div class="transaction-icon" style="background: ${tx.iconBg}">${tx.icon}</div>
      <div class="transaction-info">
        <div class="transaction-name">${tx.name}</div>
        <div class="transaction-date">${tx.date}</div>
      </div>
      <div class="transaction-amount ${tx.type}">${tx.type === 'credit' ? '+' : '-'}₹${tx.amount}</div>
    </div>`;
  },

  fileUpload(id, label = 'Upload File', hint = 'JPG, PNG, PDF up to 5MB') {
    return `<div class="file-upload" id="${id}" role="button" tabindex="0" aria-label="${label}" onclick="document.getElementById('${id}-input').click()">
      <input type="file" id="${id}-input" style="display:none" onchange="UI.handleFileUpload('${id}', this)" />
      <div class="file-upload-icon">${Icons.upload}</div>
      <div class="file-upload-text">${label}</div>
      <div class="file-upload-hint">${hint}</div>
    </div>`;
  },

  handleFileUpload(id, input) {
    const file = input.files[0];
    if (!file) return;
    const el = document.getElementById(id);
    el.innerHTML = `<div class="file-preview">
      <div class="file-preview-icon">📄</div>
      <div style="flex:1">
        <div style="font-weight:600;font-size:14px">${file.name}</div>
        <div style="font-size:12px;color:var(--color-text-tertiary)">${(file.size / 1024).toFixed(1)} KB</div>
        <div class="mt-2">${this.progressBar(100)}</div>
      </div>
      <span class="badge badge-success">✓ Uploaded</span>
    </div>`;
    el.classList.remove('file-upload');
    el.style.padding = '0';
    el.style.border = 'none';
    el.onclick = null;
  },

  mapPlaceholder(height = 200) {
    return `<div class="map-container" style="height:${height}px" role="img" aria-label="Map view">
      <div class="map-overlay">
        <div style="opacity:0.15;font-size:80px">${Icons.mapPin}</div>
        <span class="map-pin">📍</span>
        <span style="font-size:var(--font-size-sm);color:var(--color-text-tertiary)">Map View</span>
      </div>
      <div style="position:absolute;inset:0;opacity:0.06">
        <svg width="100%" height="100%"><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/></svg>
      </div>
    </div>`;
  },

  chartBars(values, colors) {
    const max = Math.max(...values);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return `<div class="chart-container">
      <div class="chart-placeholder">
        <div class="chart-bar-group">
          ${values.map((v, i) => `<div style="display:flex;flex-direction:column;align-items:center;flex:1;height:100%;justify-content:flex-end">
            <div class="chart-bar" style="height:${(v/max)*100}%;background:${colors ? colors[i] : `linear-gradient(180deg, var(--color-primary), var(--color-secondary))`};opacity:${0.6 + (v/max)*0.4}"></div>
            <span style="font-size:10px;color:var(--color-text-tertiary);margin-top:8px">${days[i]}</span>
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  },

  startVoiceSearch() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      UI.toast('🎤 Listening... Speak now', 'info');
      setTimeout(() => {
        UI.toast('Voice search is a demo feature', 'info');
      }, 2000);
    } else {
      UI.toast('Voice search not supported in this browser', 'warning');
    }
  },

  bottomNav(role = 'customer') {
    const navItems = {
      customer: [
        { page: 'dashboard', icon: Icons.home, label: 'Home', badge: false },
        { page: 'post-task', icon: Icons.briefcase, label: 'Post Task', badge: false },
        { page: 'chat-ai', icon: Icons.chat, label: 'Chat', badge: true },
        { page: 'notifications', icon: Icons.bell, label: 'Alerts', badge: true },
        { page: 'profile', icon: Icons.user, label: 'Profile', badge: false }
      ],
      worker: [
        { page: 'worker-dashboard', icon: Icons.home, label: 'Home', badge: false },
        { page: 'worker-jobs', icon: Icons.briefcase, label: 'Jobs', badge: true },
        { page: 'worker-earnings', icon: Icons.wallet, label: 'Earnings', badge: false },
        { page: 'chat-ai', icon: Icons.chat, label: 'Chat', badge: false },
        { page: 'worker-profile', icon: Icons.user, label: 'Profile', badge: false }
      ],
      admin: [
        { page: 'admin-dashboard', icon: Icons.barChart, label: 'Dashboard', badge: false },
        { page: 'admin-workers', icon: Icons.users, label: 'Workers', badge: true },
        { page: 'admin-reports', icon: Icons.briefcase, label: 'Reports', badge: false },
        { page: 'notifications', icon: Icons.bell, label: 'Alerts', badge: true },
        { page: 'admin-settings', icon: Icons.settings, label: 'Settings', badge: false }
      ]
    };

    const items = navItems[role] || navItems.customer;
    return `<nav class="bottom-nav" id="bottom-nav" role="navigation" aria-label="Main navigation">
      ${items.map(item => `
        <a class="nav-item" data-page="${item.page}" href="#" onclick="event.preventDefault();Router.navigate('${item.page}')" role="tab" aria-label="${item.label}">
          <div class="nav-indicator"></div>
          <span class="nav-icon">${item.icon}</span>
          <span>${item.label}</span>
          ${item.badge ? '<span class="nav-badge"></span>' : ''}
        </a>
      `).join('')}
    </nav>`;
  }
};

if (typeof window !== 'undefined') {
  window.Icons = Icons;
  window.UI = UI;
}
