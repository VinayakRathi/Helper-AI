// ============================================
// WorkNear Notifications Page
// ============================================

const NotificationPages = {
  notifications() {
    const grouped = {
      'Today': MockNotifications.filter((_, i) => i < 3),
      'Earlier': MockNotifications.filter((_, i) => i >= 3)
    };

    return `
    <div class="page-content">
      ${UI.topBar('Notifications', { 
        back: true, 
        actions: `<button class="btn btn-ghost btn-sm" onclick="UI.toast('All marked as read','success')">Mark all read</button>` 
      })}

      <!-- Filters -->
      <div class="notification-filters mb-4">
        ${UI.chip('All', true)}
        ${UI.chip('🔔 Tasks')}
        ${UI.chip('💳 Payments')}
        ${UI.chip('👤 Account')}
        ${UI.chip('🎁 Offers')}
      </div>

      <!-- Grouped Notifications -->
      ${Object.entries(grouped).map(([group, notifs]) => `
        <div class="notification-group">
          <div class="notification-group-title">${group}</div>
          <div class="card" style="padding:0">
            ${notifs.map(n => UI.notificationItem(n)).join('')}
          </div>
        </div>
      `).join('')}
    </div>`;
  }
};

Router.register('notifications', () => NotificationPages.notifications());

if (typeof window !== 'undefined') {
  window.NotificationPages = NotificationPages;
}
