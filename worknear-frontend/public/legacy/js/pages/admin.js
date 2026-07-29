// ============================================
// WorkNear Admin Pages
// ============================================

const AdminPages = {
  // ---- Admin Dashboard ----
  adminDashboard() {
    const stats = AdminStats;
    return `
    <div class="page-content">
      <div class="flex justify-between items-center mb-6">
        <div>
          <p style="font-size:var(--font-size-sm);color:var(--color-text-tertiary)">Admin Panel</p>
          <h1 style="font-size:var(--font-size-2xl);font-weight:800">Dashboard</h1>
        </div>
        <div class="flex items-center gap-3">
          <button class="btn btn-icon-sm btn-ghost" onclick="Router.navigate('notifications')">${Icons.bell}</button>
          ${UI.avatar('VS', '', {})}
        </div>
      </div>

      <!-- Revenue Card -->
      <div class="card card-gradient mb-4" style="padding:var(--space-6)">
        <div style="font-size:var(--font-size-sm);color:rgba(255,255,255,0.7)">Total Revenue</div>
        <div style="font-size:var(--font-size-4xl);font-weight:800;margin:var(--space-2) 0">
          ₹<span data-count-to="${stats.revenue}">${stats.revenue.toLocaleString('en-IN')}</span>
        </div>
        <div class="flex gap-4">
          <div>
            <div style="font-size:var(--font-size-xs);color:rgba(255,255,255,0.6)">Today</div>
            <div style="font-weight:700">₹${stats.dailyEarnings.toLocaleString('en-IN')}</div>
          </div>
          <div>
            <div style="font-size:var(--font-size-xs);color:rgba(255,255,255,0.6)">Growth</div>
            <div style="font-weight:700">↑ ${stats.monthlyGrowth}%</div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="admin-grid mb-6 stagger-children">
        ${UI.statCard('👥', '#DBEAFE', stats.totalCustomers, 'Customers', 12)}
        ${UI.statCard('👷', '#DCFCE7', stats.verifiedWorkers, 'Workers', 8)}
        ${UI.statCard('⏳', '#FEF3C7', stats.pendingVerification, 'Pending', -3)}
        ${UI.statCard('✅', '#EDE9FE', stats.completedTasks, 'Tasks', 15)}
        ${UI.statCard('⚡', '#CCFBF1', stats.activeUsers, 'Active Now', 5)}
        ${UI.statCard('⭐', '#FCE7F3', stats.avgRating, 'Avg Rating', 1)}
        ${UI.statCard('🚨', '#FEE2E2', stats.fraudReports, 'Fraud Reports', -8)}
        ${UI.statCard('⚖️', '#FFEDD5', stats.disputes, 'Disputes', -12)}
      </div>

      <!-- Weekly Tasks Chart -->
      ${UI.sectionHeader('Weekly Tasks')}
      ${UI.chartBars(stats.weeklyTasks)}

      <!-- Pending Verifications -->
      <div class="mt-6">
        ${UI.sectionHeader('Pending Verifications', 'View All', "Router.navigate('admin-workers')")}
        <div class="flex flex-col gap-3 stagger-children">
          ${PendingVerifications.slice(0, 2).map(v => `
            <div class="verification-item">
              ${UI.avatar(v.initials, 'lg')}
              <div style="flex:1">
                <div class="font-semibold">${v.name}</div>
                <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">${v.phone} • Submitted ${v.submittedDate}</div>
                <div class="verification-docs">
                  ${v.documents.map(d => `<span class="doc-badge">${d === 'Police Cert' ? '🔒' : '📋'} ${d}</span>`).join('')}
                </div>
                <div class="flex gap-2 mt-3">
                  <button class="btn btn-success btn-sm" onclick="UI.toast('Worker approved! ✅','success')">Approve</button>
                  <button class="btn btn-ghost btn-sm" onclick="UI.toast('Worker rejected','error')">Reject</button>
                  <button class="btn btn-outline btn-sm" onclick="UI.toast('Viewing documents...','info')">Review</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="mt-6">
        ${UI.sectionHeader('Recent Activity')}
        <div class="card" style="padding:var(--space-2) var(--space-4)">
          <div class="transaction-list">
            <div class="transaction-item">
              <div class="transaction-icon" style="background:#DCFCE7">✅</div>
              <div class="transaction-info">
                <div class="transaction-name">New worker approved</div>
                <div class="transaction-date">2 min ago</div>
              </div>
            </div>
            <div class="transaction-item">
              <div class="transaction-icon" style="background:#DBEAFE">💳</div>
              <div class="transaction-info">
                <div class="transaction-name">Payment of ₹450 processed</div>
                <div class="transaction-date">15 min ago</div>
              </div>
            </div>
            <div class="transaction-item">
              <div class="transaction-icon" style="background:#FEE2E2">🚨</div>
              <div class="transaction-info">
                <div class="transaction-name">Fraud report filed (#FR-123)</div>
                <div class="transaction-date">1 hour ago</div>
              </div>
            </div>
            <div class="transaction-item">
              <div class="transaction-icon" style="background:#FEF3C7">⭐</div>
              <div class="transaction-info">
                <div class="transaction-name">5-star review from Priya M.</div>
                <div class="transaction-date">2 hours ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="mt-6">
        ${UI.sectionHeader('Quick Actions')}
        <div class="grid grid-2 gap-3">
          <div class="card card-hover card-interactive" style="text-align:center;padding:var(--space-5)" onclick="Router.navigate('admin-workers')">
            <span style="font-size:28px">👷</span>
            <div style="font-weight:600;margin-top:var(--space-2);font-size:var(--font-size-sm)">Worker Queue</div>
            <span class="badge badge-warning mt-1">${stats.pendingVerification} pending</span>
          </div>
          <div class="card card-hover card-interactive" style="text-align:center;padding:var(--space-5)" onclick="Router.navigate('admin-reports')">
            <span style="font-size:28px">📊</span>
            <div style="font-weight:600;margin-top:var(--space-2);font-size:var(--font-size-sm)">Reports</div>
            <span class="badge badge-primary mt-1">View</span>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ---- Admin Workers (Verification Queue) ----
  adminWorkers() {
    return `
    <div class="page-content">
      ${UI.topBar('Worker Verification', { back: true })}

      <div class="tabs mb-4" id="admin-worker-tabs">
        <button class="tab active" onclick="AdminPages.filterWorkers('pending', this)">Pending (${PendingVerifications.length})</button>
        <button class="tab" onclick="AdminPages.filterWorkers('approved', this)">Approved</button>
        <button class="tab" onclick="AdminPages.filterWorkers('rejected', this)">Rejected</button>
      </div>

      <div id="worker-list" class="flex flex-col gap-4 stagger-children">
        ${PendingVerifications.map(v => AdminPages.workerCard(v, 'PENDING')).join('')}
      </div>
    </div>`;
  },

  workerCard(v, status) {
    const statusBadge = {
      PENDING:  '<span class="verification-badge pending">⏳ Pending</span>',
      APPROVED: '<span class="verification-badge approved">✅ Approved</span>',
      REJECTED: '<span class="verification-badge rejected">❌ Rejected</span>',
    }[status] || '';

    const actions = status === 'PENDING' ? `
      <div class="flex gap-2 flex-wrap">
        <button class="btn btn-success btn-sm" style="flex:1" onclick="AdminPages.approveWorker('${v.name}', this)">✓ Approve</button>
        <button class="btn btn-danger btn-sm" style="flex:1" onclick="AdminPages.rejectWorker('${v.name}', this)">✕ Reject</button>
        <button class="btn btn-outline btn-sm" onclick="AdminPages.suspendWorker('${v.name}')">⏸ Suspend</button>
        <button class="btn btn-ghost btn-sm" onclick="UI.toast('Ban feature requires confirmation','warning')">🚫 Ban</button>
      </div>` :
    status === 'APPROVED' ? `
      <div class="flex gap-2 flex-wrap">
        <button class="btn btn-outline btn-sm" onclick="AdminPages.suspendWorker('${v.name}')">⏸ Suspend</button>
        <button class="btn btn-ghost btn-sm" onclick="UI.toast('Ban feature requires confirmation','warning')">🚫 Ban</button>
      </div>` :
    `<div class="flex gap-2">
        <button class="btn btn-outline btn-sm" onclick="AdminPages.restoreWorker('${v.name}')">♻️ Restore</button>
     </div>`;

    return `
    <div class="card" style="padding:var(--space-5)">
      <div class="flex gap-4 mb-4">
        ${UI.avatar(v.initials, 'lg')}
        <div style="flex:1">
          <div class="font-semibold" style="font-size:var(--font-size-lg)">${v.name}</div>
          <div style="font-size:var(--font-size-sm);color:var(--color-text-tertiary)">${v.phone}</div>
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Applied: ${v.submittedDate}</div>
        </div>
        ${statusBadge}
      </div>
      <div class="mb-3">
        <div style="font-size:var(--font-size-xs);font-weight:600;color:var(--color-text-tertiary);margin-bottom:var(--space-2)">SKILLS</div>
        <div class="flex gap-2" style="flex-wrap:wrap">${v.skills.map(s => UI.chip(s)).join('')}</div>
      </div>
      <div class="mb-4">
        <div style="font-size:var(--font-size-xs);font-weight:600;color:var(--color-text-tertiary);margin-bottom:var(--space-2)">DOCUMENTS TO VERIFY</div>
        <div class="flex flex-col gap-2">
          ${v.documents.map(d => `
            <div class="flex items-center justify-between" style="padding:var(--space-2) var(--space-3);background:var(--color-bg);border-radius:var(--radius-sm)">
              <div class="flex items-center gap-2">
                <span>${d === 'Police Cert' ? '🔒' : d === 'Selfie' ? '📸' : d === 'Aadhaar' ? '🪪' : d === 'PAN' ? '💳' : '📋'}</span>
                <span style="font-size:var(--font-size-sm)">${d}</span>
              </div>
              <button class="btn btn-ghost btn-sm" onclick="UI.toast('Opening ${d}...','info')">View</button>
            </div>
          `).join('')}
        </div>
      </div>
      ${actions}
    </div>`;
  },

  filterWorkers(filter, btn) {
    // Update active tab
    document.querySelectorAll('#admin-worker-tabs .tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    const list = document.getElementById('worker-list');
    if (!list) return;

    // For demo, only pending workers are in mock data
    if (filter === 'pending') {
      list.innerHTML = PendingVerifications.map(v => AdminPages.workerCard(v, 'PENDING')).join('');
    } else if (filter === 'approved') {
      list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">✅</div><div class="empty-state-title">No ${filter} workers</div></div>`;
    } else {
      list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📋</div><div class="empty-state-title">No ${filter} workers</div></div>`;
    }
  },

  approveWorker(name, btn) {
    if (btn) { btn.disabled = true; btn.textContent = 'Approving...'; }
    setTimeout(() => {
      UI.toast(`${name} approved! ✅ They can now receive tasks.`, 'success');
      // In production: call PATCH /api/admin/verify-worker/:id/approve
    }, 600);
  },

  rejectWorker(name, btn) {
    const reason = prompt(`Reason for rejecting ${name} (shown to worker):`);
    if (reason === null) return; // cancelled
    if (btn) { btn.disabled = true; btn.textContent = 'Rejecting...'; }
    setTimeout(() => {
      UI.toast(`${name} rejected. Reason sent to worker.`, 'error');
      // In production: call PATCH /api/admin/verify-worker/:id/reject?reason=...
    }, 600);
  },

  suspendWorker(name) {
    const reason = prompt(`Reason for suspending ${name}:`);
    if (reason === null) return;
    UI.toast(`${name} suspended. Account deactivated.`, 'warning');
    // In production: call PATCH /api/admin/verify-worker/:id/suspend?reason=...
  },

  restoreWorker(name) {
    UI.toast(`${name} restored. Account re-activated.`, 'success');
    // In production: call PATCH /api/admin/verify-worker/:id/restore
  },

  // ---- Admin Reports ----
  adminReports() {
    return `
    <div class="page-content">
      ${UI.topBar('Reports & Analytics', { back: true })}
      
      <div class="tabs mb-6">
        <button class="tab active">Overview</button>
        <button class="tab">Revenue</button>
        <button class="tab">Users</button>
      </div>

      <!-- Revenue Chart -->
      <div class="card mb-4" style="padding:var(--space-5)">
        <h4 style="margin-bottom:var(--space-3)">Revenue Trend</h4>
        <div style="display:flex;align-items:flex-end;height:160px;gap:var(--space-2);padding-top:var(--space-4)">
          ${[65, 78, 62, 88, 94, 85, 92].map((h, i) => `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end">
              <div style="width:100%;height:${h}%;background:linear-gradient(180deg,var(--color-primary),var(--color-secondary));border-radius:var(--radius-sm) var(--radius-sm) 0 0;min-width:16px;transition:height 0.8s ease;animation:fadeInUp 0.3s ease ${i * 0.05}s both"></div>
              <span style="font-size:10px;color:var(--color-text-tertiary);margin-top:4px">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="grid grid-2 gap-3 mb-4">
        <div class="card" style="padding:var(--space-4)">
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Avg. Task Value</div>
          <div style="font-size:var(--font-size-2xl);font-weight:800">₹318</div>
          <div style="font-size:var(--font-size-xs);color:var(--color-success)">↑ 5.2%</div>
        </div>
        <div class="card" style="padding:var(--space-4)">
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Completion Rate</div>
          <div style="font-size:var(--font-size-2xl);font-weight:800">94.2%</div>
          <div style="font-size:var(--font-size-xs);color:var(--color-success)">↑ 1.8%</div>
        </div>
        <div class="card" style="padding:var(--space-4)">
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Customer Retention</div>
          <div style="font-size:var(--font-size-2xl);font-weight:800">87.5%</div>
          <div style="font-size:var(--font-size-xs);color:var(--color-success)">↑ 3.1%</div>
        </div>
        <div class="card" style="padding:var(--space-4)">
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Avg. Response Time</div>
          <div style="font-size:var(--font-size-2xl);font-weight:800">4.2m</div>
          <div style="font-size:var(--font-size-xs);color:var(--color-success)">↓ 12%</div>
        </div>
      </div>

      <!-- Top Services -->
      <div class="card mb-4" style="padding:var(--space-5)">
        <h4 style="margin-bottom:var(--space-4)">Top Services</h4>
        ${[
          { name: 'Grocery Shopping', count: 2845, pct: 92, color: 'var(--color-success)' },
          { name: 'Medicine Pickup', count: 1923, pct: 78, color: 'var(--color-error)' },
          { name: 'House Cleaning', count: 1567, pct: 65, color: 'var(--color-primary)' },
          { name: 'Hospital Assistance', count: 1234, pct: 52, color: 'var(--color-secondary)' },
          { name: 'Bill Payment', count: 987, pct: 40, color: 'var(--color-warning)' }
        ].map(s => `
          <div style="margin-bottom:var(--space-4)">
            <div class="flex justify-between items-center" style="margin-bottom:var(--space-1)">
              <span style="font-size:var(--font-size-sm);font-weight:500">${s.name}</span>
              <span style="font-size:var(--font-size-sm);font-weight:700">${s.count.toLocaleString()}</span>
            </div>
            ${UI.progressBar(s.pct, s.color)}
          </div>
        `).join('')}
      </div>

      <!-- Disputes & Fraud -->
      <div class="card" style="padding:var(--space-5)">
        <h4 style="margin-bottom:var(--space-4)">Active Issues</h4>
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between" style="padding:var(--space-3);background:var(--color-error-lightest);border-radius:var(--radius-md)">
            <div class="flex items-center gap-3">
              <span>🚨</span>
              <div>
                <div style="font-size:var(--font-size-sm);font-weight:600">Fraud Reports</div>
                <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">5 require immediate action</div>
              </div>
            </div>
            <span class="badge badge-error">${AdminStats.fraudReports}</span>
          </div>
          <div class="flex items-center justify-between" style="padding:var(--space-3);background:var(--color-warning-lightest);border-radius:var(--radius-md)">
            <div class="flex items-center gap-3">
              <span>⚖️</span>
              <div>
                <div style="font-size:var(--font-size-sm);font-weight:600">Open Disputes</div>
                <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">3 awaiting resolution</div>
              </div>
            </div>
            <span class="badge badge-warning">${AdminStats.disputes}</span>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ---- Admin Settings ----
  adminSettings() {
    return `
    <div class="page-content">
      ${UI.topBar('Admin Settings', { back: true })}
      <div class="card" style="padding:0">
        <div class="setting-item" style="padding:var(--space-4) var(--space-5)" onclick="Router.navigate('admin-dashboard')">
          <div class="setting-left">
            <div class="setting-icon" style="background:var(--color-primary-lightest)">📊</div>
            <div class="setting-label">Dashboard</div>
          </div>
          <span class="setting-arrow">${Icons.chevronRight}</span>
        </div>
        <div class="setting-item" style="padding:var(--space-4) var(--space-5)" onclick="Router.navigate('admin-workers')">
          <div class="setting-left">
            <div class="setting-icon" style="background:var(--color-secondary-lightest)">👷</div>
            <div class="setting-label">Worker Management</div>
          </div>
          <span class="setting-arrow">${Icons.chevronRight}</span>
        </div>
        <div class="setting-item" style="padding:var(--space-4) var(--space-5)">
          <div class="setting-left">
            <div class="setting-icon" style="background:var(--color-warning-lightest)">💳</div>
            <div class="setting-label">Payment Management</div>
          </div>
          <span class="setting-arrow">${Icons.chevronRight}</span>
        </div>
        <div class="setting-item" style="padding:var(--space-4) var(--space-5)" onclick="Router.navigate('settings')">
          <div class="setting-left">
            <div class="setting-icon" style="background:var(--color-bg-secondary)">⚙️</div>
            <div class="setting-label">App Settings</div>
          </div>
          <span class="setting-arrow">${Icons.chevronRight}</span>
        </div>
        <div class="setting-item" style="padding:var(--space-4) var(--space-5)" onclick="Router.navigate('welcome')">
          <div class="setting-left">
            <div class="setting-icon" style="background:var(--color-error-lightest)">🚪</div>
            <div class="setting-label" style="color:var(--color-error)">Logout</div>
          </div>
          <span class="setting-arrow">${Icons.chevronRight}</span>
        </div>
      </div>
    </div>`;
  }
};

// Register routes
Router.register('admin-dashboard', () => AdminPages.adminDashboard());
Router.register('admin-workers', () => AdminPages.adminWorkers());
Router.register('admin-reports', () => AdminPages.adminReports());
Router.register('admin-settings', () => AdminPages.adminSettings());

if (typeof window !== 'undefined') {
  window.AdminPages = AdminPages;
}
