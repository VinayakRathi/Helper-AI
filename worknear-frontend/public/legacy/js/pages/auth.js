// ============================================
// WorkNear Auth Pages — with full client-side validation
// ============================================

// ---- Validation Helpers ----
const Validate = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v?.trim()),
  phone: v => /^\+?[0-9]{10,15}$/.test(v?.trim()),
  password: v => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(v),
  aadhaar: v => /^[0-9]{12}$/.test(v?.replace(/\s/g, '')),
  pan: v => /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(v?.trim().toUpperCase()),
  ifsc: v => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v?.trim().toUpperCase()),
  accountNumber: v => /^[0-9]{9,18}$/.test(v?.trim()),
  name: v => v?.trim().length >= 2 && /^[a-zA-Z\s.'-]+$/.test(v.trim()),

  /** Show inline error under a field. */
  showError(fieldId, msg) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.classList.add('input-error');
    let err = field.parentElement.querySelector('.field-error');
    if (!err) {
      err = document.createElement('div');
      err.className = 'field-error';
      field.parentElement.appendChild(err);
    }
    err.textContent = msg;
  },

  clearError(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.classList.remove('input-error');
    const err = field.parentElement.querySelector('.field-error');
    if (err) err.textContent = '';
  },

  /** Returns true if all checks pass. */
  allClear(checks) {
    return checks.every(c => c);
  },

  passwordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['', '#EF4444', '#F59E0B', '#3B82F6', '#22C55E'];
    return { score, label: labels[score] || '', color: colors[score] || '' };
  }
};

