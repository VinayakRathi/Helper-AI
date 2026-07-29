// ============================================
// WorkNear Customer Pages
// ============================================

const CustomerPages = {
  // ---- Dashboard ----
  dashboard() {
    const user = MockUsers.customer;
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

    return `
    <div class="page-content">
      <!-- Greeting -->
      <div class="dashboard-greeting">
        <div class="flex justify-between items-center">
          <div>
            <p class="greeting-text">${greeting} 👋</p>
            <h1 class="greeting-name">${user.name}</h1>
          </div>
          <div class="flex items-center gap-3">
            <button class="btn btn-icon-sm btn-ghost" onclick="Router.navigate('notifications')" aria-label="Notifications">
              ${Icons.bell}
              <span class="nav-badge" style="position:absolute;top:4px;right:4px"></span>
            </button>
            <div onclick="Router.navigate('profile')" style="cursor:pointer">
              ${UI.avatar(user.initials, '', { online: true })}
            </div>
          </div>
        </div>
        <div class="location-bar">
          <span class="location-dot"></span>
          <span>${Icons.mapPin}</span>
          <span>MG Road, Bengaluru</span>
          <span style="color:var(--color-primary);font-size:var(--font-size-xs);cursor:pointer">Change</span>
        </div>
      </div>

      <!-- Search -->
      <div class="mb-6">
        ${UI.searchBar('Search for services, helpers...')}
      </div>

      <!-- Hero Banner -->
      <div class="hero-banner mb-6" onclick="Router.navigate('post-task')">
        <div class="hero-title">Need help with something?</div>
        <div class="hero-desc">Post a task and get matched with verified helpers nearby in minutes.</div>
        <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:white;backdrop-filter:blur(10px)">
          Post a Task →
        </button>
      </div>

      <!-- Emergency SOS -->
      <div class="sos-section mb-6" onclick="UI.toast('Emergency SOS activated! Help is on the way.','error')">
        <div class="sos-text">
          <div class="sos-title">🚨 Emergency Assistance</div>
          <div class="sos-desc">Need urgent help? Tap to alert nearby helpers immediately</div>
        </div>
        <button class="sos-btn" aria-label="Emergency SOS">SOS</button>
      </div>

      <!-- Popular Services -->
      ${UI.sectionHeader('Popular Services', 'See All')}
      <div class="services-grid mb-6 stagger-children">
        ${Services.map(s => UI.serviceCard(s)).join('')}
      </div>

      <!-- Nearby Helpers -->
      ${UI.sectionHeader('Nearby Verified Helpers', 'View All', "Router.navigate('worker-list')")}
      <div class="flex flex-col gap-3 stagger-children">
        ${MockWorkers.filter(w => w.available).slice(0, 3).map(w => UI.workerCard(w, false)).join('')}
      </div>

      <!-- Quick Actions -->
      <div class="mt-6">
        ${UI.sectionHeader('Quick Actions')}
        <div class="grid grid-2 gap-3">
          <div class="card card-hover card-interactive" onclick="Router.navigate('favorites')" style="text-align:center;padding:var(--space-5)">
            <span style="font-size:28px">⭐</span>
            <div style="font-weight:600;margin-top:var(--space-2);font-size:var(--font-size-sm)">Favourites</div>
          </div>
          <div class="card card-hover card-interactive" onclick="Router.navigate('chat-ai')" style="text-align:center;padding:var(--space-5)">
            <span style="font-size:28px">🤖</span>
            <div style="font-weight:600;margin-top:var(--space-2);font-size:var(--font-size-sm)">AI Assistant</div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ---- Post Task ----
  postTask(params = {}) {
    const preselected = params.service || '';
    return `
    <div class="page-content">
      ${UI.topBar('Post a Task', { back: true })}
      
      <div class="steps mb-4">
        <div class="step-dot active" id="task-step-1"></div>
        <div class="step-dot" id="task-step-2"></div>
        <div class="step-dot" id="task-step-3"></div>
      </div>

      <div id="task-form-container">
        ${this.taskStep1(preselected)}
      </div>
    </div>`;
  },

  taskFormData: {},

  taskStep1(preselected = '') {
    return `
    <div class="task-form-step">
      <h3 style="margin-bottom:var(--space-5)">Task Details</h3>
      <div class="flex flex-col gap-4">
        <div class="form-group">
          <label class="form-label">Task Title</label>
          <input class="form-input" type="text" id="task-title" placeholder="e.g., Buy groceries from nearby store" value="${preselected ? Services.find(s=>s.id===preselected)?.name || '' : ''}" />
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-input form-textarea" id="task-desc" placeholder="Describe what you need help with in detail..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Upload Images (Optional)</label>
          ${UI.fileUpload('task-images', '📸 Add photos for clarity', 'Up to 5 images, max 5MB each')}
        </div>
        <div class="form-group">
          <label class="form-label">Urgency Level</label>
          <div class="urgency-options">
            <div class="urgency-option" onclick="CustomerPages.selectUrgency(this, 'low')">
              <div class="urgency-icon">🟢</div>
              <div class="urgency-label">Low</div>
            </div>
            <div class="urgency-option selected" onclick="CustomerPages.selectUrgency(this, 'normal')">
              <div class="urgency-icon">🟡</div>
              <div class="urgency-label">Normal</div>
            </div>
            <div class="urgency-option" onclick="CustomerPages.selectUrgency(this, 'urgent')">
              <div class="urgency-icon">🔴</div>
              <div class="urgency-label">Urgent</div>
            </div>
          </div>
        </div>
        <button class="btn btn-primary btn-lg btn-block" onclick="CustomerPages.goToTaskStep(2)">Continue</button>
      </div>
    </div>`;
  },

  taskStep2() {
    return `
    <div class="task-form-step">
      <h3 style="margin-bottom:var(--space-5)">When & Where</h3>
      <div class="flex flex-col gap-4">
        <div class="form-group">
          <label class="form-label">Date</label>
          <input class="form-input" type="date" id="task-date" />
        </div>
        <div class="form-group">
          <label class="form-label">Time</label>
          <input class="form-input" type="time" id="task-time" />
        </div>
        <div class="form-group">
          <label class="form-label">Location</label>
          ${UI.mapPlaceholder(180)}
          <input class="form-input mt-3" type="text" placeholder="📍 Search or pick location" value="MG Road, Bengaluru" />
        </div>
        <div class="flex gap-3">
          <button class="btn btn-outline btn-lg" style="flex:1" onclick="CustomerPages.goToTaskStep(1)">Back</button>
          <button class="btn btn-primary btn-lg" style="flex:2" onclick="CustomerPages.goToTaskStep(3)">
            🤖 Analyze with AI
          </button>
        </div>
      </div>
    </div>`;
  },

  taskStep3() {
    const title = document.getElementById('task-title')?.value || 'Grocery Shopping';
    const desc = document.getElementById('task-desc')?.value || 'Buy weekly groceries from nearby store';
    const analysis = AIEngine.analyzeTask(title, desc, this.selectedUrgency || 'normal', 2.4);

    return `
    <div class="task-form-step">
      <!-- AI Analysis Card -->
      <div class="card-ai ai-analysis" style="padding:var(--space-6);border-radius:var(--radius-xl);margin-bottom:var(--space-5)">
        <div class="ai-header">
          <div class="ai-icon">🤖</div>
          <div>
            <div class="ai-title">AI Analysis</div>
            <div class="ai-subtitle">Powered by WorkNear AI</div>
          </div>
        </div>

        <div class="ai-metrics">
          <div class="ai-metric">
            <div class="ai-metric-label">Category</div>
            <div class="ai-metric-value" style="font-size:var(--font-size-base)">
              ${Services.find(s => s.id === analysis.classification.category)?.icon || '📋'} 
              ${Services.find(s => s.id === analysis.classification.category)?.name || 'General Task'}
            </div>
          </div>
          <div class="ai-metric">
            <div class="ai-metric-label">Estimated Time</div>
            <div class="ai-metric-value" style="font-size:var(--font-size-base)">⏱️ ${analysis.timeEstimate.display}</div>
          </div>
          <div class="ai-metric">
            <div class="ai-metric-label">Distance</div>
            <div class="ai-metric-value" style="font-size:var(--font-size-base)">📍 ${analysis.distance}</div>
          </div>
          <div class="ai-metric">
            <div class="ai-metric-label">Difficulty</div>
            <div class="ai-metric-value" style="font-size:var(--font-size-base);color:${analysis.difficulty.color}">
              ${analysis.difficulty.level}
            </div>
          </div>
        </div>

        <div class="ai-price-section">
          <div class="ai-price-label">Suggested Price</div>
          <div class="ai-price">₹${analysis.pricing.suggested}</div>
          <div style="font-size:var(--font-size-xs);color:rgba(255,255,255,0.5);margin-top:4px">
            Range: ₹${analysis.pricing.min} - ₹${analysis.pricing.max}
          </div>
        </div>
      </div>

      <!-- Edit Price -->
      <div class="card mb-4" style="padding:var(--space-4)">
        <div class="flex justify-between items-center mb-3">
          <span class="font-semibold">Your Budget</span>
          <span class="badge badge-primary">AI Suggested</span>
        </div>
        <div class="flex items-center gap-3">
          <span style="font-size:var(--font-size-2xl);font-weight:800">₹</span>
          <input class="form-input" type="number" value="${analysis.pricing.suggested}" style="font-size:var(--font-size-2xl);font-weight:800;text-align:center" id="custom-price" />
        </div>
      </div>

      <!-- Fraud Check -->
      <div class="card mb-4" style="padding:var(--space-3)">
        <div class="flex items-center gap-3">
          <span style="font-size:20px">${analysis.fraud.safe ? '🛡️' : '⚠️'}</span>
          <div>
            <div style="font-size:var(--font-size-sm);font-weight:600;color:${analysis.fraud.color}">
              Safety Score: ${analysis.fraud.level} Risk
            </div>
            <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">
              ${analysis.fraud.safe ? 'This task looks safe and legitimate' : 'Please review task details carefully'}
            </div>
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <button class="btn btn-outline btn-lg" style="flex:1" onclick="CustomerPages.goToTaskStep(2)">Edit</button>
        <button class="btn btn-primary btn-lg" style="flex:2" onclick="Router.navigate('worker-list')">
          Find Helpers →
        </button>
      </div>
    </div>`;
  },

  selectedUrgency: 'normal',

  selectUrgency(el, level) {
    document.querySelectorAll('.urgency-option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    this.selectedUrgency = level;
  },

  goToTaskStep(step) {
    const container = document.getElementById('task-form-container');
    if (!container) return;
    
    // Save form data before transitioning
    if (step > 1) {
      const title = document.getElementById('task-title');
      const desc = document.getElementById('task-desc');
      if (title) this.taskFormData.title = title.value;
      if (desc) this.taskFormData.desc = desc.value;
    }

    container.style.opacity = '0';
    setTimeout(() => {
      const steps = [null, () => this.taskStep1(), () => this.taskStep2(), () => this.taskStep3()];
      container.innerHTML = steps[step]();
      
      // Restore form data
      if (step === 1 && this.taskFormData.title) {
        const title = document.getElementById('task-title');
        const desc = document.getElementById('task-desc');
        if (title) title.value = this.taskFormData.title;
        if (desc) desc.value = this.taskFormData.desc;
      }

      // Update dots
      for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById(`task-step-${i}`);
        if (dot) {
          dot.className = 'step-dot';
          if (i < step) dot.classList.add('completed');
          if (i === step) dot.classList.add('active');
        }
      }

      container.style.transition = 'opacity 0.3s ease';
      container.style.opacity = '1';
    }, 200);
  },

  // ---- Worker List ----
  workerList() {
    const workers = AIEngine.recommendWorkers(
      { category: 'grocery', urgency: 'normal', distance: 2, description: '' },
      MockWorkers
    );

    return `
    <div class="page-content">
      ${UI.topBar('Available Helpers', { back: true })}
      
      <div class="mb-4">
        <div class="flex items-center gap-2 mb-3">
          <span class="badge badge-success badge-dot">Live</span>
          <span style="font-size:var(--font-size-sm);color:var(--color-text-tertiary)">${workers.length} verified helpers nearby</span>
        </div>
        <div class="scroll-x">
          ${UI.chip('⭐ Top Rated', true)}
          ${UI.chip('📍 Nearest')}
          ${UI.chip('💰 Budget Friendly')}
          ${UI.chip('🏃 Available Now')}
        </div>
      </div>

      <div class="flex flex-col gap-4 stagger-children">
        ${workers.map(w => `
          <div class="worker-card card-hover">
            <div>
              ${UI.avatar(w.initials, 'lg', { verified: w.verified, online: w.online })}
            </div>
            <div class="worker-info">
              <div class="worker-name">
                ${w.name}
                ${w.verified ? `<span class="badge badge-verified" style="font-size:10px">${Icons.shield} Verified</span>` : ''}
              </div>
              <div>${UI.starRating(w.rating)}</div>
              <div class="worker-meta">
                <span>📍 ${w.distance}</span>
                <span>⏱️ ${w.eta}</span>
                <span>✅ ${w.completedTasks} tasks</span>
                <span>🎯 ${w.matchScore}% match</span>
              </div>
              <div class="worker-tags">
                ${w.languages.map(l => UI.chip(l)).join('')}
              </div>
              <div class="flex gap-3 mt-3">
                <button class="btn btn-primary btn-sm" style="flex:1" onclick="Router.navigate('tracking')">Accept • ₹${w.price}</button>
                <button class="btn btn-outline btn-sm btn-icon" onclick="Router.navigate('chat-worker')" aria-label="Chat">${Icons.chat}</button>
                <button class="btn btn-outline btn-sm btn-icon" onclick="UI.toast('Calling...','info')" aria-label="Call">${Icons.phone}</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }
};

// Register routes
Router.register('dashboard', () => CustomerPages.dashboard());
Router.register('post-task', (p) => CustomerPages.postTask(p));
Router.register('worker-list', () => CustomerPages.workerList());

if (typeof window !== 'undefined') {
  window.CustomerPages = CustomerPages;
}
