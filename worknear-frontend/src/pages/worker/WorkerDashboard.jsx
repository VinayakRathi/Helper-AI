import React, { useState } from 'react';
import {
  Box, Typography, Grid, Card, Switch, FormControlLabel, Button,
  Chip, Avatar, LinearProgress, IconButton, Divider, Badge
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import WorkIcon from '@mui/icons-material/Work';
import NavigationIcon from '@mui/icons-material/Navigation';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { workerApi } from '../../api/workerApi';

const PENDING_JOBS = [
  { id: 1, title: 'Grocery Shopping', customer: 'Anita K.', price: 250, distance: '0.8 km', urgency: 'NORMAL', category: 'GROCERY' },
  { id: 2, title: 'Medicine Pickup', customer: 'Rajesh M.', price: 180, distance: '1.2 km', urgency: 'URGENT', category: 'MEDICINE' },
];

export default function WorkerDashboard() {
  const { user } = useAuth();
  const [online, setOnline] = useState(true);
  const [earnings] = useState({ today: 680, week: 3200, month: 11400, total: 67800, rating: 4.9, tasks: 189 });
  const navigate = useNavigate();

  const handleToggle = async () => {
    try {
      const res = await workerApi.toggleAvailability();
      if (res.success && res.data) setOnline(res.data.available);
      else setOnline(o => !o);
    } catch { setOnline(o => !o); }
  };

  const statsCards = [
    { icon: '₹', label: "Today's Earnings", value: `₹${earnings.today}`, color: '#2563EB', bg: '#EFF6FF' },
    { icon: '✅', label: 'Tasks Done', value: earnings.tasks, color: '#22C55E', bg: '#F0FDF4' },
    { icon: '⭐', label: 'Rating', value: earnings.rating, color: '#F59E0B', bg: '#FFFBEB' },
    { icon: '💰', label: 'This Month', value: `₹${earnings.month.toLocaleString()}`, color: '#14B8A6', bg: '#F0FDFA' },
  ];

  return (
    <Box sx={{ pb: 6 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="body2" color="text.secondary">Helper Dashboard</Typography>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            {user?.fullName?.split(' ')[0] || 'Helper'} 👷
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton onClick={() => navigate('/notifications')} sx={{ bgcolor: 'background.paper', boxShadow: 1 }}>
            <Badge badgeContent={2} color="error"><NotificationsNoneIcon /></Badge>
          </IconButton>
          <Avatar onClick={() => navigate('/profile')} sx={{ cursor: 'pointer', bgcolor: 'secondary.main', fontWeight: 700 }}>
            {user?.fullName?.[0] || 'W'}
          </Avatar>
        </Box>
      </Box>

      {/* Online Toggle Banner */}
      <Card sx={{
        p: 3, mb: 3, borderRadius: 3,
        background: online
          ? 'linear-gradient(135deg, #16A34A, #15803D)'
          : 'linear-gradient(135deg, #475569, #334155)',
        color: 'white'
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {online ? '🟢 You are ONLINE' : '⚫ You are OFFLINE'}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.85 }}>
              {online ? 'Receiving job requests near your location' : 'Toggle to start receiving tasks'}
            </Typography>
          </Box>
          <Switch
            checked={online} onChange={handleToggle}
            sx={{
              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: 'rgba(255,255,255,0.4)' },
              '& .MuiSwitch-thumb': { bgcolor: 'white' }
            }}
          />
        </Box>
        {online && (
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Chip label="📍 Mumbai, Andheri" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} />
            <Chip label="2 requests pending" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white', fontWeight: 700 }} />
          </Box>
        )}
      </Card>

      {/* Stats Grid */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {statsCards.map((s, i) => (
          <Grid item xs={6} key={i}>
            <Card sx={{ p: 2.5, bgcolor: s.bg, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: s.color, mb: 0.5 }}>{s.value}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{s.label}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Wallet Card */}
      <Card sx={{
        p: 3, mb: 3, background: 'linear-gradient(135deg, #312E81, #2563EB)',
        color: 'white', borderRadius: 3
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <AccountBalanceWalletIcon />
              <Typography variant="body2" sx={{ opacity: 0.85 }}>Wallet Balance</Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>₹4,320.00</Typography>
          </Box>
          <Button variant="contained" sx={{ bgcolor: 'white', color: 'primary.dark', fontWeight: 700 }}
            onClick={() => navigate('/wallet')}>
            Withdraw
          </Button>
        </Box>
      </Card>

      {/* Performance Score */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Performance Score</Typography>
          <Chip icon={<EmojiEventsIcon />} label="Gold Helper" color="warning" size="small" />
        </Box>
        {[
          { label: 'Task Completion', value: 96, color: '#22C55E' },
          { label: 'On-time Arrival', value: 92, color: '#2563EB' },
          { label: 'Customer Rating', value: 98, color: '#F59E0B' },
        ].map(s => (
          <Box key={s.label} sx={{ mb: 1.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{s.label}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: s.color }}>{s.value}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={s.value} sx={{ height: 8, borderRadius: 4, bgcolor: '#F1F5F9', '& .MuiLinearProgress-bar': { bgcolor: s.color } }} />
          </Box>
        ))}
      </Card>

      {/* Pending Jobs */}
      {PENDING_JOBS.length > 0 && (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Pending Job Requests</Typography>
            <Chip label={PENDING_JOBS.length} color="primary" size="small" />
          </Box>
          {PENDING_JOBS.map(job => (
            <Card key={job.id} sx={{ p: 2, mb: 2, border: '1px solid', borderColor: 'divider' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Chip label={job.category} size="small" color="primary" variant="outlined" />
                <Chip label={job.urgency} size="small"
                  color={job.urgency === 'URGENT' ? 'error' : 'default'} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{job.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                By {job.customer} • {job.distance} away
              </Typography>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 800, mb: 2 }}>₹{job.price}</Typography>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button variant="outlined" color="error" fullWidth size="small">Decline</Button>
                <Button variant="contained" color="success" fullWidth size="small"
                  onClick={() => navigate('/live-tracking')}>
                  ✓ Accept Job
                </Button>
              </Box>
            </Card>
          ))}
        </>
      )}

      {/* Quick Actions */}
      <Grid container spacing={2}>
        {[
          { label: 'View Jobs', icon: <WorkIcon />, path: '/worker/jobs', color: 'primary' },
          { label: 'Earnings', icon: <TrendingUpIcon />, path: '/worker/earnings', color: 'success' },
          { label: 'Navigate', icon: <NavigationIcon />, path: '/live-tracking', color: 'secondary' },
          { label: 'Ratings', icon: <StarIcon />, path: '/ratings', color: 'warning' },
        ].map(a => (
          <Grid item xs={6} key={a.label}>
            <Button fullWidth variant="outlined" color={a.color} startIcon={a.icon}
              onClick={() => navigate(a.path)}
              sx={{ py: 1.5, fontWeight: 700, borderRadius: 2 }}>
              {a.label}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
