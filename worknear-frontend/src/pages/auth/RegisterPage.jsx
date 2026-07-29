import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, Link, ToggleButton, ToggleButtonGroup, CircularProgress
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function RegisterPage() {
  const [role, setRole] = useState('CUSTOMER');
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (role === 'WORKER') { navigate('/register/worker'); return; }
    setError('');
    setLoading(true);
    try {
      await axios.post('/api/auth/register/customer', form);
      navigate('/verify-otp', { state: { phone: form.phone } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 40%, #0D9488 100%)',
      px: 2, py: 4
    }}>
      <Card sx={{
        maxWidth: 460, width: '100%', borderRadius: 4,
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)'
      }}>
        <CardContent sx={{ p: 4 }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Box sx={{ p: 1.5, bgcolor: '#2563EB', borderRadius: 3, display: 'inline-flex', mr: 2 }}>
              <AutoFixHighIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>HelpMate AI</Typography>
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Create Account</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Join thousands of users and helpers on HelpMate AI
          </Typography>

          {/* Role Selection */}
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5 }}>I want to join as</Typography>
          <ToggleButtonGroup
            value={role} exclusive
            onChange={(e, val) => { if (val) setRole(val); }}
            fullWidth sx={{ mb: 3 }}
          >
            <ToggleButton value="CUSTOMER" sx={{
              borderRadius: 2, py: 1.5,
              '&.Mui-selected': { bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }
            }}>
              <PeopleAltOutlinedIcon sx={{ mr: 1 }} />
              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>Customer</Typography>
                <Typography variant="caption">Post tasks & get help</Typography>
              </Box>
            </ToggleButton>
            <ToggleButton value="WORKER" sx={{
              borderRadius: 2, py: 1.5, ml: 1,
              '&.Mui-selected': { bgcolor: 'secondary.main', color: 'white', '&:hover': { bgcolor: 'secondary.dark' } }
            }}>
              <HandymanOutlinedIcon sx={{ mr: 1 }} />
              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>Helper</Typography>
                <Typography variant="caption">Earn by helping others</Typography>
              </Box>
            </ToggleButton>
          </ToggleButtonGroup>

          {role === 'WORKER' && (
            <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }}>
              Helper registration requires additional verification. Click Register to continue the detailed form.
            </Alert>
          )}

          {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            {[
              { field: 'fullName', label: 'Full Name', icon: <PersonOutlineIcon />, type: 'text' },
              { field: 'email', label: 'Email Address', icon: <EmailOutlinedIcon />, type: 'email' },
              { field: 'phone', label: 'Mobile Number', icon: <PhoneAndroidIcon />, type: 'tel' },
            ].map(({ field, label, icon, type }) => (
              <TextField key={field}
                label={label} fullWidth required margin="dense" type={type}
                value={form[field]} onChange={handleChange(field)}
                InputProps={{ startAdornment: <InputAdornment position="start">{icon}</InputAdornment> }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            ))}

            {role === 'CUSTOMER' && (
              <TextField
                label="Password" type={showPassword ? 'text' : 'password'}
                fullWidth required margin="dense"
                value={form.password} onChange={handleChange('password')}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><LockOutlinedIcon /></InputAdornment>,
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            )}

            <Button
              type="submit" variant="contained" fullWidth size="large"
              disabled={loading}
              sx={{
                mt: 3, height: 52, fontWeight: 700, fontSize: 16, borderRadius: 2,
                background: role === 'WORKER'
                  ? 'linear-gradient(90deg, #14B8A6, #0D9488)'
                  : 'linear-gradient(90deg, #2563EB, #1D4ED8)',
                boxShadow: '0 4px 20px rgba(37, 99, 235, 0.4)'
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : role === 'WORKER' ? 'Continue Helper Registration →' : 'Create Account'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link component="button" type="button" sx={{ fontWeight: 700 }} onClick={() => navigate('/login')}>
                Sign In
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
