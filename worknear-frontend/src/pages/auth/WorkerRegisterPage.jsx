/**
 * WorkerRegisterPage — Production-ready 4-step worker registration
 * Stack: React + MUI + React Hook Form + Zod + Axios
 * Steps: 1) Personal Info  2) Documents  3) Skills & Languages  4) Bank Details
 */
import React, { useState, useRef, useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box, Card, CardContent, Typography, TextField, Button, Alert,
  LinearProgress, InputAdornment, IconButton, Chip, CircularProgress,
  MenuItem, Tooltip, Divider
} from '@mui/material';
import {
  Visibility, VisibilityOff, CheckCircle, Cancel, CloudUpload,
  VerifiedUser, Phone, Email, Lock, Person, Home, AccountBalance,
  AutoFixHigh
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// ─── Constants ────────────────────────────────────────────────────────────────
const STEPS = ['Personal Info', 'Documents', 'Skills & Languages', 'Bank Details'];

const SKILLS = [
  'Electrician','Plumber','Cook','Driver','Cleaner','Mechanic',
  'Painter','Carpenter','AC Repair','Gardener','Baby Care','Elder Care',
  'Security Guard','Delivery','Grocery Shopping','Laundry','IT Support',
];

const LANGUAGES = [
  'English','Hindi','Marathi','Tamil','Telugu','Kannada','Gujarati','Punjabi','Others',
];

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa',
  'Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala',
  'Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland',
  'Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura',
  'Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Jammu & Kashmir',
  'Ladakh','Puducherry','Chandigarh',
];

const DOCS = [
  { key: 'profilePhoto',       label: 'Profile Photo',                    required: true  },
  { key: 'aadhaarFront',       label: 'Aadhaar Front',                    required: true  },
  { key: 'aadhaarBack',        label: 'Aadhaar Back',                     required: true  },
  { key: 'panCard',            label: 'PAN Card',                         required: true  },
  { key: 'policeVerification', label: 'Police Verification Certificate',  required: true  },
  { key: 'bankPassbook',       label: 'Bank Passbook / Cancelled Cheque', required: true  },
];

