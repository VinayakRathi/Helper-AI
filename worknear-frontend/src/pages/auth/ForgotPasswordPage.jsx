import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Alert, Link, Step, Stepper, StepLabel } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { useNavigate } from 'react-router-dom';

const steps = ['Enter Email', 'Verify OTP', 'New Password'];

export default function ForgotPasswordPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleNext = async () => {
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    if (activeStep === 0) {
      if (!email) { setError('Please enter your email.'); return; }
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (otp.length < 4) { setError('Enter the OTP sent to your email.'); return; }
      setActiveStep(2);
    } else {
      if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
      setActiveStep(3);
      setTimeout(() => navigate('/login'), 2000);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 40%, #0D9488 100%)',
      px: 2
    }}>
      <Card sx={{ maxWidth: 440, width: '100%', borderRadius: 4, boxShadow: '0 25px 60px rgba(0,0,0,0.4)', p: 2 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Box sx={{ p: 1.5, bgcolor: '#2563EB', borderRadius: 3, display: 'inline-flex', mr: 2 }}>
              <AutoFixHighIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>HelpMate AI</Typography>
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Reset Password</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Follow the steps to regain access to your account.
          </Typography>

          <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

          {activeStep === 3 ? (
            <Box sx={{ textAlign: 'center', py: 3 }}>
              <CheckCircleOutlineIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Password Reset!</Typography>
              <Typography variant="body2" color="text.secondary">Redirecting to login...</Typography>
            </Box>
          ) : (
            <>
              {activeStep === 0 && (
                <TextField
                  label="Registered Email Address" fullWidth required margin="normal"
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  InputProps={{ startAdornment: <EmailOutlinedIcon sx={{ mr: 1, color: 'action.active' }} /> }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              )}
              {activeStep === 1 && (
                <>
                  <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }}>
                    OTP sent to <strong>{email}</strong>
                  </Alert>
                  <TextField
                    label="Enter OTP" fullWidth required margin="normal"
                    value={otp} onChange={(e) => setOtp(e.target.value)}
                    inputProps={{ maxLength: 6 }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </>
              )}
              {activeStep === 2 && (
                <>
                  <TextField
                    label="New Password" type="password" fullWidth required margin="normal"
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    InputProps={{ startAdornment: <LockOutlinedIcon sx={{ mr: 1, color: 'action.active' }} /> }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                  <TextField
                    label="Confirm Password" type="password" fullWidth required margin="normal"
                    value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    InputProps={{ startAdornment: <LockOutlinedIcon sx={{ mr: 1, color: 'action.active' }} /> }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </>
              )}

              <Button
                variant="contained" fullWidth size="large" onClick={handleNext}
                disabled={loading}
                sx={{
                  mt: 3, height: 52, fontWeight: 700, borderRadius: 2,
                  background: 'linear-gradient(90deg, #2563EB, #1D4ED8)',
                  boxShadow: '0 4px 20px rgba(37, 99, 235, 0.4)'
                }}
              >
                {loading ? 'Processing...' : activeStep === 2 ? 'Reset Password' : 'Continue →'}
              </Button>
            </>
          )}

          <Box sx={{ textAlign: 'center', mt: 2 }}>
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
