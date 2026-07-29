// ============================================
// WorkNear Chat & AI Assistant Pages
// ============================================

const ChatPages = {
  // ---- Chat with Worker ----
  chatWorker() {
    return `
    <div class="chat-page">
      ${UI.topBar('Suresh Patel', {
        back: true,
        actions: `
          <button class="btn btn-icon-sm btn-ghost" onclick="UI.toast('Calling Suresh...','info')" aria-label="Call">${Icons.phone}</button>
        `
      })}

      <!-- Worker info bar -->
      <div style="padding:0 var(--space-4) var(--space-3);display:flex;align-items:center;gap:var(--space-2)">
        <span class="badge badge-success badge-dot">Online</span>
        <span style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Grocery Shopping • ₹350</span>
      </div>

      <!-- Messages -->
      <div class="chat-messages" id="chat-messages">
        <div class="chat-date-divider">Today</div>
        ${MockChatMessages.map(msg => `
          <div class="chat-message ${msg.sender === 'customer' ? 'sent' : 'received'}">
            ${msg.sender !== 'customer' ? UI.avatar('SP', 'sm', { verified: true }) : ''}
            <div>
              <div class="chat-bubble">${msg.text}</div>
              <div class="chat-time" style="${msg.sender === 'customer' ? 'text-align:right' : ''}">${msg.time}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Input -->
      <div class="chat-input-bar">
        <button class="btn btn-icon-sm btn-ghost" aria-label="Attach" onclick="UI.toast('Attach file','info')">📎</button>
        <input class="chat-input" type="text" placeholder="Type a message..." id="chat-input" />
        <button class="btn btn-icon-sm btn-ghost" aria-label="Voice" onclick="UI.toast('Voice message','info')">${Icons.mic}</button>
        <button class="chat-send-btn" onclick="ChatPages.sendMessage()" aria-label="Send">${Icons.send}</button>
      </div>
    </div>`;
  },

  sendMessage() {
    const input = document.getElementById('chat-input');
    const container = document.getElementById('chat-messages');
    if (!input || !container || !input.value.trim()) return;

    const text = input.value.trim();
    input.value = '';

    // Add user message
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-message sent';
    msgDiv.innerHTML = `<div><div class="chat-bubble">${text}</div><div class="chat-time" style="text-align:right">Now</div></div>`;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;

    // Simulate reply
    setTimeout(() => {
      const replies = [
        'Got it! I\'ll take care of that.',
        'Sure, no problem at all.',
        'I\'m almost there, just a few minutes.',
        'Understood, I\'ll make sure of that.',
        'Thank you for letting me know!'
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      
      // Show typing
      const typingDiv = document.createElement('div');
      typingDiv.className = 'chat-message received';
      typingDiv.id = 'typing-indicator';
      typingDiv.innerHTML = `${UI.avatar('SP', 'sm', { verified: true })}<div class="typing-indicator"><span></span><span></span><span></span></div>`;
      container.appendChild(typingDiv);
      container.scrollTop = container.scrollHeight;

      setTimeout(() => {
        typingDiv.remove();
        const replyDiv = document.createElement('div');
        replyDiv.className = 'chat-message received';
        replyDiv.innerHTML = `${UI.avatar('SP', 'sm', { verified: true })}<div><div class="chat-bubble">${reply}</div><div class="chat-time">Now</div></div>`;
        container.appendChild(replyDiv);
        container.scrollTop = container.scrollHeight;
      }, 1500);
    }, 500);
  },

  // ---- AI Chat Assistant ----
  chatAI() {
    return `
    <div class="chat-page">
      ${UI.topBar('AI Assistant', {
        back: true,
        actions: `<span class="badge badge-primary">🤖 AI</span>`
      })}

      <!-- AI Header -->
      <div class="ai-assistant-header">
        <div class="ai-avatar">🤖</div>
        <div style="flex:1">
          <div class="font-semibold">WorkNear AI</div>
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Ask me anything about tasks, pricing, or help</div>
        </div>
        <span class="badge badge-success badge-dot">Online</span>
      </div>

      <!-- Messages -->
      <div class="chat-messages" id="ai-messages">
        <div class="chat-message received">
          <div class="ai-avatar" style="width:36px;height:36px;border-radius:var(--radius-sm);background:linear-gradient(135deg, var(--color-primary), var(--color-secondary));display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">🤖</div>
          <div>
            <div class="chat-bubble">
              Hello! I'm your WorkNear AI Assistant 🤖<br/><br/>
              I can help you with:<br/>
              • <strong>Finding helpers</strong> near you<br/>
              • <strong>Price estimates</strong> for tasks<br/>
              • <strong>Task suggestions</strong> and tips<br/>
              • <strong>Troubleshooting</strong> issues<br/><br/>
              How can I help you today?
            </div>
            <div class="chat-time">Now</div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);padding:0 var(--space-4)">
          <button class="chip" onclick="ChatPages.sendAIMessage('How much does grocery shopping cost?')">💰 Price estimate</button>
          <button class="chip" onclick="ChatPages.sendAIMessage('Find helpers near me')">📍 Find helpers</button>
          <button class="chip" onclick="ChatPages.sendAIMessage('How does verification work?')">🔒 Verification</button>
          <button class="chip" onclick="ChatPages.sendAIMessage('I need help with an emergency')">🚨 Emergency</button>
        </div>
      </div>

      <!-- Input -->
      <div class="chat-input-bar">
        <button class="btn btn-icon-sm btn-ghost" aria-label="Voice input" onclick="UI.toast('🎤 Listening...','info')">${Icons.mic}</button>
        <input class="chat-input" type="text" placeholder="Ask AI anything..." id="ai-input" onkeypress="if(event.key==='Enter')ChatPages.sendAIMessage()" />
        <button class="chat-send-btn" onclick="ChatPages.sendAIMessage()" aria-label="Send">${Icons.send}</button>
      </div>
    </div>`;
  },

  sendAIMessage(presetMessage) {
    const input = document.getElementById('ai-input');
    const container = document.getElementById('ai-messages');
    if (!container) return;

    const text = presetMessage || (input ? input.value.trim() : '');
    if (!text) return;
    if (input) input.value = '';

    // Add user message
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-message sent';
    msgDiv.innerHTML = `<div><div class="chat-bubble">${text}</div><div class="chat-time" style="text-align:right">Now</div></div>`;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;

    // Show typing
    setTimeout(() => {
      const typingDiv = document.createElement('div');
      typingDiv.className = 'chat-message received';
      typingDiv.id = 'ai-typing';
      typingDiv.innerHTML = `
        <div class="ai-avatar" style="width:36px;height:36px;border-radius:var(--radius-sm);background:linear-gradient(135deg, var(--color-primary), var(--color-secondary));display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">🤖</div>
        <div class="typing-indicator"><span></span><span></span><span></span></div>`;
      container.appendChild(typingDiv);
      container.scrollTop = container.scrollHeight;

      setTimeout(() => {
        typingDiv.remove();
        const response = this.getAIResponse(text);
        const replyDiv = document.createElement('div');
        replyDiv.className = 'chat-message received';
        replyDiv.innerHTML = `
          <div class="ai-avatar" style="width:36px;height:36px;border-radius:var(--radius-sm);background:linear-gradient(135deg, var(--color-primary), var(--color-secondary));display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">🤖</div>
          <div><div class="chat-bubble">${response}</div><div class="chat-time">Now</div></div>`;
        container.appendChild(replyDiv);
        container.scrollTop = container.scrollHeight;
      }, 1800);
    }, 300);
  },

  getAIResponse(question) {
    const q = question.toLowerCase();

    if (q.includes('price') || q.includes('cost') || q.includes('much')) {
      return `Based on our AI analysis 📊:<br/><br/>
        <strong>Grocery Shopping:</strong> ₹200 - ₹400<br/>
        <strong>Medicine Pickup:</strong> ₹150 - ₹250<br/>
        <strong>House Cleaning:</strong> ₹350 - ₹600<br/>
        <strong>Hospital Assistance:</strong> ₹400 - ₹700<br/><br/>
        Prices vary based on distance, urgency, and time. Want me to give you an exact estimate? Just post a task! 😊`;
    }

    if (q.includes('helper') || q.includes('find') || q.includes('near')) {
      return `I found <strong>5 verified helpers</strong> near your location! 📍<br/><br/>
        🏆 <strong>Mohammed Ali</strong> - 0.8 km, ⭐ 4.9<br/>
        ⭐ <strong>Suresh Patel</strong> - 1.2 km, ⭐ 4.8<br/>
        ✅ <strong>Anita Sharma</strong> - 1.8 km, ⭐ 4.9<br/><br/>
        Would you like me to help you post a task? Tap "Post Task" to get started! 🚀`;
    }

    if (q.includes('verification') || q.includes('verify') || q.includes('safe')) {
      return `Your safety is our #1 priority! 🛡️<br/><br/>
        Our verification process includes:<br/>
        ✅ <strong>Aadhaar verification</strong><br/>
        ✅ <strong>PAN card check</strong><br/>
        ✅ <strong>Police background verification</strong><br/>
        ✅ <strong>In-person interview</strong><br/>
        ✅ <strong>Selfie verification</strong><br/><br/>
        Only fully verified helpers can accept tasks. You're in safe hands! 💪`;
    }

    if (q.includes('emergency') || q.includes('sos') || q.includes('urgent')) {
      return `🚨 <strong>Emergency Help</strong><br/><br/>
        For immediate assistance:<br/>
        1. Tap the <strong>SOS button</strong> on your dashboard<br/>
        2. Call our emergency line: <strong>1800-XXX-XXXX</strong><br/>
        3. Nearby verified helpers will be alerted instantly<br/><br/>
        Your location is shared with responders in real-time. Stay safe! 🙏`;
    }

    return `Thanks for your question! 🤖<br/><br/>
      I understand you're asking about: "<em>${question}</em>"<br/><br/>
      Here's what I can help with:<br/>
      • Post a new task and find helpers<br/>
      • Get price estimates for services<br/>
      • Track your ongoing tasks<br/>
      • Manage your account settings<br/><br/>
      Would you like me to help with any of these? 😊`;
  }
};

Router.register('chat-worker', () => ChatPages.chatWorker());
Router.register('chat-ai', () => ChatPages.chatAI());

window.PageEvents = window.PageEvents || {};
window.PageEvents['chat-worker'] = () => {
  const input = document.getElementById('chat-input');
  if (input) input.addEventListener('keypress', (e) => { if (e.key === 'Enter') ChatPages.sendMessage(); });
  const msgs = document.getElementById('chat-messages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
};
window.PageEvents['chat-ai'] = () => {
  const msgs = document.getElementById('ai-messages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
};

if (typeof window !== 'undefined') {
  window.ChatPages = ChatPages;
}
