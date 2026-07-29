import React, { useState } from 'react';
import {
  Box, Typography, Card, Avatar, Button, Divider, Switch, FormControlLabel,
  List, ListItem, ListItemIcon, ListItemText, ListItemButton, Chip, Grid
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import HistoryIcon from '@mui/icons-material/History';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import PolicyIcon from '@mui/icons-material/Policy';
import LogoutIcon from '@mui/icons-material/Logout';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeMode } from '../../contexts/ThemeContext';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { mode, toggleColorMode } = useThemeMode();

  const menuItems = [
    { icon: <PersonOutlineIcon />, label: 'Personal Information', path: null },
    { icon: <VerifiedUserIcon />, label: 'Documents & Verification', path: null, chip: 'Verified' },
    { icon: <AccountBalanceWalletIcon />, label: 'Wallet & Balance', path: '/wallet' },
    { icon: <HistoryIcon />, label: 'Transaction History', path: '/wallet' },
    { icon: <FavoriteIcon />, label: 'Favourite Helpers', path: '/customer/favourites' },
    { icon: <StarOutlineIcon />, label: 'Ratings & Reviews', path: '/ratings' },
    { icon: <HelpOutlineIcon />, label: 'Help Center', path: null },
    { icon: <PolicyIcon />, label: 'Privacy Policy', path: null },
  ];

  return (
    <Box sx={{ pb: 4, maxWidth: 600, mx: 'auto' }}>
      {/* Profile Hero */}
      <Card sx={{
        p: 3, mb: 3, textAlign: 'center',
        background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
        color: 'white', borderRadius: 3
      }}>
        <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 1.5, bgcolor: 'rgba(255,255,255,0.2)', fontSize: 32, fontWeight: 800, border: '3px solid rgba(255,255,255,0.5)' }}>
          {user?.fullName?.[0] || 'U'}
        </Avatar>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>{user?.fullName || 'User Name'}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.85 }}>{user?.email || 'user@example.com'}</Typography>
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mt: 2 }}>
          <Chip label={user?.role || 'CUSTOMER'} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700 }} />
          <Chip label="✅ Verified" size="small" sx={{ bgcolor: 'rgba(34,197,94,0.3)', color: 'white', fontWeight: 700 }} />
        </Box>
      </Card>

      {/* Stats (Customer) */}
      {user?.role !== 'WORKER' && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {[
            { value: '24', label: 'Total Tasks' },
            { value: '4.8', label: 'Avg Rating Given' },
            { value: '₹4,800', label: 'Total Spent' },
          ].map(s => (
            <Grid item xs={4} key={s.label}>
              <Card sx={{ p: 1.5, textAlign: 'center' }}>
                <Typography variant="h5" sx={{ fontWeight: 900, color: 'primary.main' }}>{s.value}</Typography>
                <Typography variant="caption" color="text.secondary">{s.label}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Menu Items */}
      <Card sx={{ mb: 2 }}>
        <List disablePadding>
          {menuItems.map((item, i) => (
            <React.Fragment key={item.label}>
              <ListItemButton
                onClick={() => item.path && navigate(item.path)}
                sx={{ py: 1.5, px: 2 }}
              >
                <ListItemIcon sx={{ minWidth: 36, color: 'primary.main' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={<Typography variant="body2" sx={{ fontWeight: 600 }}>{item.label}</Typography>} />
                {item.chip && <Chip label={item.chip} size="small" color="success" sx={{ mr: 1, fontSize: 11 }} />}
                <ArrowForwardIosIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              </ListItemButton>
              {i < menuItems.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Card>

      {/* Dark Mode Toggle */}
      <Card sx={{ mb: 2, p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <DarkModeOutlinedIcon color="primary" />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>Dark Mode</Typography>
              <Typography variant="caption" color="text.secondary">Currently: {mode === 'dark' ? 'Dark' : 'Light'}</Typography>
            </Box>
          </Box>
          <Switch checked={mode === 'dark'} onChange={toggleColorMode} color="primary" />
        </Box>
      </Card>

      {/* Logout */}
      <Button
        variant="outlined" color="error" fullWidth size="large" startIcon={<LogoutIcon />}
        onClick={() => { logout(); navigate('/login'); }}
        sx={{ height: 52, fontWeight: 700, borderRadius: 2 }}
      >
        Sign Out
      </Button>
      <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block', mt: 2 }}>
        HelpMate AI v1.0.0 • © 2026 All rights reserved
      </Typography>
    </Box>
  );
}