// ─── Zod Schemas per step ─────────────────────────────────────────────────────
const step1Schema = z.object({
  fullName: z.string()
    .min(3, 'Enter a valid full name')
    .max(50, 'Name must be under 50 characters')
    .regex(/^[A-Za-z ]{3,50}$/, 'Only letters and spaces allowed'),
  phone: z.string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'),
  password: z.string()
    .min(8, 'Minimum 8 characters')
    .max(16, 'Maximum 16 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,16}$/,
      'Must include uppercase, lowercase, number, special character'),
  confirmPassword: z.string(),
  houseNumber: z.string().min(1, 'House number is required'),
  street: z.string().min(1, 'Street is required'),
  area: z.string().min(1, 'Area is required'),
  landmark: z.string().optional(),
  city: z.string().regex(/^[A-Za-z ]+$/, 'City must contain only letters'),
  district: z.string().min(1, 'District is required'),
  state: z.string().min(1, 'Select a state'),
  pinCode: z.string().regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit PIN code'),
  aadhaarNumber: z.string().regex(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits'),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/, 'PAN format: ABCDE1234F'),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

const step4Schema = z.object({
  accountHolderName: z.string()
    .regex(/^[A-Za-z ]+$/, 'Only letters allowed'),
  accountNumber: z.string()
    .regex(/^\d{9,18}$/, 'Account number must be 9–18 digits'),
  confirmAccountNumber: z.string(),
  ifscCode: z.string()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Format: SBIN0001234'),
  upiId: z.string()
    .regex(/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/, 'Invalid UPI ID')
    .optional().or(z.literal('')),
}).refine(d => d.accountNumber === d.confirmAccountNumber, {
  message: 'Account numbers do not match',
  path: ['confirmAccountNumber'],
});

// ─── Helper: password strength checker ───────────────────────────────────────
function pwChecks(pw = '') {
  return {
    len:     pw.length >= 8 && pw.length <= 16,
    upper:   /[A-Z]/.test(pw),
    lower:   /[a-z]/.test(pw),
    number:  /\d/.test(pw),
    special: /[@$!%*?&]/.test(pw),
  };
}

// ─── Sub-component: Step Progress Bar ────────────────────────────────────────
function StepBar({ active }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        {STEPS.map((s, i) => (
          <Box key={s} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <Box sx={{
              width: 32, height: 32, borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              background: i <= active
                ? 'linear-gradient(135deg, #2563EB, #14B8A6)'
                : 'rgba(0,0,0,0.08)',
              color: i <= active ? '#fff' : '#94a3b8',
              fontWeight: 700, fontSize: 13, mb: 0.5,
              boxShadow: i === active ? '0 0 0 3px rgba(37,99,235,0.25)' : 'none',
              transition: 'all 0.3s',
            }}>
              {i < active ? '✓' : i + 1}
            </Box>
            <Typography variant="caption" sx={{
              color: i <= active ? '#2563EB' : '#94a3b8',
              fontWeight: i === active ? 700 : 400,
              fontSize: 10, textAlign: 'center',
              display: { xs: i === active ? 'block' : 'none', sm: 'block' },
            }}>{s}</Typography>
          </Box>
        ))}
      </Box>
      <LinearProgress
        variant="determinate"
        value={(active / (STEPS.length - 1)) * 100}
        sx={{
          height: 4, borderRadius: 2,
          bgcolor: 'rgba(0,0,0,0.06)',
          '& .MuiLinearProgress-bar': {
            background: 'linear-gradient(90deg, #2563EB, #14B8A6)',
            borderRadius: 2,
          },
        }}
      />
    </Box>
  );
}

// ─── Sub-component: OTP Verify Box ───────────────────────────────────────────
function OtpVerify({ label, identifier, type, verified, onVerified }) {
  const [otpSent, setOtpSent]     = useState(false);
  const [otp, setOtp]             = useState('');
  const [sending, setSending]     = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError]         = useState('');
  const [countdown, setCountdown] = useState(0);

  const startCountdown = () => {
    setCountdown(60);
    const iv = setInterval(() => setCountdown(c => { if (c <= 1) { clearInterval(iv); return 0; } return c - 1; }), 1000);
  };

  const sendOtp = async () => {
    if (!identifier) { setError(`Enter ${label} first`); return; }
    setSending(true); setError('');
    try {
      const res = await axios.post(`/api/otp/send?identifier=${encodeURIComponent(identifier)}&type=${type}`);
      // Demo: auto-fill otp from response for testing
      if (res.data?.data?.otp) setOtp(res.data.data.otp);
      setOtpSent(true);
      startCountdown();
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to send OTP');
    } finally { setSending(false); }
  };

  const verifyOtp = async () => {
    if (otp.length !== 6) { setError('Enter 6-digit OTP'); return; }
    setVerifying(true); setError('');
    try {
      await axios.post(`/api/otp/verify?identifier=${encodeURIComponent(identifier)}&otp=${otp}`);
      onVerified(true);
    } catch (e) {
      setError(e.response?.data?.message || 'Invalid OTP');
    } finally { setVerifying(false); }
  };

  if (verified) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5, mb: 1 }}>
        <CheckCircle sx={{ color: '#22C55E', fontSize: 18 }} />
        <Typography variant="caption" sx={{ color: '#22C55E', fontWeight: 700 }}>
          {label} verified
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 0.5, mb: 1.5 }}>
      {!otpSent ? (
        <Button size="small" variant="outlined"
          onClick={sendOtp} disabled={sending || !identifier}
          sx={{ borderRadius: 5, fontSize: 12, textTransform: 'none' }}>
          {sending ? <CircularProgress size={14} sx={{ mr: 1 }} /> : null}
          Send OTP to verify {label}
        </Button>
      ) : (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <TextField
            size="small" placeholder="6-digit OTP"
            value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            inputProps={{ maxLength: 6 }}
            sx={{ width: 140, '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: 14 } }}
          />
          <Button size="small" variant="contained" onClick={verifyOtp} disabled={verifying}
            sx={{ borderRadius: 5, fontSize: 12, textTransform: 'none', height: 40,
              background: 'linear-gradient(135deg,#2563EB,#14B8A6)' }}>
            {verifying ? <CircularProgress size={14} color="inherit" /> : 'Verify'}
          </Button>
          <Button size="small" onClick={sendOtp} disabled={countdown > 0 || sending}
            sx={{ fontSize: 11, textTransform: 'none', color: '#94a3b8' }}>
            {countdown > 0 ? `Resend in ${countdown}s` : 'Resend'}
          </Button>
        </Box>
      )}
      {error && <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.5 }}>{error}</Typography>}
    </Box>
  );
}