const AuthPages = {
  // ---- Welcome / Splash ----
  welcome() {
    return `
    <div class="welcome-page">
      <div class="welcome-bg-circles" aria-hidden="true">
        <div class="circle" style="width:300px;height:300px;background:var(--color-primary);top:-80px;right:-100px"></div>
        <div class="circle" style="width:200px;height:200px;background:var(--color-secondary);bottom:-60px;left:-60px"></div>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="hero-circle">🤝</div>
        <div class="orbit">
          <div class="orbit-dot">🛒</div><div class="orbit-dot">💊</div>
          <div class="orbit-dot">🧹</div><div class="orbit-dot">👨‍🍳</div>
        </div>
      </div>
      <h1 class="welcome-title">Help is <span class="highlight">Near</span><br/>With <span class="highlight">WorkNear</span></h1>
      <p class="welcome-desc">Connect with trusted, police-verified helpers for everyday tasks.</p>
      <div class="welcome-actions">
        <button class="btn btn-primary btn-lg btn-block" onclick="Router.navigate('role-select')">Get Started</button>
        <button class="btn btn-outline btn-lg btn-block" onclick="Router.navigate('login')">I already have an account</button>
      </div>
      <p style="margin-top:var(--space-8);font-size:var(--font-size-xs);color:var(--color-text-tertiary)">
        By continuing, you agree to our <a href="#">Terms</a> &amp; <a href="#">Privacy Policy</a>
      </p>
    </div>`;
  },

  // ---- Role Selection ----
  roleSelect() {
    return `
    <div class="role-page">
      ${UI.topBar('', { back: true })}
      <div style="margin-bottom:var(--space-8)">
        <h1 style="font-size:var(--font-size-2xl);margin-bottom:var(--space-2)">How would you like to use WorkNear?</h1>
        <p style="color:var(--color-text-tertiary)">Choose your role to get started</p>
      </div>
      <div class="flex flex-col gap-4 stagger-children">
        <div class="role-card" id="role-customer" onclick="AuthPages.selectRole('customer')" tabindex="0" role="radio" aria-checked="false">
          <div class="role-check"></div>
          <div class="role-icon" style="background:var(--color-primary-lightest)">👤</div>
          <div class="role-title">I need help</div>
          <div class="role-desc">Find verified helpers for grocery, medicine, cleaning and more.</div>
          <div class="role-features">${UI.chip('🛒 Grocery')} ${UI.chip('💊 Medicine')} ${UI.chip('🧹 Cleaning')}</div>
        </div>
        <div class="role-card" id="role-worker" onclick="AuthPages.selectRole('worker')" tabindex="0" role="radio" aria-checked="false">
          <div class="role-check"></div>
          <div class="role-icon" style="background:var(--color-secondary-lightest)">💼</div>
          <div class="role-title">I want to help</div>
          <div class="role-desc">Earn money helping people in your neighbourhood. Flexible hours.</div>
          <div class="role-features">${UI.chip('💰 Earn')} ${UI.chip('🕐 Flexible')} ${UI.chip('⭐ Rated')}</div>
        </div>
      </div>
      <div style="margin-top:auto;padding-top:var(--space-6)">
        <button class="btn btn-primary btn-lg btn-block" id="role-continue-btn" disabled onclick="AuthPages.continueRole()">Continue</button>
      </div>
    </div>`;
  },

  selectedRole: null,

  selectRole(role) {
    this.selectedRole = role;
    document.querySelectorAll('.role-card').forEach(c => { c.classList.remove('selected'); c.setAttribute('aria-checked','false'); });
    document.getElementById(`role-${role}`).classList.add('selected');
    document.getElementById(`role-${role}`).setAttribute('aria-checked','true');
    document.getElementById('role-continue-btn').disabled = false;
  },

  continueRole() {
    if (this.selectedRole === 'customer') Router.navigate('register');
    else Router.navigate('register-worker');
  },

  // ---- Login ----
  login() {
    return `
    <div class="auth-page">
      <div class="auth-header">
        <div class="auth-logo">WorkNear</div>
        <p class="auth-subtitle">Welcome back! Sign in to continue</p>
      </div>
      <form class="auth-form" id="login-form" onsubmit="event.preventDefault();AuthPages.handleLogin()">
        <div class="form-group">
          <label class="form-label" for="login-email">Email or Phone</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.mail}</span>
            <input class="form-input" type="text" id="login-email" placeholder="Enter email or phone"
              oninput="Validate.clearError('login-email')" autocomplete="username" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="login-password">Password</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.lock}</span>
            <input class="form-input" type="password" id="login-password" placeholder="Enter password"
              oninput="Validate.clearError('login-password')" autocomplete="current-password" />
            <button type="button" class="input-action" onclick="AuthPages.togglePassword('login-password',this)" aria-label="Toggle password visibility">${Icons.eye}</button>
          </div>
        </div>
        <div class="flex justify-between items-center">
          <label class="flex items-center gap-2" style="font-size:var(--font-size-sm)">
            <input type="checkbox" id="remember-me" style="width:18px;height:18px;accent-color:var(--color-primary)" aria-label="Remember me" />
            Remember me
          </label>
          <a href="#" onclick="event.preventDefault();Router.navigate('forgot-password')" style="font-size:var(--font-size-sm)">Forgot Password?</a>
        </div>
        <button type="submit" class="btn btn-primary btn-lg btn-block" id="login-btn">Sign In</button>
      </form>
      <div class="auth-footer">Don't have an account? <a href="#" onclick="event.preventDefault();Router.navigate('role-select')">Sign Up</a></div>
    </div>`;
  },

  handleLogin() {
    const email = document.getElementById('login-email')?.value?.trim();
    const password = document.getElementById('login-password')?.value;
    let valid = true;

    if (!email) {
      Validate.showError('login-email', 'Email or phone number is required');
      valid = false;
    } else if (!Validate.email(email) && !Validate.phone(email)) {
      Validate.showError('login-email', 'Enter a valid email address or 10-digit phone number');
      valid = false;
    }

    if (!password) {
      Validate.showError('login-password', 'Password is required');
      valid = false;
    }

    if (!valid) return;

    const btn = document.getElementById('login-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Signing in...'; }

    // Simulate login (replace with real API call)
    setTimeout(() => {
      AppState.set('currentUser', MockUsers.customer);
      AppState.set('currentRole', 'customer');
      Router.navigate('dashboard');
      UI.toast('Welcome back! 👋', 'success');
    }, 800);
  },

  // ---- Forgot Password ----
  forgotPassword() {
    return `
    <div class="auth-page">
      ${UI.topBar('', { back: true })}
      <div style="text-align:center;margin-bottom:var(--space-8)">
        <div style="font-size:64px;margin-bottom:var(--space-4)" class="animate-bounce-in">🔐</div>
        <h1 style="font-size:var(--font-size-2xl);margin-bottom:var(--space-2)">Forgot Password?</h1>
        <p style="color:var(--color-text-tertiary)">Enter your registered email to receive an OTP</p>
      </div>
      <form class="auth-form" onsubmit="event.preventDefault();AuthPages.handleForgotPassword()">
        <div class="form-group">
          <label class="form-label" for="forgot-email">Email Address</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.mail}</span>
            <input class="form-input" type="email" id="forgot-email" placeholder="Enter your registered email"
              oninput="Validate.clearError('forgot-email')" autocomplete="email" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-lg btn-block">Send OTP</button>
      </form>
      <div class="auth-footer">Remember your password? <a href="#" onclick="event.preventDefault();Router.navigate('login')">Sign In</a></div>
    </div>`;
  },

  handleForgotPassword() {
    const email = document.getElementById('forgot-email')?.value?.trim();
    if (!email || !Validate.email(email)) {
      Validate.showError('forgot-email', 'Enter a valid email address');
      return;
    }
    UI.toast('OTP sent to ' + email, 'success');
    setTimeout(() => Router.navigate('reset-password'), 1000);
  },

  // ---- Reset Password ----
  resetPassword() {
    return `
    <div class="auth-page">
      ${UI.topBar('Reset Password', { back: true })}
      <div style="text-align:center;margin-bottom:var(--space-6)">
        <div style="font-size:48px;margin-bottom:var(--space-3)">🔑</div>
        <p style="color:var(--color-text-tertiary)">Enter the OTP sent to your email and set a new password</p>
      </div>
      <form class="auth-form" onsubmit="event.preventDefault();AuthPages.handleResetPassword()">
        <div class="form-group">
          <label class="form-label">OTP (6 digits)</label>
          <div class="otp-group" role="group" aria-label="OTP input">
            ${[1,2,3,4,5,6].map(i => `<input class="otp-input" type="text" maxlength="1" inputmode="numeric" pattern="[0-9]" aria-label="Digit ${i}" />`).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="new-password">New Password</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.lock}</span>
            <input class="form-input" type="password" id="new-password" placeholder="Min 8 chars with upper, lower, number, symbol"
              oninput="AuthPages.updatePasswordStrength('new-password','pwd-strength-reset')" autocomplete="new-password" />
            <button type="button" class="input-action" onclick="AuthPages.togglePassword('new-password',this)" aria-label="Toggle">${Icons.eye}</button>
          </div>
          <div id="pwd-strength-reset" style="margin-top:4px;font-size:var(--font-size-xs)"></div>
        </div>
        <button type="submit" class="btn btn-primary btn-lg btn-block">Reset Password</button>
      </form>
    </div>`;
  },

  handleResetPassword() {
    const inputs = document.querySelectorAll('.otp-input');
    const otp = Array.from(inputs).map(i => i.value).join('');
    const newPwd = document.getElementById('new-password')?.value;
    let valid = true;

    if (otp.length < 6) { UI.toast('Please enter all 6 OTP digits', 'warning'); valid = false; }
    if (!newPwd || !Validate.password(newPwd)) {
      Validate.showError('new-password', 'Password needs 8+ chars with uppercase, lowercase, number and symbol');
      valid = false;
    }
    if (!valid) return;

    UI.toast('Password reset successfully!', 'success');
    setTimeout(() => Router.navigate('login'), 1200);
  },

  // ---- Register (Customer) ----
  register() {
    return `
    <div class="auth-page">
      ${UI.topBar('', { back: true })}
      <div style="margin-bottom:var(--space-6)">
        <h1 style="font-size:var(--font-size-2xl);margin-bottom:var(--space-2)">Create Account</h1>
        <p style="color:var(--color-text-tertiary)">Join WorkNear as a customer</p>
      </div>
      <form class="auth-form" id="register-form" onsubmit="event.preventDefault();AuthPages.handleRegister()">
        <div class="form-group">
          <label class="form-label" for="reg-name">Full Name</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.user}</span>
            <input class="form-input" type="text" id="reg-name" placeholder="Enter your full name"
              oninput="Validate.clearError('reg-name')" autocomplete="name" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="reg-phone">Mobile Number</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.phone}</span>
            <input class="form-input" type="tel" id="reg-phone" placeholder="+91XXXXXXXXXX"
              oninput="Validate.clearError('reg-phone')" autocomplete="tel" maxlength="15" />
          </div>
          <div class="form-hint">10-15 digit mobile number</div>
        </div>
        <div class="form-group">
          <label class="form-label" for="reg-email">Email</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.mail}</span>
            <input class="form-input" type="email" id="reg-email" placeholder="your@email.com"
              oninput="Validate.clearError('reg-email')" autocomplete="email" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="reg-password">Password</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.lock}</span>
            <input class="form-input" type="password" id="reg-password" placeholder="Min 8 chars, mixed case + symbol"
              oninput="Validate.clearError('reg-password');AuthPages.updatePasswordStrength('reg-password','pwd-strength-reg')"
              autocomplete="new-password" />
            <button type="button" class="input-action" onclick="AuthPages.togglePassword('reg-password',this)" aria-label="Toggle password visibility">${Icons.eye}</button>
          </div>
          <div id="pwd-strength-reg" style="margin-top:4px;font-size:var(--font-size-xs)"></div>
          <div class="form-hint">Uppercase, lowercase, number and symbol required</div>
        </div>
        <button type="submit" class="btn btn-primary btn-lg btn-block" id="reg-btn">Create Account</button>
      </form>
      <div class="auth-footer">Already have an account? <a href="#" onclick="event.preventDefault();Router.navigate('login')">Sign In</a></div>
    </div>`;
  },

  handleRegister() {
    const name = document.getElementById('reg-name')?.value?.trim();
    const phone = document.getElementById('reg-phone')?.value?.trim();
    const email = document.getElementById('reg-email')?.value?.trim();
    const password = document.getElementById('reg-password')?.value;
    let valid = true;

    if (!name || !Validate.name(name)) {
      Validate.showError('reg-name', 'Name must be at least 2 characters (letters only)');
      valid = false;
    }
    if (!phone || !Validate.phone(phone)) {
      Validate.showError('reg-phone', 'Enter a valid 10-15 digit mobile number');
      valid = false;
    }
    if (!email || !Validate.email(email)) {
      Validate.showError('reg-email', 'Enter a valid email address');
      valid = false;
    }
    if (!password || !Validate.password(password)) {
      Validate.showError('reg-password', 'Password must be 8+ chars with uppercase, lowercase, number and symbol (@$!%*?&)');
      valid = false;
    }
    if (!valid) return;

    const btn = document.getElementById('reg-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Creating account...'; }
    Router.navigate('otp');
  },

  // ---- Register Worker (Multi-step) ----
  workerData: {},
  currentWorkerStep: 1,

  registerWorker() {
    return `
    <div class="auth-page" style="padding-bottom:var(--space-8)">
      ${UI.topBar('Worker Registration', { back: true })}
      <div class="steps">
        <div class="step-dot active" id="step-dot-1"></div>
        <div class="step-dot" id="step-dot-2"></div>
        <div class="step-dot" id="step-dot-3"></div>
        <div class="step-dot" id="step-dot-4"></div>
      </div>
      <div id="worker-reg-step">${this.workerStep1()}</div>
    </div>`;
  },

  workerStep1() {
    return `
    <div class="task-form-step">
      <div class="step-header">
        <div class="step-number">1</div>
        <div class="step-info"><div class="step-title">Personal Details</div><div class="step-desc">Basic information about you</div></div>
      </div>
      <div class="flex flex-col gap-4">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input class="form-input" type="text" id="w-name" placeholder="Enter your full name" oninput="Validate.clearError('w-name')" autocomplete="name" />
        </div>
        <div class="form-group">
          <label class="form-label">Mobile Number</label>
          <input class="form-input" type="tel" id="w-phone" placeholder="+91XXXXXXXXXX" oninput="Validate.clearError('w-phone')" maxlength="15" />
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" type="email" id="w-email" placeholder="your@email.com" oninput="Validate.clearError('w-email')" />
        </div>
        <div class="form-group">
          <label class="form-label">Full Address</label>
          <textarea class="form-input form-textarea" id="w-address" placeholder="Enter your complete address" style="min-height:80px" oninput="Validate.clearError('w-address')"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">${Icons.lock}</span>
            <input class="form-input" type="password" id="w-password" placeholder="Min 8 chars with mixed case + symbol"
              oninput="Validate.clearError('w-password');AuthPages.updatePasswordStrength('w-password','w-pwd-strength')" autocomplete="new-password" />
            <button type="button" class="input-action" onclick="AuthPages.togglePassword('w-password',this)" aria-label="Toggle">${Icons.eye}</button>
          </div>
          <div id="w-pwd-strength" style="margin-top:4px;font-size:var(--font-size-xs)"></div>
        </div>
        <button class="btn btn-primary btn-lg btn-block" onclick="AuthPages.validateAndNextStep(1)">Continue</button>
      </div>
    </div>`;
  },

  workerStep2() {
    return `
    <div class="task-form-step">
      <div class="step-header">
        <div class="step-number">2</div>
        <div class="step-info"><div class="step-title">Documents & Verification</div><div class="step-desc">Upload required KYC documents</div></div>
      </div>
      <div class="flex flex-col gap-4">
        <div class="form-group">
          <label class="form-label">Aadhaar Number <span style="color:var(--color-error)">*</span></label>
          <input class="form-input" type="text" id="w-aadhaar" placeholder="12-digit Aadhaar number" maxlength="12"
            inputmode="numeric" oninput="this.value=this.value.replace(/\D/g,'');Validate.clearError('w-aadhaar')" />
          <div class="form-hint">Exactly 12 digits, no spaces</div>
        </div>
        <div class="form-group">
          <label class="form-label">PAN Number <span style="color:var(--color-error)">*</span></label>
          <input class="form-input" type="text" id="w-pan" placeholder="e.g. ABCDE1234F" maxlength="10"
            oninput="this.value=this.value.toUpperCase();Validate.clearError('w-pan')" style="text-transform:uppercase" />
          <div class="form-hint">Format: 5 letters, 4 digits, 1 letter (ABCDE1234F)</div>
        </div>
        ${UI.fileUpload('upload-police', '📋 Police Verification Certificate', 'PDF or Image, max 10MB')}
        <div id="police-file-error" class="field-error"></div>
        ${UI.fileUpload('upload-selfie', '📸 Selfie for Verification', 'Clear face photo, JPG/PNG/WEBP, max 5MB')}
        <div id="selfie-file-error" class="field-error"></div>
        <div class="card card-bordered mt-2" style="padding:var(--space-3)">
          <div class="flex items-center gap-2">
            <span style="font-size:20px">🔒</span>
            <div>
              <div style="font-size:var(--font-size-sm);font-weight:600">Your documents are safe</div>
              <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Encrypted & stored securely. Only used for verification.</div>
            </div>
          </div>
        </div>
        <div class="flex gap-3 mt-2">
          <button class="btn btn-outline btn-lg" style="flex:1" onclick="AuthPages.nextWorkerStep(1)">Back</button>
          <button class="btn btn-primary btn-lg" style="flex:2" onclick="AuthPages.validateAndNextStep(2)">Continue</button>
        </div>
      </div>
    </div>`;
  },

  workerStep3() {
    const skillOptions = ['Grocery Shopping','Medicine Pickup','House Cleaning','Cooking','Hospital Assistance','Bill Payment','Queue Standing','Pet Walking','Luggage Moving','Document Delivery','Elderly Care'];
    const langOptions = ['Hindi','English','Kannada','Tamil','Telugu','Malayalam','Marathi','Bengali','Gujarati','Urdu'];
    return `
    <div class="task-form-step">
      <div class="step-header">
        <div class="step-number">3</div>
        <div class="step-info"><div class="step-title">Skills & Availability</div><div class="step-desc">What services can you offer?</div></div>
      </div>
      <div class="flex flex-col gap-4">
        <div class="form-group">
          <label class="form-label">Select Your Skills <span style="color:var(--color-error)">*</span></label>
          <div id="skills-error" class="field-error"></div>
          <div class="flex" style="flex-wrap:wrap;gap:var(--space-2)" id="skills-container">
            ${skillOptions.map(s => `<button type="button" class="chip" onclick="this.classList.toggle('active')" data-skill="${s}">${s}</button>`).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Languages You Speak <span style="color:var(--color-error)">*</span></label>
          <div id="langs-error" class="field-error"></div>
          <div class="flex" style="flex-wrap:wrap;gap:var(--space-2)" id="langs-container">
            ${langOptions.map(l => `<button type="button" class="chip" onclick="this.classList.toggle('active')" data-lang="${l}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Experience <span style="color:var(--color-error)">*</span></label>
          <select class="form-input form-select" id="w-experience">
            <option value="">Select experience</option>
            <option>Less than 1 year</option><option>1-2 years</option>
            <option>2-5 years</option><option>5+ years</option>
          </select>
          <div id="exp-error" class="field-error"></div>
        </div>
        <div class="form-group">
          <label class="form-label">Availability</label>
          <div class="grid grid-3 gap-2" id="avail-container">
            <button type="button" class="chip" onclick="this.classList.toggle('active')">Morning</button>
            <button type="button" class="chip" onclick="this.classList.toggle('active')">Afternoon</button>
            <button type="button" class="chip" onclick="this.classList.toggle('active')">Evening</button>
          </div>
        </div>
        <div class="flex gap-3 mt-2">
          <button class="btn btn-outline btn-lg" style="flex:1" onclick="AuthPages.nextWorkerStep(2)">Back</button>
          <button class="btn btn-primary btn-lg" style="flex:2" onclick="AuthPages.validateAndNextStep(3)">Continue</button>
        </div>
      </div>
    </div>`;
  },

  workerStep4() {
    return `
    <div class="task-form-step">
      <div class="step-header">
        <div class="step-number">4</div>
        <div class="step-info"><div class="step-title">Bank Details</div><div class="step-desc">For receiving payments</div></div>
      </div>
      <div class="flex flex-col gap-4">
        <div class="form-group">
          <label class="form-label">Bank Name <span style="color:var(--color-error)">*</span></label>
          <select class="form-input form-select" id="w-bank">
            <option value="">Select your bank</option>
            <option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option>
            <option>Axis Bank</option><option>Punjab National Bank</option><option>Bank of Baroda</option>
            <option>Kotak Mahindra Bank</option><option>Other</option>
          </select>
          <div id="bank-error" class="field-error"></div>
        </div>
        <div class="form-group">
          <label class="form-label">Account Number <span style="color:var(--color-error)">*</span></label>
          <input class="form-input" type="text" id="w-account" placeholder="9-18 digit account number"
            oninput="this.value=this.value.replace(/\D/g,'');Validate.clearError('w-account')" maxlength="18" />
        </div>
        <div class="form-group">
          <label class="form-label">Confirm Account Number <span style="color:var(--color-error)">*</span></label>
          <input class="form-input" type="text" id="w-account-confirm" placeholder="Re-enter account number"
            oninput="this.value=this.value.replace(/\D/g,'');Validate.clearError('w-account-confirm')" maxlength="18" />
        </div>
        <div class="form-group">
          <label class="form-label">IFSC Code <span style="color:var(--color-error)">*</span></label>
          <input class="form-input" type="text" id="w-ifsc" placeholder="e.g. SBIN0001234"
            oninput="this.value=this.value.toUpperCase();Validate.clearError('w-ifsc')" maxlength="11" style="text-transform:uppercase" />
          <div class="form-hint">Format: 4 letters, 0, 6 alphanumeric chars</div>
        </div>
        <div class="form-group">
          <label class="form-label">UPI ID (Optional)</label>
          <input class="form-input" type="text" id="w-upi" placeholder="yourname@upi" />
        </div>
        <div class="card card-bordered" style="padding:var(--space-3)">
          <div class="flex items-center gap-2">
            <span style="font-size:20px">🏦</span>
            <div>
              <div style="font-size:var(--font-size-sm);font-weight:600">Secure Banking</div>
              <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary)">Bank details are encrypted. Payments via RBI regulated gateway.</div>
            </div>
          </div>
        </div>
        <div class="flex gap-3 mt-2">
          <button class="btn btn-outline btn-lg" style="flex:1" onclick="AuthPages.nextWorkerStep(3)">Back</button>
          <button class="btn btn-gradient btn-lg" style="flex:2" onclick="AuthPages.validateAndNextStep(4)">Submit Application</button>
        </div>
      </div>
    </div>`;
  },

  /** Validate current step before advancing. */
  validateAndNextStep(step) {
    let valid = true;

    if (step === 1) {
      const name = document.getElementById('w-name')?.value?.trim();
      const phone = document.getElementById('w-phone')?.value?.trim();
      const email = document.getElementById('w-email')?.value?.trim();
      const address = document.getElementById('w-address')?.value?.trim();
      const password = document.getElementById('w-password')?.value;

      if (!name || !Validate.name(name)) { Validate.showError('w-name', 'Name must be 2+ letters only'); valid = false; }
      if (!phone || !Validate.phone(phone)) { Validate.showError('w-phone', 'Enter a valid 10-15 digit mobile number'); valid = false; }
      if (!email || !Validate.email(email)) { Validate.showError('w-email', 'Enter a valid email address'); valid = false; }
      if (!address || address.length < 10) { Validate.showError('w-address', 'Enter your full address (at least 10 characters)'); valid = false; }
      if (!password || !Validate.password(password)) {
        Validate.showError('w-password', 'Password needs 8+ chars: uppercase, lowercase, number, symbol'); valid = false;
      }
      if (valid) this.nextWorkerStep(2);

    } else if (step === 2) {
      const aadhaar = document.getElementById('w-aadhaar')?.value?.replace(/\s/g, '');
      const pan = document.getElementById('w-pan')?.value?.trim().toUpperCase();

      if (!aadhaar || !Validate.aadhaar(aadhaar)) { Validate.showError('w-aadhaar', 'Aadhaar must be exactly 12 digits'); valid = false; }
      if (!pan || !Validate.pan(pan)) { Validate.showError('w-pan', 'PAN must be in format ABCDE1234F'); valid = false; }

      // File validation
      const policeFile = document.getElementById('upload-police')?.files?.[0];
      const selfieFile = document.getElementById('upload-selfie')?.files?.[0];
      const allowedTypes = ['image/jpeg','image/png','image/webp','application/pdf'];
      const maxSize = 10 * 1024 * 1024;

      if (policeFile) {
        if (!allowedTypes.includes(policeFile.type)) {
          document.getElementById('police-file-error').textContent = 'Only JPG, PNG, WEBP, or PDF allowed'; valid = false;
        } else if (policeFile.size > maxSize) {
          document.getElementById('police-file-error').textContent = 'File must be under 10MB'; valid = false;
        }
      }
      if (selfieFile) {
        const imageTypes = ['image/jpeg','image/png','image/webp'];
        if (!imageTypes.includes(selfieFile.type)) {
          document.getElementById('selfie-file-error').textContent = 'Selfie must be JPG, PNG, or WEBP'; valid = false;
        } else if (selfieFile.size > 5 * 1024 * 1024) {
          document.getElementById('selfie-file-error').textContent = 'Selfie must be under 5MB'; valid = false;
        }
      }
      if (valid) this.nextWorkerStep(3);

    } else if (step === 3) {
      const skills = Array.from(document.querySelectorAll('#skills-container .chip.active'));
      const langs = Array.from(document.querySelectorAll('#langs-container .chip.active'));
      const exp = document.getElementById('w-experience')?.value;

      if (skills.length === 0) { document.getElementById('skills-error').textContent = 'Select at least one skill'; valid = false; }
      if (langs.length === 0) { document.getElementById('langs-error').textContent = 'Select at least one language'; valid = false; }
      if (!exp) { document.getElementById('exp-error').textContent = 'Please select your experience level'; valid = false; }
      if (valid) this.nextWorkerStep(4);

    } else if (step === 4) {
      const bank = document.getElementById('w-bank')?.value;
      const account = document.getElementById('w-account')?.value?.trim();
      const confirm = document.getElementById('w-account-confirm')?.value?.trim();
      const ifsc = document.getElementById('w-ifsc')?.value?.trim().toUpperCase();

      if (!bank) { document.getElementById('bank-error').textContent = 'Please select a bank'; valid = false; }
      if (!account || !Validate.accountNumber(account)) { Validate.showError('w-account', 'Account number must be 9-18 digits'); valid = false; }
      if (account !== confirm) { Validate.showError('w-account-confirm', 'Account numbers do not match'); valid = false; }
      if (!ifsc || !Validate.ifsc(ifsc)) { Validate.showError('w-ifsc', 'IFSC must be in format ABCD0123456'); valid = false; }

      if (valid) {
        UI.toast('Application submitted! Pending admin verification.', 'success');
        setTimeout(() => Router.navigate('otp'), 800);
      }
    }
  },

  nextWorkerStep(step) {
    this.currentWorkerStep = step;
    const container = document.getElementById('worker-reg-step');
    if (!container) return;
    container.style.opacity = '0';
    container.style.transform = 'translateX(20px)';
    setTimeout(() => {
      const steps = [null, this.workerStep1, this.workerStep2, this.workerStep3, this.workerStep4];
      container.innerHTML = steps[step].call(this);
      for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById(`step-dot-${i}`);
        if (dot) {
          dot.className = 'step-dot';
          if (i < step) dot.classList.add('completed');
          if (i === step) dot.classList.add('active');
        }
      }
      container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      container.style.opacity = '1';
      container.style.transform = 'translateX(0)';
    }, 200);
  },

  // ---- OTP Verification ----
  otp() {
    return `
    <div class="auth-page" style="justify-content:center">
      <div class="text-center mb-8">
        <div style="font-size:64px;margin-bottom:var(--space-4)" class="animate-bounce-in">📱</div>
        <h1 style="font-size:var(--font-size-2xl);margin-bottom:var(--space-2)">Verify Your Number</h1>
        <p style="color:var(--color-text-tertiary);font-size:var(--font-size-sm)">We sent a 6-digit code to your registered number</p>
      </div>
      <div class="otp-group mb-6" role="group" aria-label="OTP input">
        ${[1,2,3,4,5,6].map(i => `<input class="otp-input" type="text" maxlength="1" inputmode="numeric" pattern="[0-9]" aria-label="Digit ${i}" ${i===1?'autofocus':''} />`).join('')}
      </div>
      <div id="otp-error" class="field-error text-center mb-4"></div>
      <button class="btn btn-primary btn-lg btn-block mb-4" onclick="AuthPages.verifyOtp()">Verify &amp; Continue</button>
      <p class="text-center" style="font-size:var(--font-size-sm);color:var(--color-text-tertiary)">
        Didn't receive code? <a href="#" onclick="event.preventDefault();AuthPages.resendOtp()" id="resend-link">Resend in <span id="resend-timer">30s</span></a>
      </p>
    </div>`;
  },

  verifyOtp() {
    const inputs = document.querySelectorAll('.otp-input');
    const otp = Array.from(inputs).map(i => i.value).join('');
    const errEl = document.getElementById('otp-error');
    if (otp.length < 6) {
      if (errEl) errEl.textContent = 'Please enter all 6 digits';
      return;
    }
    if (!/^[0-9]{6}$/.test(otp)) {
      if (errEl) errEl.textContent = 'OTP must be 6 numeric digits';
      return;
    }
    if (errEl) errEl.textContent = '';
    UI.toast('Verifying...', 'info');
    setTimeout(() => {
      AppState.set('currentUser', MockUsers.customer);
      AppState.set('currentRole', 'customer');
      Router.navigate('dashboard');
      UI.toast('Account created successfully! 🎉', 'success');
    }, 1000);
  },

  resendOtp() {
    UI.toast('New OTP sent!', 'success');
    // Restart countdown
    let seconds = 30;
    const timerEl = document.getElementById('resend-timer');
    const link = document.getElementById('resend-link');
    if (timerEl) timerEl.textContent = `${seconds}s`;
    if (link) link.innerHTML = `Resend in <span id="resend-timer">${seconds}s</span>`;
    const interval = setInterval(() => {
      seconds--;
      const el = document.getElementById('resend-timer');
      if (el) el.textContent = `${seconds}s`;
      if (seconds <= 0) {
        clearInterval(interval);
        const l = document.getElementById('resend-link');
        if (l) l.innerHTML = '<strong>Resend OTP</strong>';
      }
    }, 1000);
  },

  // ---- Password strength indicator ----
  updatePasswordStrength(inputId, indicatorId) {
    const val = document.getElementById(inputId)?.value || '';
    const el = document.getElementById(indicatorId);
    if (!el) return;
    if (!val) { el.textContent = ''; return; }
    const s = Validate.passwordStrength(val);
    el.innerHTML = `<span style="color:${s.color};font-weight:600">${s.label}</span> password`;
  },

  // ---- Shared helpers ----
  togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.innerHTML = Icons.eyeOff;
      btn.setAttribute('aria-label', 'Hide password');
    } else {
      input.type = 'password';
      btn.innerHTML = Icons.eye;
      btn.setAttribute('aria-label', 'Show password');
    }
  },

  initOtpInputs() {
    const inputs = document.querySelectorAll('.otp-input');
    inputs.forEach((input, i) => {
      input.addEventListener('input', e => {
        e.target.value = e.target.value.replace(/\D/g, '');
        if (e.target.value) {
          e.target.classList.add('filled');
          if (i < inputs.length - 1) inputs[i + 1].focus();
        }
      });
      input.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !e.target.value && i > 0) {
          inputs[i - 1].focus();
          inputs[i - 1].classList.remove('filled');
        }
      });
      input.addEventListener('paste', e => {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g,'').slice(0, 6);
        paste.split('').forEach((char, j) => {
          if (inputs[j]) { inputs[j].value = char; inputs[j].classList.add('filled'); }
        });
        const last = inputs[Math.min(paste.length, inputs.length - 1)];
        if (last) last.focus();
      });
    });
    // OTP resend countdown
    let seconds = 30;
    const timer = setInterval(() => {
      seconds--;
      const el = document.getElementById('resend-timer');
      if (el) el.textContent = `${seconds}s`;
      if (seconds <= 0) {
        clearInterval(timer);
        const link = document.getElementById('resend-link');
        if (link) link.innerHTML = '<strong onclick="AuthPages.resendOtp()">Resend OTP</strong>';
      }
    }, 1000);
  }
};

// ---- Route Registration ----
Router.register('welcome', () => AuthPages.welcome());
Router.register('role-select', () => AuthPages.roleSelect());
Router.register('login', () => AuthPages.login());
Router.register('register', () => AuthPages.register());
Router.register('register-worker', () => AuthPages.registerWorker());
Router.register('otp', () => AuthPages.otp());
Router.register('forgot-password', () => AuthPages.forgotPassword());
Router.register('reset-password', () => AuthPages.resetPassword());

// ---- Page Event Bindings ----
window.PageEvents = window.PageEvents || {};
window.PageEvents['otp'] = () => AuthPages.initOtpInputs();
window.PageEvents['reset-password'] = () => AuthPages.initOtpInputs();

if (typeof window !== 'undefined') {
  window.AuthPages = AuthPages;
  window.Validate = Validate;
}
