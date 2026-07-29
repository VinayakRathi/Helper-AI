import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, CircularProgress
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

/**
 * Admin-only login portal — accessible at /admin/login.
 * Never linked from the public login page.
 */
export default function AdminLoginPage() {
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]               = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    const res = await login({ emailOrPhone: email.trim(), password });

    if (res.success) {
      if (res.user.role !== 'ADMIN') {
        // Non-admin tried to use admin portal
        setError('Access denied. This portal is for administrators only.');
        return;
      }
      navigate('/admin', { replace: true });
    } else {
      setError('Invalid credentials.');
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #0F172A 100%)',
      position: 'relative',
      overflow: 'hidden',
      px: 2,
    }}>
      {/* Background blob */}
      <Box sx={{
        position: 'absolute', top: -120, left: -120,
        width: 500, height: 500, borderRadius: '50%',
        background: 'rgba(124, 58, 237, 0.15)', filter: 'blur(70px)',
        pointerEvents: 'none',
      }} />

      <Card sx={{
        width: '100%', maxWidth: 420,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        borderRadius: 4,
        border: '1px solid rgba(255,255,255,0.3)',
        boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        position: 'relative', zIndex: 1,
      }}>
        <CardContent sx={{ p: 4 }}>

          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
            <Box sx={{
              p: 1.5, bgcolor: '#7C3AED', borderRadius: 3, mr: 2, display: 'flex',
              boxShadow: '0 0 20px rgba(124,58,237,0.5)',
            }}>
              <AdminPanelSettingsIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>
                Admin Portal
              </Typography>
              <Typography variant="caption" color="text.secondary">HelpMate AI</Typography>
            </Box>
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5, color: '#0F172A', textAlign: 'center' }}>
            Administrator Sign In
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
            Authorized personnel only
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              label="Admin Email"
              type="email"
              fullWidth required
              margin="normal"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

            <Button
              type="submit" variant="contained" fullWidth size="large"
              disabled={loading}
              sx={{
                mt: 2, height: 52, fontWeight: 700, fontSize: 16, borderRadius: 2,
                background: 'linear-gradient(90deg, #7C3AED, #6D28D9)',
                boxShadow: '0 4px 20px rgba(124, 58, 237, 0.4)',
                '&:hover': { boxShadow: '0 6px 24px rgba(124, 58, 237, 0.5)' },
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Typography
              variant="caption" color="text.secondary"
              sx={{ cursor: 'pointer', '&:hover': { color: '#2563EB' } }}
              onClick={() => navigate('/login')}
            >
              ← Back to main login
            </Typography>
          </Box>

        </CardContent>
      </Card>
    </Box>
  );
}