// ─── Sub-component: Document Upload Box ──────────────────────────────────────
function DocUpload({ label, required, file, onFile, onRemove }) {
  const inputRef = useRef();
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');

  const handleSelect = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setError('');

    // Validate type
    const allowed = ['image/jpeg','image/jpg','image/png','application/pdf'];
    if (!allowed.includes(f.type)) { setError('Only JPG, PNG, PDF allowed'); return; }
    if (f.size > 5 * 1024 * 1024) { setError('Max file size is 5 MB'); return; }

    // Show preview for images
    if (f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = ev => setPreview(ev.target.result);
      reader.readAsDataURL(f);
    } else {
      setPreview('pdf');
    }

    // Simulate upload progress (replace with real upload to /api/files/upload)
    setUploading(true);
    let p = 0;
    const iv = setInterval(() => {
      p += 20;
      setProgress(p);
      if (p >= 100) {
        clearInterval(iv);
        setUploading(false);
        onFile(f, `uploads/${f.name}`); // pass file + mock URL
      }
    }, 100);
  };

  const handleRemove = () => {
    setPreview(null); setProgress(0); setError('');
    inputRef.current.value = '';
    onRemove();
  };

  return (
    <Box sx={{ mb: 1 }}>
      <input ref={inputRef} type="file" accept=".jpg,.jpeg,.png,.pdf"
        style={{ display: 'none' }} onChange={handleSelect} />
      {!file ? (
        <Box onClick={() => inputRef.current.click()} sx={{
          border: '2px dashed', borderColor: error ? 'error.main' : 'rgba(37,99,235,0.3)',
          borderRadius: 2, p: 2, textAlign: 'center', cursor: 'pointer',
          bgcolor: 'rgba(37,99,235,0.02)',
          transition: 'all 0.2s',
          '&:hover': { borderColor: '#2563EB', bgcolor: 'rgba(37,99,235,0.05)' },
        }}>
          <CloudUpload sx={{ color: '#2563EB', mb: 0.5, fontSize: 28 }} />
          <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, color: '#0f172a' }}>
            {label} {required && <span style={{ color: '#EF4444' }}>*</span>}
          </Typography>
          <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: 10 }}>
            JPG · PNG · PDF · Max 5MB
          </Typography>
        </Box>
      ) : (
        <Box sx={{ border: '2px solid #22C55E', borderRadius: 2, p: 1.5,
          bgcolor: 'rgba(34,197,94,0.04)', display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {preview && preview !== 'pdf'
            ? <img src={preview} alt="preview" style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover' }} />
            : <Box sx={{ width: 44, height: 44, bgcolor: '#EF4444', borderRadius: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography sx={{ color: '#fff', fontSize: 10, fontWeight: 700 }}>PDF</Typography>
              </Box>
          }
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#22C55E', display: 'block' }}>
              ✓ {label}
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: 10 }}
              noWrap>{file.name}</Typography>
          </Box>
          <Tooltip title="Remove">
            <IconButton size="small" onClick={handleRemove} sx={{ color: '#EF4444' }}>
              <Cancel fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      )}
      {uploading && <LinearProgress variant="determinate" value={progress}
        sx={{ mt: 0.5, height: 3, borderRadius: 2,
          '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg,#2563EB,#14B8A6)' } }} />}
      {error && <Typography variant="caption" color="error">{error}</Typography>}
    </Box>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function WorkerRegisterPage() {
  const navigate = useNavigate();
  const [step, setStep]           = useState(0);
  const [loading, setLoading]     = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [done, setDone]           = useState(false);

  // OTP verified states
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [showPw, setShowPw]       = useState(false);
  const [showCPw, setShowCPw]     = useState(false);

  // Document files
  const [docs, setDocs] = useState({});

  // Skills & languages
  const [skills, setSkills]       = useState([]);
  const [langs, setLangs]         = useState([]);

  // Bank auto-fill from IFSC
  const [bankInfo, setBankInfo]   = useState({ bankName: '', branchName: '', bankState: '', bankCity: '' });
  const [ifscLoading, setIfscLoading] = useState(false);

  // Step 1 form
  const s1 = useForm({ resolver: zodResolver(step1Schema), mode: 'onChange' });
  // Step 4 form
  const s4 = useForm({ resolver: zodResolver(step4Schema), mode: 'onChange' });

  const pw = s1.watch('password', '');
  const checks = pwChecks(pw);
  const pwStrength = Object.values(checks).filter(Boolean).length;

  // PIN code lookup
  const lookupPin = async (pin) => {
    if (!/^[1-9][0-9]{5}$/.test(pin)) return;
    try {
      const res = await axios.get(`https://api.postalpincode.in/pincode/${pin}`);
      const data = res.data?.[0];
      if (data?.Status === 'Success') {
        const po = data.PostOffice?.[0];
        if (po) {
          s1.setValue('city',     po.Division, { shouldValidate: true });
          s1.setValue('district', po.District, { shouldValidate: true });
          s1.setValue('state',    po.State,    { shouldValidate: true });
        }
      }
    } catch (_) {}
  };

  // IFSC lookup
  const lookupIfsc = async (ifsc) => {
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) return;
    setIfscLoading(true);
    try {
      const res = await axios.get(`https://ifsc.razorpay.com/${ifsc}`);
      if (res.data) {
        setBankInfo({
          bankName:   res.data.BANK   || '',
          branchName: res.data.BRANCH || '',
          bankState:  res.data.STATE  || '',
          bankCity:   res.data.CITY   || '',
        });
        s4.setValue('bankName',   res.data.BANK   || '', { shouldValidate: true });
        s4.setValue('branchName', res.data.BRANCH || '', { shouldValidate: true });
      }
    } catch (_) { setBankInfo({ bankName: '', branchName: '', bankState: '', bankCity: '' }); }
    finally { setIfscLoading(false); }
  };

  // Guard: all required docs uploaded?
  const allDocsUploaded = DOCS.filter(d => d.required).every(d => docs[d.key]);

  // Step navigation
  const goNext = async () => {
    if (step === 0) {
      const valid = await s1.trigger();
      if (!valid) return;
      if (!phoneVerified) { s1.setError('phone', { message: 'Verify your mobile number first' }); return; }
      if (!emailVerified) { s1.setError('email', { message: 'Verify your email address first' }); return; }
    }
    if (step === 1 && !allDocsUploaded) return;
    if (step === 2 && (skills.length === 0 || langs.length === 0)) return;
    setStep(s => s + 1);
  };

  const goBack = () => { setStep(s => s - 1); setSubmitError(''); };

  // Final submit
  const handleSubmit = async () => {
    const valid = await s4.trigger();
    if (!valid) return;
    if (!allDocsUploaded) { setSubmitError('Please upload all required documents'); return; }

    const s1data = s1.getValues();
    const s4data = s4.getValues();

    setLoading(true); setSubmitError('');
    try {
      const payload = {
        fullName:    s1data.fullName,
        phone:       s1data.phone,
        email:       s1data.email,
        password:    s1data.password,
        houseNumber: s1data.houseNumber,
        street:      s1data.street,
        area:        s1data.area,
        landmark:    s1data.landmark || '',
        city:        s1data.city,
        district:    s1data.district,
        state:       s1data.state,
        pinCode:     s1data.pinCode,
        address:     `${s1data.houseNumber}, ${s1data.street}, ${s1data.area}, ${s1data.city} - ${s1data.pinCode}`,
        aadhaarNumber:        s1data.aadhaarNumber,
        panNumber:            s1data.panNumber.toUpperCase(),
        profilePhotoUrl:      docs.profilePhoto?.url       || '',
        aadhaarFrontUrl:      docs.aadhaarFront?.url       || '',
        aadhaarBackUrl:       docs.aadhaarBack?.url        || '',
        panCardUrl:           docs.panCard?.url            || '',
        policeVerificationUrl: docs.policeVerification?.url || '',
        bankPassbookUrl:      docs.bankPassbook?.url       || '',
        skills,
        languages: langs,
        accountHolderName:    s4data.accountHolderName,
        bankName:             bankInfo.bankName  || s4data.bankName || '',
        branchName:           bankInfo.branchName || s4data.branchName || '',
        accountNumber:        s4data.accountNumber,
        confirmAccountNumber: s4data.confirmAccountNumber,
        ifscCode:             s4data.ifscCode.toUpperCase(),
        upiId:                s4data.upiId || '',
      };

      await axios.post('/api/auth/register/worker', payload);
      setDone(true);
    } catch (e) {
      const msg = e.response?.data?.message
        || e.response?.data?.errors
        || 'Registration failed. Please try again.';
      setSubmitError(typeof msg === 'object' ? Object.values(msg).join(', ') : msg);
    } finally {
      setLoading(false);
    }
  };

  // ─── Success Screen ─────────────────────────────────────────────────────────
  if (done) return (
    <Box sx={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'linear-gradient(135deg,#060d1f,#1e3a8a,#0d9488)', px: 2 }}>
      <Card sx={{ maxWidth: 420, width:'100%', p: 4, textAlign:'center', borderRadius: 4,
        boxShadow:'0 25px 60px rgba(0,0,0,0.5)' }}>
        <Box sx={{ width:80, height:80, background:'linear-gradient(135deg,#22C55E,#16a34a)',
          borderRadius:'50%', mx:'auto', mb:2,
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          <CheckCircle sx={{ fontSize:48, color:'white' }} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight:800, mb:1 }}>Application Submitted!</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Your documents are under review. We'll verify and notify you via SMS/email within 24–48 hours.
        </Typography>
        <Button variant="contained" fullWidth onClick={() => navigate('/login')}
          sx={{ fontWeight:700, height:48, background:'linear-gradient(135deg,#2563EB,#14B8A6)', borderRadius:2 }}>
          Go to Login
        </Button>
      </Card>
    </Box>
  );

  // ─── Error field helper ──────────────────────────────────────────────────────
  const E = ({ name, form }) => {
    const err = form.formState.errors[name];
    return err ? <Typography variant="caption" color="error" sx={{ display:'block', mt:0.3 }}>{err.message}</Typography> : null;
  };

  const inputSx = { '& .MuiOutlinedInput-root': { borderRadius: 2 } };

  return (
    <Box sx={{ minHeight:'100vh', background:'linear-gradient(135deg,#060d1f 0%,#1e3a8a 50%,#0d9488 100%)',
      py: 4, px: 2, display:'flex', alignItems:'flex-start', justifyContent:'center' }}>
      <Card sx={{ maxWidth: 620, width:'100%', borderRadius: 4,
        boxShadow:'0 25px 60px rgba(0,0,0,0.5)', mb: 4 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>

          {/* Header */}
          <Box sx={{ display:'flex', alignItems:'center', mb: 3 }}>
            <Box sx={{ p:1.5, background:'linear-gradient(135deg,#14B8A6,#0d9488)',
              borderRadius:3, mr:2, display:'flex' }}>
              <AutoFixHigh sx={{ fontSize:26, color:'white' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight:800, lineHeight:1 }}>Join as Helper</Typography>
              <Typography variant="caption" color="text.secondary">HelpMate AI Platform</Typography>
            </Box>
            <Box sx={{ ml:'auto' }}>
              <Typography variant="caption" color="text.secondary">
                Step {step + 1} of {STEPS.length}
              </Typography>
            </Box>
          </Box>

          <StepBar active={step} />
          {submitError && <Alert severity="error" sx={{ mb:2, borderRadius:2 }}>{submitError}</Alert>}

          {/* ═══════════════ STEP 1: PERSONAL INFO ═══════════════ */}
          {step === 0 && (
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight:700, mb:2, color:'#2563EB' }}>
                👤 Personal Information
              </Typography>

              {/* Full Name */}
              <Controller name="fullName" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Full Name (as on Aadhaar)" fullWidth margin="dense"
                  required error={!!s1.formState.errors.fullName} sx={inputSx}
                  InputProps={{ startAdornment: <InputAdornment position="start"><Person sx={{ fontSize:18, color:'#94a3b8' }} /></InputAdornment> }}
                />
              )} />
              <E name="fullName" form={s1} />

              {/* Phone */}
              <Controller name="phone" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Mobile Number" fullWidth margin="dense" required
                  inputProps={{ maxLength: 10 }}
                  error={!!s1.formState.errors.phone} sx={inputSx}
                  InputProps={{ startAdornment: <InputAdornment position="start"><Phone sx={{ fontSize:18, color:'#94a3b8' }} /><Typography variant="caption" sx={{ ml:0.5, color:'#64748b' }}>+91</Typography></InputAdornment> }}
                />
              )} />
              <E name="phone" form={s1} />
              <OtpVerify label="Mobile" identifier={s1.watch('phone')} type="phone"
                verified={phoneVerified} onVerified={setPhoneVerified} />

              {/* Email */}
              <Controller name="email" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Email Address" type="email" fullWidth margin="dense"
                  required error={!!s1.formState.errors.email} sx={inputSx}
                  InputProps={{ startAdornment: <InputAdornment position="start"><Email sx={{ fontSize:18, color:'#94a3b8' }} /></InputAdornment> }}
                />
              )} />
              <E name="email" form={s1} />
              <OtpVerify label="Email" identifier={s1.watch('email')} type="email"
                verified={emailVerified} onVerified={setEmailVerified} />

              {/* Password */}
              <Controller name="password" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Password" type={showPw ? 'text' : 'password'}
                  fullWidth margin="dense" required error={!!s1.formState.errors.password} sx={inputSx}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><Lock sx={{ fontSize:18, color:'#94a3b8' }} /></InputAdornment>,
                    endAdornment: <InputAdornment position="end">
                      <IconButton onClick={() => setShowPw(v => !v)} edge="end" size="small">
                        {showPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton></InputAdornment>,
                  }}
                />
              )} />

              {/* Live password checklist */}
              {pw && (
                <Box sx={{ mt: 1, mb: 1, p: 1.5, bgcolor: 'rgba(37,99,235,0.04)',
                  borderRadius: 2, border:'1px solid rgba(37,99,235,0.1)' }}>
                  <LinearProgress variant="determinate" value={pwStrength * 20}
                    sx={{ mb: 1, height: 4, borderRadius: 2,
                      '& .MuiLinearProgress-bar': {
                        background: pwStrength <= 2 ? '#EF4444' : pwStrength <= 3 ? '#F59E0B' : '#22C55E'
                      }}} />
                  {[
                    ['len',    '8–16 characters'],
                    ['upper',  'Uppercase letter'],
                    ['lower',  'Lowercase letter'],
                    ['number', 'Number'],
                    ['special','Special character (@$!%*?&)'],
                  ].map(([k, lbl]) => (
                    <Box key={k} sx={{ display:'flex', alignItems:'center', gap:0.8, mb:0.3 }}>
                      {checks[k]
                        ? <CheckCircle sx={{ fontSize:13, color:'#22C55E' }} />
                        : <Cancel     sx={{ fontSize:13, color:'#EF4444' }} />}
                      <Typography variant="caption" sx={{ color: checks[k] ? '#22C55E' : '#EF4444', fontSize: 11 }}>
                        {lbl}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Confirm Password */}
              <Controller name="confirmPassword" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Confirm Password" type={showCPw ? 'text' : 'password'}
                  fullWidth margin="dense" required error={!!s1.formState.errors.confirmPassword} sx={inputSx}
                  InputProps={{
                    endAdornment: <InputAdornment position="end">
                      <IconButton onClick={() => setShowCPw(v => !v)} edge="end" size="small">
                        {showCPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton></InputAdornment>,
                  }}
                />
              )} />
              <E name="confirmPassword" form={s1} />

              <Divider sx={{ my:2 }}><Typography variant="caption" color="text.secondary">Address Details</Typography></Divider>

              {/* Address row 1 */}
              <Box sx={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap: 1 }}>
                <Box>
                  <Controller name="houseNumber" control={s1.control} defaultValue="" render={({ field }) => (
                    <TextField {...field} label="House / Flat No." fullWidth margin="dense" required
                      error={!!s1.formState.errors.houseNumber} sx={inputSx} />
                  )} />
                  <E name="houseNumber" form={s1} />
                </Box>
                <Box>
                  <Controller name="street" control={s1.control} defaultValue="" render={({ field }) => (
                    <TextField {...field} label="Street" fullWidth margin="dense" required
                      error={!!s1.formState.errors.street} sx={inputSx} />
                  )} />
                  <E name="street" form={s1} />
                </Box>
              </Box>

              <Controller name="area" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Area / Locality" fullWidth margin="dense" required
                  error={!!s1.formState.errors.area} sx={inputSx} />
              )} />
              <E name="area" form={s1} />

              <Controller name="landmark" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Landmark (Optional)" fullWidth margin="dense" sx={inputSx} />
              )} />

              {/* PIN → auto-fill */}
              <Controller name="pinCode" control={s1.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="PIN Code" fullWidth margin="dense" required
                  inputProps={{ maxLength: 6 }}
                  error={!!s1.formState.errors.pinCode} sx={inputSx}
                  onChange={e => { field.onChange(e); if (e.target.value.length === 6) lookupPin(e.target.value); }}
                />
              )} />
              <E name="pinCode" form={s1} />

              <Box sx={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 1 }}>
                {['city','district'].map(f => (
                  <Box key={f}>
                    <Controller name={f} control={s1.control} defaultValue="" render={({ field }) => (
                      <TextField {...field} label={f.charAt(0).toUpperCase()+f.slice(1)} fullWidth margin="dense"
                        required error={!!s1.formState.errors[f]} sx={inputSx} />
                    )} />
                    <E name={f} form={s1} />
                  </Box>
                ))}
                <Box>
                  <Controller name="state" control={s1.control} defaultValue="" render={({ field }) => (
                    <TextField {...field} select label="State" fullWidth margin="dense" required
                      error={!!s1.formState.errors.state} sx={inputSx}>
                      {INDIAN_STATES.map(st => <MenuItem key={st} value={st}>{st}</MenuItem>)}
                    </TextField>
                  )} />
                  <E name="state" form={s1} />
                </Box>
              </Box>

              <Divider sx={{ my:2 }}><Typography variant="caption" color="text.secondary">KYC Numbers</Typography></Divider>

              <Box sx={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 1 }}>
                <Box>
                  <Controller name="aadhaarNumber" control={s1.control} defaultValue="" render={({ field }) => (
                    <TextField {...field} label="Aadhaar Number" fullWidth margin="dense" required
                      inputProps={{ maxLength: 12 }} error={!!s1.formState.errors.aadhaarNumber} sx={inputSx} />
                  )} />
                  <E name="aadhaarNumber" form={s1} />
                </Box>
                <Box>
                  <Controller name="panNumber" control={s1.control} defaultValue="" render={({ field }) => (
                    <TextField {...field} label="PAN Number" fullWidth margin="dense" required
                      inputProps={{ maxLength: 10 }}
                      onChange={e => field.onChange(e.target.value.toUpperCase())}
                      error={!!s1.formState.errors.panNumber} sx={inputSx} />
                  )} />
                  <E name="panNumber" form={s1} />
                </Box>
              </Box>

              <Button variant="contained" fullWidth size="large" onClick={goNext}
                sx={{ mt:3, height:50, fontWeight:700, borderRadius:2,
                  background:'linear-gradient(135deg,#2563EB,#14B8A6)',
                  boxShadow:'0 4px 18px rgba(37,99,235,0.3)' }}>
                Next: Documents →
              </Button>
              <Box sx={{ mt:2, textAlign:'center' }}>
                <Typography variant="caption" color="text.secondary">
                  Already registered?{' '}
                  <Box component="span" onClick={() => navigate('/login')}
                    sx={{ color:'#2563EB', fontWeight:700, cursor:'pointer' }}>Log In</Box>
                </Typography>
              </Box>
            </Box>
          )}

          {/* ═══════════════ STEP 2: DOCUMENTS ═══════════════ */}
          {step === 1 && (
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight:700, mb:0.5, color:'#2563EB' }}>
                📄 Document Upload
              </Typography>
              <Alert severity="info" sx={{ mb:2, borderRadius:2, fontSize:12 }}>
                All documents are encrypted. Used only for verification purposes.
              </Alert>
              <Box sx={{ display:'grid', gridTemplateColumns:{ xs:'1fr', sm:'1fr 1fr' }, gap:1.5 }}>
                {DOCS.map(d => (
                  <DocUpload
                    key={d.key} label={d.label} required={d.required}
                    file={docs[d.key]?.file || null}
                    onFile={(file, url) => setDocs(prev => ({ ...prev, [d.key]: { file, url } }))}
                    onRemove={() => setDocs(prev => { const n = { ...prev }; delete n[d.key]; return n; })}
                  />
                ))}
              </Box>
              {!allDocsUploaded && (
                <Alert severity="warning" sx={{ mt:1.5, borderRadius:2, fontSize:12 }}>
                  All 6 documents are required to proceed.
                </Alert>
              )}
              <Box sx={{ display:'flex', gap:2, mt:3 }}>
                <Button variant="outlined" fullWidth onClick={goBack} sx={{ borderRadius:2, height:48 }}>← Back</Button>
                <Button variant="contained" fullWidth onClick={goNext} disabled={!allDocsUploaded}
                  sx={{ borderRadius:2, height:48, fontWeight:700,
                    background:'linear-gradient(135deg,#2563EB,#14B8A6)' }}>
                  Next: Skills →
                </Button>
              </Box>
            </Box>
          )}

          {/* ═══════════════ STEP 3: SKILLS & LANGUAGES ═══════════════ */}
          {step === 2 && (
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight:700, mb:1, color:'#2563EB' }}>
                🛠️ Skills & Languages
              </Typography>

              <Typography variant="body2" sx={{ fontWeight:600, mb:1 }}>
                Skills <span style={{ color:'#EF4444' }}>*</span>
                <Typography component="span" variant="caption" color="text.secondary" sx={{ ml:1 }}>
                  (Select at least one)
                </Typography>
              </Typography>
              <Box sx={{ display:'flex', flexWrap:'wrap', gap:1, mb:2.5,
                p:2, border:'1px solid', borderColor:'divider', borderRadius:2 }}>
                {SKILLS.map(s => (
                  <Chip key={s} label={s} clickable onClick={() => setSkills(prev =>
                    prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}
                    color={skills.includes(s) ? 'primary' : 'default'}
                    sx={{ fontWeight: skills.includes(s) ? 700 : 400,
                      transition:'all 0.2s',
                      ...(skills.includes(s) ? {
                        background:'linear-gradient(135deg,#2563EB,#14B8A6)',
                        color:'white',
                      } : {}) }}
                  />
                ))}
              </Box>
              {skills.length === 0 && <Typography variant="caption" color="error">Select at least one skill</Typography>}

              <Typography variant="body2" sx={{ fontWeight:600, mb:1, mt:1 }}>
                Languages <span style={{ color:'#EF4444' }}>*</span>
                <Typography component="span" variant="caption" color="text.secondary" sx={{ ml:1 }}>
                  (Select at least one)
                </Typography>
              </Typography>
              <Box sx={{ display:'flex', flexWrap:'wrap', gap:1, mb:1,
                p:2, border:'1px solid', borderColor:'divider', borderRadius:2 }}>
                {LANGUAGES.map(l => (
                  <Chip key={l} label={l} clickable onClick={() => setLangs(prev =>
                    prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l])}
                    sx={{ fontWeight: langs.includes(l) ? 700 : 400, transition:'all 0.2s',
                      ...(langs.includes(l) ? {
                        background:'linear-gradient(135deg,#14B8A6,#0d9488)',
                        color:'white',
                      } : {}) }}
                  />
                ))}
              </Box>
              {langs.length === 0 && <Typography variant="caption" color="error">Select at least one language</Typography>}

              <Box sx={{ display:'flex', gap:2, mt:3 }}>
                <Button variant="outlined" fullWidth onClick={goBack} sx={{ borderRadius:2, height:48 }}>← Back</Button>
                <Button variant="contained" fullWidth onClick={goNext}
                  disabled={skills.length === 0 || langs.length === 0}
                  sx={{ borderRadius:2, height:48, fontWeight:700,
                    background:'linear-gradient(135deg,#2563EB,#14B8A6)' }}>
                  Next: Bank Details →
                </Button>
              </Box>
            </Box>
          )}

          {/* ═══════════════ STEP 4: BANK DETAILS ═══════════════ */}
          {step === 3 && (
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight:700, mb:1, color:'#2563EB' }}>
                🏦 Bank Details
              </Typography>
              <Alert severity="success" sx={{ mb:2, borderRadius:2, fontSize:12 }}>
                🔒 Bank details are encrypted. Used only for payment transfers.
              </Alert>

              <Controller name="accountHolderName" control={s4.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Account Holder Name" fullWidth margin="dense" required
                  error={!!s4.formState.errors.accountHolderName} sx={inputSx}
                  InputProps={{ startAdornment:<InputAdornment position="start"><Person sx={{ fontSize:18, color:'#94a3b8' }} /></InputAdornment> }}
                />
              )} />
              <E name="accountHolderName" form={s4} />

              {/* IFSC → auto-fills bank/branch */}
              <Controller name="ifscCode" control={s4.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="IFSC Code" fullWidth margin="dense" required
                  placeholder="e.g. SBIN0001234"
                  inputProps={{ maxLength: 11 }}
                  error={!!s4.formState.errors.ifscCode} sx={inputSx}
                  onChange={e => {
                    const v = e.target.value.toUpperCase();
                    field.onChange(v);
                    if (/^[A-Z]{4}0[A-Z0-9]{6}$/.test(v)) lookupIfsc(v);
                  }}
                  InputProps={{ endAdornment: ifscLoading
                    ? <InputAdornment position="end"><CircularProgress size={16} /></InputAdornment>
                    : bankInfo.bankName
                    ? <InputAdornment position="end"><VerifiedUser sx={{ color:'#22C55E', fontSize:18 }} /></InputAdornment>
                    : null
                  }}
                />
              )} />
              <E name="ifscCode" form={s4} />

              {/* Auto-filled bank info (read-only) */}
              {bankInfo.bankName && (
                <Box sx={{ p:1.5, bgcolor:'rgba(34,197,94,0.06)', border:'1px solid rgba(34,197,94,0.25)',
                  borderRadius:2, mb:1 }}>
                  <Typography variant="caption" sx={{ color:'#22C55E', fontWeight:700, display:'block' }}>
                    ✓ Bank details auto-filled
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {bankInfo.bankName} · {bankInfo.branchName} · {bankInfo.bankCity}, {bankInfo.bankState}
                  </Typography>
                </Box>
              )}

              <Controller name="accountNumber" control={s4.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Account Number" fullWidth margin="dense" required
                  type="password" inputProps={{ maxLength: 18 }}
                  error={!!s4.formState.errors.accountNumber} sx={inputSx}
                  InputProps={{ startAdornment:<InputAdornment position="start"><AccountBalance sx={{ fontSize:18, color:'#94a3b8' }} /></InputAdornment> }}
                />
              )} />
              <E name="accountNumber" form={s4} />

              <Controller name="confirmAccountNumber" control={s4.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="Confirm Account Number" fullWidth margin="dense" required
                  inputProps={{ maxLength: 18 }}
                  error={!!s4.formState.errors.confirmAccountNumber} sx={inputSx} />
              )} />
              <E name="confirmAccountNumber" form={s4} />

              <Controller name="upiId" control={s4.control} defaultValue="" render={({ field }) => (
                <TextField {...field} label="UPI ID (Optional)" fullWidth margin="dense"
                  placeholder="yourname@paytm" sx={inputSx} />
              )} />
              <E name="upiId" form={s4} />

              <Box sx={{ display:'flex', gap:2, mt:3 }}>
                <Button variant="outlined" fullWidth onClick={goBack} sx={{ borderRadius:2, height:50 }}>← Back</Button>
                <Button variant="contained" fullWidth size="large"
                  onClick={handleSubmit} disabled={loading}
                  sx={{ borderRadius:2, height:50, fontWeight:700,
                    background:'linear-gradient(135deg,#22C55E,#16a34a)',
                    boxShadow:'0 4px 18px rgba(34,197,94,0.3)',
                    '&:hover': { boxShadow:'0 6px 24px rgba(34,197,94,0.45)' } }}>
                  {loading ? <CircularProgress size={22} color="inherit" /> : '✓ Submit Application'}
                </Button>
              </Box>
            </Box>
          )}

        </CardContent>
      </Card>
    </Box>
  );
}
