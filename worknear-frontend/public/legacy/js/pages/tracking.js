// ============================================
// WorkNear Live Tracking Page
// ============================================

const TrackingPages = {
  tracking() {
    return `
    <div class="tracking-page">
      <!-- Top Bar overlay -->
      <div class="top-bar top-bar-transparent" style="z-index:10">
        <button class="btn btn-icon-sm" style="background:var(--color-card);box-shadow:var(--shadow-md)" onclick="Router.back()" aria-label="Go back">
          ${Icons.back}
        </button>
        <span class="badge badge-success badge-dot" style="background:var(--color-card);padding:var(--space-2) var(--space-3);box-shadow:var(--shadow-md);border-radius:var(--radius-full)">Live Tracking</span>
        <button class="btn btn-icon-sm" style="background:var(--color-card);box-shadow:var(--shadow-md)" onclick="UI.toast('Calling worker...','info')" aria-label="Call worker">
          ${Icons.phone}
        </button>
      </div>

      <!-- Map Area -->
      <div class="tracking-map">
        <!-- Grid lines -->
        <div style="position:absolute;inset:0;opacity:0.08">
          <svg width="100%" height="100%"><defs><pattern id="tgrid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#tgrid)"/></svg>
        </div>
        
        <!-- Route Line -->
        <svg style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true">
          <path d="M 120 200 C 150 180 200 160 250 190 S 320 250 350 300" fill="none" stroke="var(--color-primary)" stroke-width="4" stroke-dasharray="8 6" opacity="0.6">
            <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1s" repeatCount="indefinite"/>
          </path>
        </svg>

        <!-- Worker Marker -->
        <div class="tracking-map .worker-marker" style="position:absolute;top:32%;left:25%;z-index:5">
          <div style="position:relative">
            <div style="width:48px;height:48px;background:var(--color-primary);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-lg);border:3px solid white">
              <span style="font-size:24px">🚶</span>
            </div>
            <div style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);background:var(--color-primary);color:white;font-size:10px;font-weight:700;padding:2px 8px;border-radius:var(--radius-full);white-space:nowrap;box-shadow:var(--shadow-sm)">
              Suresh
            </div>
            <div style="position:absolute;inset:-8px;border:3px solid var(--color-primary);border-radius:50%;opacity:0.3;animation:pulseDot 2s ease-in-out infinite"></div>
          </div>
        </div>

        <!-- Customer Marker -->
        <div style="position:absolute;top:55%;right:20%;z-index:5">
          <div style="position:relative">
            <div style="width:48px;height:48px;background:var(--color-secondary);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-lg);border:3px solid white">
              <span style="font-size:24px">📍</span>
            </div>
            <div style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);background:var(--color-secondary);color:white;font-size:10px;font-weight:700;padding:2px 8px;border-radius:var(--radius-full);white-space:nowrap;box-shadow:var(--shadow-sm)">
              Your Location
            </div>
          </div>
        </div>

        <!-- Street names (decorative) -->
        <div style="position:absolute;top:20%;left:40%;transform:rotate(-15deg);font-size:10px;color:rgba(0,0,0,0.2);font-weight:600">MG Road</div>
        <div style="position:absolute;top:65%;left:15%;transform:rotate(5deg);font-size:10px;color:rgba(0,0,0,0.2);font-weight:600">Brigade Rd</div>
      </div>

      <!-- Tracking Info Panel -->
      <div class="tracking-info">
        <div class="modal-handle"></div>

        <!-- ETA -->
        <div class="tracking-eta">
          <div class="eta-time" id="eta-display">8 min</div>
          <div class="eta-label">Estimated Arrival Time</div>
        </div>

        <!-- Worker Info -->
        <div class="flex items-center gap-4 mb-5" style="padding:var(--space-3);background:var(--color-bg);border-radius:var(--radius-lg)">
          ${UI.avatar('SP', 'lg', { verified: true, online: true })}
          <div style="flex:1">
            <div class="font-semibold">Suresh Patel</div>
            <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Grocery Shopping • ₹350</div>
            <div class="mt-1">${UI.starRating(4.8)}</div>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-icon-sm btn-outline" onclick="Router.navigate('chat-worker')" aria-label="Message">${Icons.chat}</button>
            <button class="btn btn-icon-sm btn-primary" onclick="UI.toast('Calling Suresh...','info')" aria-label="Call">${Icons.phone}</button>
          </div>
        </div>

        <!-- Status Timeline -->
        <div class="status-timeline">
          <div class="timeline-item completed">
            <div class="timeline-dot">✓</div>
            <div class="timeline-content">
              <div class="timeline-title">Task Accepted</div>
              <div class="timeline-desc">10:30 AM • Suresh accepted your task</div>
            </div>
          </div>
          <div class="timeline-item active">
            <div class="timeline-dot">🚶</div>
            <div class="timeline-content">
              <div class="timeline-title">On The Way</div>
              <div class="timeline-desc">Suresh is heading to your location</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot">📍</div>
            <div class="timeline-content">
              <div class="timeline-title">Arrived</div>
              <div class="timeline-desc">Worker will arrive at your location</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot">💼</div>
            <div class="timeline-content">
              <div class="timeline-title">Working</div>
              <div class="timeline-desc">Task is in progress</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot">✅</div>
            <div class="timeline-content">
              <div class="timeline-title">Completed</div>
              <div class="timeline-desc">Task will be marked as done</div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-3 mt-6">
          <button class="btn btn-outline btn-lg" style="flex:1" onclick="UI.toast('Emergency alert sent!','error')">
            🚨 SOS
          </button>
          <button class="btn btn-primary btn-lg" style="flex:2" onclick="Router.navigate('payment')">
            Complete Task →
          </button>
        </div>
      </div>
    </div>`;
  },

  initTracking() {
    // Simulate ETA countdown
    let eta = 8;
    const interval = setInterval(() => {
      eta = Math.max(0, eta - 1);
      const el = document.getElementById('eta-display');
      if (el) {
        el.textContent = `${eta} min`;
        if (eta === 0) {
          el.textContent = 'Arrived!';
          el.style.color = 'var(--color-success)';
          clearInterval(interval);
        }
      } else {
        clearInterval(interval);
      }
    }, 3000);
  }
};

Router.register('tracking', () => TrackingPages.tracking());

window.PageEvents = window.PageEvents || {};
window.PageEvents['tracking'] = () => TrackingPages.initTracking();

if (typeof window !== 'undefined') {
  window.TrackingPages = TrackingPages;
}
