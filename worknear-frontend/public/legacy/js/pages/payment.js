// ============================================
// WorkNear Payment Pages
// ============================================

const PaymentPages = {
  selectedMethod: 'upi',

  payment() {
    return `
    <div class="page-content payment-page">
      ${UI.topBar('Payment', { back: true })}

      <!-- Amount -->
      <div class="payment-amount">
        <div class="amount-label">Total Amount</div>
        <div class="amount-value">₹350</div>
        <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary);margin-top:var(--space-1)">
          Grocery Shopping • Suresh Patel
        </div>
      </div>

      <!-- Breakdown -->
      <div class="card mb-6" style="padding:var(--space-4)">
        <div class="invoice-row">
          <span>Service Charge</span><span>₹300</span>
        </div>
        <div class="invoice-row">
          <span>Platform Fee</span><span>₹30</span>
        </div>
        <div class="invoice-row">
          <span>GST (18%)</span><span>₹20</span>
        </div>
        <div class="invoice-row" style="border-top:1px dashed var(--color-border);color:var(--color-success)">
          <span>Discount</span><span>-₹0</span>
        </div>
        <div class="invoice-row total">
          <span>Total</span><span>₹350</span>
        </div>
      </div>

      <!-- Payment Methods -->
      ${UI.sectionHeader('Payment Method')}
      <div class="payment-methods mb-6">
        <div class="payment-method selected" onclick="PaymentPages.selectMethod('upi', this)" role="radio" aria-checked="true">
          <div class="method-icon" style="background:#EDE9FE">📱</div>
          <div style="flex:1">
            <div class="method-name">UPI</div>
            <div class="method-desc">GPay, PhonePe, Paytm</div>
          </div>
          <div class="method-radio"></div>
        </div>
        <div class="payment-method" onclick="PaymentPages.selectMethod('card', this)" role="radio" aria-checked="false">
          <div class="method-icon" style="background:#DBEAFE">💳</div>
          <div style="flex:1">
            <div class="method-name">Credit / Debit Card</div>
            <div class="method-desc">Visa, Mastercard, Rupay</div>
          </div>
          <div class="method-radio"></div>
        </div>
        <div class="payment-method" onclick="PaymentPages.selectMethod('netbanking', this)" role="radio" aria-checked="false">
          <div class="method-icon" style="background:#DCFCE7">🏦</div>
          <div style="flex:1">
            <div class="method-name">Net Banking</div>
            <div class="method-desc">All major banks</div>
          </div>
          <div class="method-radio"></div>
        </div>
        <div class="payment-method" onclick="PaymentPages.selectMethod('wallet', this)" role="radio" aria-checked="false">
          <div class="method-icon" style="background:#FEF3C7">👝</div>
          <div style="flex:1">
            <div class="method-name">WorkNear Wallet</div>
            <div class="method-desc">Balance: ₹2,450</div>
          </div>
          <div class="method-radio"></div>
        </div>
        <div class="payment-method" onclick="PaymentPages.selectMethod('cash', this)" role="radio" aria-checked="false">
          <div class="method-icon" style="background:#FFEDD5">💵</div>
          <div style="flex:1">
            <div class="method-name">Cash</div>
            <div class="method-desc">Pay directly to worker</div>
          </div>
          <div class="method-radio"></div>
        </div>
      </div>

      <!-- Promo Code -->
      <div class="card mb-6" style="padding:var(--space-3)">
        <div class="flex items-center gap-3">
          <span style="font-size:20px">🏷️</span>
          <input class="form-input" style="border:none;background:transparent;padding:0;min-height:auto" placeholder="Enter promo code" />
          <button class="btn btn-primary btn-sm">Apply</button>
        </div>
      </div>

      <button class="btn btn-gradient btn-lg btn-block" onclick="PaymentPages.processPayment()">
        Pay ₹350
      </button>

      <div class="text-center mt-4" style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">
        🔒 Secured by 256-bit SSL encryption
      </div>
    </div>`;
  },

  selectMethod(method, el) {
    this.selectedMethod = method;
    document.querySelectorAll('.payment-method').forEach(m => {
      m.classList.remove('selected');
      m.setAttribute('aria-checked', 'false');
    });
    el.classList.add('selected');
    el.setAttribute('aria-checked', 'true');
  },

  processPayment() {
    // Show loading
    const overlay = UI.modal(`
      <div style="text-align:center;padding:var(--space-8)">
        <div class="loader" style="margin:0 auto var(--space-4)"></div>
        <div class="font-semibold">Processing Payment...</div>
        <p style="font-size:var(--font-size-sm);color:var(--color-text-tertiary);margin-top:var(--space-2)">Please wait, do not close this page</p>
      </div>
    `, { center: true });

    setTimeout(() => {
      overlay.remove();
      Router.navigate('payment-success');
    }, 2000);
  },

  // ---- Payment Success ----
  paymentSuccess() {
    return `
    <div class="auth-page" style="justify-content:center;align-items:center;background:var(--color-bg)">
      <div class="success-animation">
        <div class="success-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" class="check-path"/>
          </svg>
        </div>
        <div>
          <h2 style="font-size:var(--font-size-2xl);margin-bottom:var(--space-2)">Payment Successful!</h2>
          <p style="color:var(--color-text-tertiary)">₹350 paid successfully</p>
        </div>
      </div>

      <!-- Invoice -->
      <div class="card w-full" style="padding:var(--space-5);max-width:380px;margin-bottom:var(--space-6)">
        <div class="text-center mb-4">
          <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Transaction ID</div>
          <div class="font-semibold" style="font-size:var(--font-size-sm)">#WN-2024-78432</div>
        </div>
        <div class="divider"></div>
        <div class="invoice-row"><span>Service</span><span>Grocery Shopping</span></div>
        <div class="invoice-row"><span>Worker</span><span>Suresh Patel</span></div>
        <div class="invoice-row"><span>Date</span><span>${new Date().toLocaleDateString('en-IN')}</span></div>
        <div class="invoice-row"><span>Method</span><span>UPI</span></div>
        <div class="invoice-row total"><span>Amount Paid</span><span>₹350</span></div>
      </div>

      <!-- Rating -->
      <div class="card w-full" style="padding:var(--space-5);max-width:380px;text-align:center;margin-bottom:var(--space-6)">
        <div class="font-semibold mb-2">Rate your experience</div>
        <div class="star-rating" style="justify-content:center;font-size:32px;gap:8px">
          ${[1,2,3,4,5].map(i => `
            <span class="star ${i <= 4 ? 'filled' : ''}" style="font-size:32px;cursor:pointer" onclick="PaymentPages.setRating(${i})">
              ${i <= 4 ? '★' : '☆'}
            </span>
          `).join('')}
        </div>
        <textarea class="form-input form-textarea mt-3" placeholder="Write a review (optional)" style="min-height:60px"></textarea>
      </div>

      <div style="width:100%;max-width:380px">
        <button class="btn btn-primary btn-lg btn-block mb-3" onclick="Router.navigate('dashboard')">Back to Home</button>
        <button class="btn btn-outline btn-lg btn-block" onclick="UI.toast('Invoice downloaded!','success')">📥 Download Invoice</button>
      </div>
    </div>`;
  },

  setRating(stars) {
    document.querySelectorAll('.star-rating .star').forEach((star, i) => {
      star.innerHTML = i < stars ? '★' : '☆';
      star.classList.toggle('filled', i < stars);
    });
    UI.toast(`${stars} star${stars > 1 ? 's' : ''} - Thank you! ⭐`, 'success');
  }
};

Router.register('payment', () => PaymentPages.payment());
Router.register('payment-success', () => PaymentPages.paymentSuccess());

if (typeof window !== 'undefined') {
  window.PaymentPages = PaymentPages;
}
