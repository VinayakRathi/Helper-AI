import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, Link, CircularProgress
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]               = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!emailOrPhone.trim() || !password) {
      setError('Please enter your email/phone and password.');
      return;
    }

    const res = await login({ emailOrPhone: emailOrPhone.trim(), password });

    if (res.success) {
      // Role-based redirection
      if (res.user.role === 'ADMIN')    navigate('/admin',    { replace: true });
      else if (res.user.role === 'WORKER')   navigate('/worker',   { replace: true });
      else                                   navigate('/customer', { replace: true });
    } else {
      // Show worker-pending message verbatim; generic message for all other failures
      const isPending = res.message?.includes('pending admin verification');
      setError(isPending ? res.message : 'Invalid email or password.');
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 40%, #0D9488 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Background blobs */}
      <Box sx={{
        position: 'absolute', top: -100, right: -100,
        width: 400, height: 400, borderRadius: '50%',
        background: 'rgba(37, 99, 235, 0.15)', filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', bottom: -80, left: -80,
        width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(20, 184, 166, 0.2)', filter: 'blur(50px)',
        pointerEvents: 'none',
      }} />

      {/* Left branding panel — desktop only */}
      <Box sx={{
        display: { xs: 'none', md: 'flex' },
        flex: 1, flexDirection: 'column',
        justifyContent: 'center', alignItems: 'flex-start',
        px: 8, color: 'white',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Box sx={{
            p: 1.5, bgcolor: '#2563EB', borderRadius: 3, mr: 2,
            display: 'flex', alignItems: 'center',
            boxShadow: '0 0 30px rgba(37, 99, 235, 0.6)',
          }}>
            <AutoFixHighIcon sx={{ fontSize: 32, color: 'white' }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
            HelpMate AI
          </Typography>
        </Box>

        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.2 }}>
          Your trusted<br />helper, anytime.
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.75, mb: 4, maxWidth: 380, fontSize: 16 }}>
          Connect with police-verified helpers for groceries, medicine pickup, cleaning,
          hospital assistance and 10+ everyday tasks.
        </Typography>

        {[
          { icon: '🛡️', text: 'Police-verified helpers only' },
          { icon: '🤖', text: 'AI-powered price estimation' },
          { icon: '📍', text: 'Real-time GPS tracking' },
          { icon: '⭐', text: 'Rated 4.9/5 by 10,000+ users' },
        ].map((item, i) => (
          <Box key={i} sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <Typography sx={{ mr: 1.5, fontSize: 20 }}>{item.icon}</Typography>
            <Typography variant="body2" sx={{ opacity: 0.85, fontSize: 15 }}>{item.text}</Typography>
          </Box>
        ))}
      </Box>

      {/* Right login card */}
      <Box sx={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flex: { xs: 1, md: 'none' },
        width: { xs: '100%', md: 480 },
        px: { xs: 2, md: 5 },
        py: 4,
      }}>
        <Card sx={{
          width: '100%', maxWidth: 420,
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(20px)',
          borderRadius: 4,
          border: '1px solid rgba(255,255,255,0.3)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
        }}>
          <CardContent sx={{ p: 4 }}>

            {/* Mobile logo */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', justifyContent: 'center', mb: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: '#2563EB', borderRadius: 3, mr: 2, display: 'flex' }}>
                <AutoFixHighIcon sx={{ fontSize: 28, color: 'white' }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>HelpMate AI</Typography>
            </Box>

            <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5, color: '#0F172A' }}>
              Welcome back 👋
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Sign in to continue to your dashboard
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <TextField
                label="Email or Phone Number"
                fullWidth required
                margin="normal"
                autoComplete="username"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon color="action" sx={{ fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  sx: { color: '#0F172A' },
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              <TextField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                fullWidth required
                margin="normal"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon color="action" sx={{ fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((v) => !v)}
                        edge="end"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                  sx: { color: '#0F172A' },
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0.5, mb: 2 }}>
                <Link
                  component="button" type="button" variant="body2"
                  sx={{ fontWeight: 600, color: 'primary.main' }}
                  onClick={() => navigate('/forgot-password')}
                >
                  Forgot Password?
                </Link>
              </Box>

              <Button
                type="submit" variant="contained" fullWidth size="large"
                disabled={loading}
                sx={{
                  height: 52, fontWeight: 700, fontSize: 16, borderRadius: 2,
                  background: 'linear-gradient(90deg, #2563EB, #1D4ED8)',
                  boxShadow: '0 4px 20px rgba(37, 99, 235, 0.4)',
                  '&:hover': { boxShadow: '0 6px 24px rgba(37, 99, 235, 0.5)' },
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
              </Button>
            </Box>

            {/* Registration links */}
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                New to HelpMate AI?{' '}
                <Link
                  component="button" type="button" variant="body2"
                  sx={{ fontWeight: 700 }}
                  onClick={() => navigate('/register')}
                >
                  Create Account
                </Link>
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Want to earn as a helper?{' '}
                <Link
                  component="button" type="button" variant="body2"
                  sx={{ fontWeight: 700, color: 'secondary.main' }}
                  onClick={() => navigate('/register/worker')}
                >
                  Join as Helper →
                </Link>
              </Typography>
            </Box>

          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
