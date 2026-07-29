import React, { useState, useRef } from 'react';
import { Box, Card, CardContent, Typography, Button, Alert, Link } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { useNavigate, useLocation } from 'react-router-dom';

export default function OtpVerificationPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || '+91 XXXXX XXXXX';

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) { setError('Please enter all 6 digits.'); return; }
    setLoading(true);
    setError('');
    // Demo: accept any 6-digit code
    await new Promise(r => setTimeout(r, 1000));
    setSuccess(true);
    setTimeout(() => navigate('/customer'), 1500);
    setLoading(false);
  };

  const handleResend = async () => {
    setResending(true);
    await new Promise(r => setTimeout(r, 1500));
    setResending(false);
    setError('');
    alert('OTP resent successfully!');
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 40%, #0D9488 100%)',
      px: 2
    }}>
      <Card sx={{ maxWidth: 420, width: '100%', borderRadius: 4, boxShadow: '0 25px 60px rgba(0,0,0,0.4)', p: 2 }}>
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <Box sx={{ p: 1.5, bgcolor: '#2563EB', borderRadius: 3, display: 'inline-flex', mb: 3, boxShadow: '0 0 20px rgba(37,99,235,0.4)' }}>
            <AutoFixHighIcon sx={{ fontSize: 32, color: 'white' }} />
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Verify Your Number</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Enter the 6-digit OTP sent to<br />
            <Typography component="span" sx={{ fontWeight: 700, color: 'primary.main' }}>{phone}</Typography>
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2, textAlign: 'left' }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>✅ Verified! Redirecting...</Alert>}

          <Box component="form" onSubmit={handleVerify}>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', mb: 3 }}>
              {otp.map((digit, i) => (
                <Box
                  key={i}
                  component="input"
                  ref={el => inputRefs.current[i] = el}
                  value={digit}
                  maxLength={1}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  sx={{
                    width: 52, height: 60, fontSize: 24, fontWeight: 800,
                    textAlign: 'center', border: '2px solid',
                    borderColor: digit ? 'primary.main' : '#E2E8F0',
                    borderRadius: 2, outline: 'none', bgcolor: 'white',
                    transition: 'border-color 0.2s',
                    '&:focus': { borderColor: 'primary.main', boxShadow: '0 0 0 3px rgba(37,99,235,0.15)' }
                  }}
                />
              ))}
            </Box>

            <Button
              type="submit" variant="contained" fullWidth size="large"
              disabled={loading || success}
              sx={{
                height: 52, fontWeight: 700, fontSize: 16, borderRadius: 2,
                background: 'linear-gradient(90deg, #2563EB, #1D4ED8)',
                boxShadow: '0 4px 20px rgba(37, 99, 235, 0.4)', mb: 2
              }}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Didn't receive OTP?{' '}
            <Link component="button" type="button" variant="body2"
              sx={{ fontWeight: 700 }} onClick={handleResend} disabled={resending}>
              {resending ? 'Resending...' : 'Resend OTP'}
            </Link>
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Link component="button" type="button" variant="body2" sx={{ color: 'text.secondary' }}
              onClick={() => navigate('/login')}>
              ← Back to Login
            </Link>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
