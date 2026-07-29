// ============================================
// WorkNear Worker Pages
// ============================================

const WorkerPages = {
  // ---- Worker Dashboard ----
  workerDashboard() {
    const worker = MockUsers.worker;
    return `
    <div class="page-content">
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <div>
          <p style="font-size:var(--font-size-sm);color:var(--color-text-tertiary)">Welcome back 👋</p>
          <h1 style="font-size:var(--font-size-2xl);font-weight:800">${worker.name}</h1>
        </div>
        <div class="flex items-center gap-3">
          <button class="btn btn-icon-sm btn-ghost" onclick="Router.navigate('notifications')" aria-label="Notifications">${Icons.bell}</button>
          ${UI.avatar(worker.initials, '', { verified: true, online: worker.availability })}
        </div>
      </div>

      <!-- Availability Toggle -->
      <div class="availability-toggle mb-4">
        <div>
          <div class="availability-label">Availability</div>
          <div class="availability-status" id="avail-status">${worker.availability ? '🟢 You are online' : '🔴 You are offline'}</div>
        </div>
        ${UI.toggle(worker.availability, 'avail-toggle', 'WorkerPages.toggleAvailability()')}
      </div>

      <!-- Earnings Card -->
      <div class="earnings-card mb-4">
        <div class="earnings-label">Today's Earnings</div>
        <div class="earnings-amount">₹<span data-count-to="${worker.earnings.today}">${worker.earnings.today}</span></div>
        <div class="flex gap-4 mt-3" style="position:relative;z-index:1">
          <div>
            <div style="font-size:var(--font-size-xs);color:rgba(255,255,255,0.6)">This Week</div>
            <div style="font-weight:700">₹${worker.earnings.week.toLocaleString('en-IN')}</div>
          </div>
          <div>
            <div style="font-size:var(--font-size-xs);color:rgba(255,255,255,0.6)">This Month</div>
            <div style="font-weight:700">₹${worker.earnings.month.toLocaleString('en-IN')}</div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="worker-stats mb-6">
        ${UI.statCard('📋', '#DBEAFE', worker.completedTasks, 'Completed', 8)}
        ${UI.statCard('⭐', '#FEF3C7', worker.rating, 'Rating', 2)}
        ${UI.statCard('💰', '#DCFCE7', '₹' + worker.wallet.toLocaleString('en-IN'), 'Wallet', null)}
        ${UI.statCard('🎯', '#EDE9FE', worker.performanceScore + '%', 'Performance', 5)}
      </div>

      <!-- Performance -->
      <div class="card mb-4" style="padding:var(--space-5)">
        <div class="flex justify-between items-center mb-3">
          <span class="font-semibold">Performance Score</span>
          <span class="badge badge-success">${worker.performanceScore}%</span>
        </div>
        ${UI.progressBar(worker.performanceScore)}
      </div>

      <!-- Pending Jobs -->
      ${UI.sectionHeader('Pending Jobs', `${MockJobs.filter(j => j.status === 'pending').length} new`)}
      <div class="flex flex-col gap-3 stagger-children mb-6">
        ${MockJobs.filter(j => j.status === 'pending').map(job => `
          <div class="job-card" style="border-left-color:${job.urgency === 'urgent' ? 'var(--color-error)' : 'var(--color-primary)'}">
            <div class="flex justify-between items-center">
              <div class="job-title">${job.title}</div>
              ${job.urgency === 'urgent' ? '<span class="badge badge-error">Urgent</span>' : '<span class="badge badge-primary">Normal</span>'}
            </div>
            <div class="job-meta">
              <span>👤 ${job.customer}</span>
              <span>📍 ${job.distance}</span>
              <span>🕐 ${job.time}</span>
            </div>
            <p style="font-size:var(--font-size-sm);margin-bottom:var(--space-2)">${job.description}</p>
            <div class="flex justify-between items-center">
              <div class="job-price">₹${job.price}</div>
              <div class="job-actions">
                <button class="btn btn-ghost btn-sm" onclick="UI.toast('Job declined','info')">Decline</button>
                <button class="btn btn-primary btn-sm" onclick="Router.navigate('tracking')">Accept</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Weekly Chart -->
      ${UI.sectionHeader('This Week')}
      ${UI.chartBars(AdminStats.weeklyTasks)}

      <!-- Quick Actions -->
      <div class="grid grid-3 gap-3 mt-6">
        <div class="card card-hover card-interactive" onclick="Router.navigate('worker-earnings')" style="text-align:center;padding:var(--space-4)">
          <span style="font-size:24px">💰</span>
          <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-2)">Withdraw</div>
        </div>
        <div class="card card-hover card-interactive" onclick="Router.navigate('worker-jobs')" style="text-align:center;padding:var(--space-4)">
          <span style="font-size:24px">📋</span>
          <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-2)">All Jobs</div>
        </div>
        <div class="card card-hover card-interactive" onclick="Router.navigate('worker-profile')" style="text-align:center;padding:var(--space-4)">
          <span style="font-size:24px">⚙️</span>
          <div style="font-size:var(--font-size-xs);font-weight:600;margin-top:var(--space-2)">Settings</div>
        </div>
      </div>
    </div>`;
  },

  toggleAvailability() {
    const toggle = document.getElementById('avail-toggle');
    const status = document.getElementById('avail-status');
    const isActive = toggle.classList.toggle('active');
    toggle.setAttribute('aria-checked', isActive);
    status.textContent = isActive ? '🟢 You are online' : '🔴 You are offline';
    UI.toast(isActive ? 'You are now online! 🟢' : 'You are now offline 🔴', isActive ? 'success' : 'info');
  },

  // ---- Worker Jobs ----
  workerJobs() {
    return `
    <div class="page-content">
      ${UI.topBar('My Jobs', { back: true })}
      
      <div class="tabs mb-4">
        <button class="tab active" onclick="WorkerPages.filterJobs('all', this)">All</button>
        <button class="tab" onclick="WorkerPages.filterJobs('pending', this)">Pending</button>
        <button class="tab" onclick="WorkerPages.filterJobs('active', this)">Active</button>
        <button class="tab" onclick="WorkerPages.filterJobs('completed', this)">Done</button>
      </div>

      <div class="flex flex-col gap-3 stagger-children" id="jobs-list">
        ${MockJobs.map(job => `
          <div class="job-card" data-status="${job.status}" style="border-left-color:${job.status === 'completed' ? 'var(--color-success)' : job.urgency === 'urgent' ? 'var(--color-error)' : 'var(--color-primary)'}">
            <div class="flex justify-between items-center">
              <div class="job-title">${job.title}</div>
              ${job.status === 'completed' 
                ? '<span class="badge badge-success">Completed</span>' 
                : job.urgency === 'urgent' 
                  ? '<span class="badge badge-error">Urgent</span>' 
                  : '<span class="badge badge-primary">Pending</span>'}
            </div>
            <div class="job-meta">
              <span>👤 ${job.customer}</span>
              <span>📍 ${job.location}</span>
              <span>🕐 ${job.time}, ${job.date}</span>
            </div>
            <p style="font-size:var(--font-size-sm)">${job.description}</p>
            <div class="flex justify-between items-center mt-3">
              <div class="job-price">₹${job.price}</div>
              ${job.status === 'pending' ? `
                <div class="job-actions">
                  <button class="btn btn-ghost btn-sm" onclick="UI.toast('Job declined','info')">Decline</button>
                  <button class="btn btn-primary btn-sm" onclick="Router.navigate('tracking')">Accept</button>
                </div>
              ` : job.status === 'completed' ? `
                <span style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Completed</span>
              ` : `
                <button class="btn btn-primary btn-sm" onclick="Router.navigate('tracking')">Navigate</button>
              `}
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  },

  filterJobs(status, btn) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    
    document.querySelectorAll('.job-card').forEach(card => {
      if (status === 'all') {
        card.style.display = '';
      } else {
        card.style.display = card.dataset.status === status ? '' : 'none';
      }
    });
  },

  // ---- Worker Earnings ----
  workerEarnings() {
    const worker = MockUsers.worker;
    return `
    <div class="page-content">
      ${UI.topBar('Earnings & Wallet', { back: true })}

      <!-- Wallet Card -->
      <div class="wallet-card mb-6">
        <div class="wallet-label">Wallet Balance</div>
        <div class="wallet-balance">₹${worker.wallet.toLocaleString('en-IN')}</div>
        <div class="wallet-actions">
          <button class="btn btn-sm" style="background:rgba(255,255,255,0.15);color:white;flex:1" onclick="UI.toast('Withdrawal initiated','success')">
            Withdraw
          </button>
          <button class="btn btn-sm" style="background:rgba(255,255,255,0.15);color:white;flex:1" onclick="UI.toast('History','info')">
            History
          </button>
        </div>
      </div>

      <!-- Earnings Summary -->
      <div class="grid grid-3 gap-3 mb-6">
        <div class="stat-card" style="text-align:center">
          <div class="stat-value" style="color:var(--color-success);font-size:var(--font-size-lg)">₹${worker.earnings.today.toLocaleString('en-IN')}</div>
          <div class="stat-label">Today</div>
        </div>
        <div class="stat-card" style="text-align:center">
          <div class="stat-value" style="color:var(--color-primary);font-size:var(--font-size-lg)">₹${worker.earnings.week.toLocaleString('en-IN')}</div>
          <div class="stat-label">This Week</div>
        </div>
        <div class="stat-card" style="text-align:center">
          <div class="stat-value" style="font-size:var(--font-size-lg)">₹${(worker.earnings.month / 1000).toFixed(1)}K</div>
          <div class="stat-label">This Month</div>
        </div>
      </div>

      <!-- Chart -->
      ${UI.sectionHeader('Weekly Earnings')}
      ${UI.chartBars([850, 1200, 950, 1400, 1850, 1100, 1350])}

      <!-- Transactions -->
      <div class="mt-6">
        ${UI.sectionHeader('Recent Transactions', 'See All')}
        <div class="card" style="padding:0">
          <div class="transaction-list" style="padding:var(--space-2) var(--space-4)">
            ${MockTransactions.map(tx => UI.transactionItem(tx)).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  // ---- Worker Profile ----
  workerProfile() {
    const worker = MockUsers.worker;
    // Mock verification status — in production this comes from the API
    const verificationStatus = worker.verificationStatus || 'APPROVED';
    const isVerified = verificationStatus === 'APPROVED';
    const statusBadge = {
      APPROVED: '<span class="verification-badge approved">✅ Approved</span>',
      PENDING:  '<span class="verification-badge pending">⏳ Pending Review</span>',
      REJECTED: '<span class="verification-badge rejected">❌ Rejected</span>',
    }[verificationStatus] || '<span class="verification-badge pending">⏳ Pending</span>';

    const verificationNote = !isVerified ? `
      <div class="card card-bordered" style="padding:var(--space-4);border-color:var(--color-warning);background:rgba(251,191,36,0.08);margin-bottom:var(--space-4)">
        <div style="font-weight:600;margin-bottom:var(--space-1)">⚠️ Account Verification Pending</div>
        <div style="font-size:var(--font-size-sm);color:var(--color-text-secondary)">
          Your profile is under admin review. You cannot receive or accept tasks until verification is complete.
        </div>
      </div>` : '';

    return `
    <div class="page-content" style="padding-top:0">
      <div class="profile-header">
        ${UI.avatar(worker.initials, '2xl', { verified: isVerified })}
        <h2 class="profile-name">${worker.name}</h2>
        <p class="profile-email">${worker.email}</p>
        <div class="flex items-center gap-2 mt-2 flex-wrap justify-center">
          ${statusBadge}
          ${isVerified ? UI.badge('⭐ Top Rated', 'warning') : ''}
        </div>
        <div class="profile-stats">
          <div class="profile-stat"><div class="stat-value">${worker.completedTasks}</div><div class="stat-label">Tasks</div></div>
          <div class="profile-stat"><div class="stat-value">${worker.rating}</div><div class="stat-label">Rating</div></div>
          <div class="profile-stat"><div class="stat-value">${worker.performanceScore}%</div><div class="stat-label">Score</div></div>
        </div>
      </div>

      <div style="padding:var(--space-4)">
        ${verificationNote}

        <!-- Verification Status Card -->
        <div class="profile-section">
          <div class="profile-section-title">Verification Status</div>
          <div class="card card-bordered" style="padding:var(--space-4)">
            <div class="flex justify-between items-center mb-3">
              <span style="font-weight:600">Account Status</span>
              ${statusBadge}
            </div>
            <div class="flex flex-col gap-2" style="font-size:var(--font-size-sm)">
              <div class="flex justify-between"><span>Identity (Aadhaar + PAN)</span><span>${isVerified ? '✅' : '⏳'}</span></div>
              <div class="flex justify-between"><span>Police Verification</span><span>${isVerified ? '✅' : '⏳'}</span></div>
              <div class="flex justify-between"><span>Selfie Verification</span><span>${isVerified ? '✅' : '⏳'}</span></div>
              <div class="flex justify-between"><span>Bank Details</span><span>${isVerified ? '✅' : '⏳'}</span></div>
            </div>
          </div>
        </div>

        <div class="profile-section">
          <div class="profile-section-title">Skills</div>
          <div class="flex" style="flex-wrap:wrap;gap:var(--space-2)">
            ${worker.skills.map(s => UI.chip(s, true)).join('')}
          </div>
          <button class="btn btn-outline btn-sm mt-3" onclick="WorkerPages.editSkills()" style="align-self:flex-start">
            ✏️ Update Skills
          </button>
        </div>

        <div class="profile-section">
          <div class="profile-section-title">Languages</div>
          <div class="flex" style="flex-wrap:wrap;gap:var(--space-2)">
            ${worker.languages.map(l => UI.chip(l)).join('')}
          </div>
        </div>

        <div class="profile-section">
          <div class="profile-section-title">Documents</div>
          <div class="flex flex-col gap-2">
            <div class="setting-item">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-success-lightest)">📋</div>
                <div><div class="setting-label">Aadhaar Card</div><div class="setting-desc">XXXX XXXX 4532</div></div>
              </div>
              <span class="badge badge-success">Verified</span>
            </div>
            <div class="setting-item">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-primary-lightest)">🏦</div>
                <div><div class="setting-label">PAN Card</div><div class="setting-desc">XXXXX1234X</div></div>
              </div>
              <span class="badge badge-success">Verified</span>
            </div>
            <div class="setting-item">
              <div class="setting-left">
                <div class="setting-icon" style="background:var(--color-secondary-lightest)">�</div>
                <div><div class="setting-label">Police Verification</div><div class="setting-desc">Certificate uploaded</div></div>
              </div>
              <span class="badge badge-success">Verified</span>
            </div>
          </div>
          <button class="btn btn-outline btn-sm mt-3" onclick="WorkerPages.uploadNewDocument()">
            📤 Upload New Document
          </button>
        </div>

        <div class="profile-section">
          <div class="profile-section-title">Account</div>
          <div class="setting-item" onclick="Router.navigate('settings')">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-bg-secondary)">⚙️</div>
              <div class="setting-label">Settings</div>
            </div>
            <span class="setting-arrow">${Icons.chevronRight}</span>
          </div>
          <div class="setting-item" onclick="Router.navigate('forgot-password')">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-primary-lightest)">🔑</div>
              <div class="setting-label">Change Password</div>
            </div>
            <span class="setting-arrow">${Icons.chevronRight}</span>
          </div>
          <div class="setting-item" onclick="AppState.set('currentRole','customer');Router.navigate('dashboard')">
            <div class="setting-left">
              <div class="setting-icon" style="background:var(--color-error-lightest)">🔄</div>
              <div class="setting-label">Switch to Customer</div>
            </div>
            <span class="setting-arrow">${Icons.chevronRight}</span>
          </div>
        </div>
      </div>
    </div>`;
  },

  editSkills() {
    UI.toast('Skills editor coming soon', 'info');
  },

  uploadNewDocument() {
    UI.toast('Document upload panel coming soon', 'info');
  }
};

// Register routes
Router.register('worker-dashboard', () => WorkerPages.workerDashboard());
Router.register('worker-jobs', () => WorkerPages.workerJobs());
Router.register('worker-earnings', () => WorkerPages.workerEarnings());
Router.register('worker-profile', () => WorkerPages.workerProfile());

if (typeof window !== 'undefined') {
  window.WorkerPages = WorkerPages;
}
