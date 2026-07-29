import React, { useState } from 'react';
import {
  Box, Typography, Grid, Card, Chip, Button, Avatar, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Divider
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import WarningIcon from '@mui/icons-material/Warning';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import { useNavigate } from 'react-router-dom';

const RECENT_TASKS = [
  { id: 1, title: 'Grocery Shopping', customer: 'Anita K.', worker: 'Ramesh K.', amount: 280, status: 'COMPLETED' },
  { id: 2, title: 'Medicine Pickup', customer: 'Rajesh M.', worker: 'Priya S.', amount: 200, status: 'IN_PROGRESS' },
  { id: 3, title: 'House Cleaning', customer: 'Sunita D.', worker: 'Suresh D.', amount: 450, status: 'ASSIGNED' },
  { id: 4, title: 'Hospital Assist', customer: 'Gopal R.', worker: 'Pending', amount: 350, status: 'POSTED' },
];

const STATUS_COLORS = { COMPLETED: 'success', IN_PROGRESS: 'warning', ASSIGNED: 'primary', POSTED: 'default', CANCELLED: 'error' };

const REVENUE_DATA = [60000, 72000, 58000, 85000, 94000, 110000, 103000];
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MAX_REV = Math.max(...REVENUE_DATA);

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { icon: <PeopleIcon />, label: 'Total Customers', value: '1,240', change: '+12%', color: '#2563EB', bg: '#EFF6FF' },
    { icon: <WorkIcon />, label: 'Verified Helpers', value: '385', change: '+8%', color: '#14B8A6', bg: '#F0FDFA' },
    { icon: <AttachMoneyIcon />, label: 'Monthly Revenue', value: '₹1.85M', change: '+18%', color: '#22C55E', bg: '#F0FDF4' },
    { icon: <VerifiedUserIcon />, label: 'Pending Verify', value: '14', change: '-3', color: '#F59E0B', bg: '#FFFBEB' },
    { icon: <TrendingUpIcon />, label: 'Tasks This Month', value: '4,892', change: '+22%', color: '#7C3AED', bg: '#F5F3FF' },
    { icon: <ReportProblemIcon />, label: 'Fraud Alerts', value: '3', change: '-1', color: '#EF4444', bg: '#FFF1F2' },
  ];

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>Admin Control Panel</Typography>
        <Typography variant="body2" color="text.secondary">
          HelpMate AI — Enterprise Dashboard • {new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {stats.map((s, i) => (
          <Grid item xs={6} md={4} key={i}>
            <Card sx={{ p: 2.5, bgcolor: s.bg, border: 'none', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Box sx={{ p: 1, bgcolor: s.color, borderRadius: 2, color: 'white', display: 'flex' }}>{s.icon}</Box>
                <Chip label={s.change} size="small" sx={{
                  bgcolor: s.change.startsWith('+') ? '#DCFCE7' : '#FEF2F2',
                  color: s.change.startsWith('+') ? '#16A34A' : '#DC2626',
                  fontWeight: 700
                }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 900, color: s.color }}>{s.value}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{s.label}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Revenue Chart (CSS bar chart) */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Weekly Revenue</Typography>
            <Typography variant="body2" color="text.secondary">Jul 19–25, 2026</Typography>
          </Box>
          <Chip label="This Week: ₹5.82L" color="success" sx={{ fontWeight: 700 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 160 }}>
          {REVENUE_DATA.map((val, i) => (
            <Box key={i} sx={{ flex: 1, textAlign: 'center' }}>
              <Typography variant="caption" sx={{ display: 'block', mb: 0.5, fontWeight: 600, fontSize: 10, color: 'text.secondary' }}>
                ₹{(val / 1000).toFixed(0)}k
              </Typography>
              <Box sx={{
                height: `${(val / MAX_REV) * 120}px`, borderRadius: '6px 6px 0 0',
                background: i === REVENUE_DATA.length - 1
                  ? 'linear-gradient(180deg, #2563EB, #1D4ED8)'
                  : 'linear-gradient(180deg, #93C5FD, #BFDBFE)',
                transition: 'all 0.3s',
                cursor: 'pointer',
                '&:hover': { opacity: 0.8, transform: 'scaleY(1.05)', transformOrigin: 'bottom' }
              }} />
              <Typography variant="caption" sx={{ display: 'block', mt: 0.5, fontWeight: 600, color: i === REVENUE_DATA.length - 1 ? 'primary.main' : 'text.secondary' }}>
                {DAY_LABELS[i]}
              </Typography>
            </Box>
          ))}
        </Box>
      </Card>

      {/* Task Completion Rate */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Task Category Breakdown</Typography>
            {[
              { label: 'Grocery Shopping', pct: 28, color: '#2563EB' },
              { label: 'House Cleaning', pct: 22, color: '#14B8A6' },
              { label: 'Medicine Pickup', pct: 18, color: '#EF4444' },
              { label: 'Hospital Assist', pct: 15, color: '#F59E0B' },
              { label: 'Others', pct: 17, color: '#94A3B8' },
            ].map(s => (
              <Box key={s.label} sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.4 }}>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>{s.label}</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: s.color }}>{s.pct}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={s.pct}
                  sx={{ height: 6, borderRadius: 3, bgcolor: '#F1F5F9', '& .MuiLinearProgress-bar': { bgcolor: s.color } }} />
              </Box>
            ))}
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Platform Health</Typography>
            {[
              { label: 'Task Completion Rate', value: 94, color: '#22C55E', icon: '✅' },
              { label: 'Customer Satisfaction', value: 91, color: '#2563EB', icon: '😊' },
              { label: 'Helper Acceptance Rate', value: 87, color: '#14B8A6', icon: '👷' },
              { label: 'On-time Delivery', value: 89, color: '#F59E0B', icon: '⏱️' },
            ].map(s => (
              <Box key={s.label} sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.4 }}>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>{s.icon} {s.label}</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: s.color }}>{s.value}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={s.value}
                  sx={{ height: 6, borderRadius: 3, bgcolor: '#F1F5F9', '& .MuiLinearProgress-bar': { bgcolor: s.color } }} />
              </Box>
            ))}
          </Card>
        </Grid>
      </Grid>

      {/* Recent Tasks Table */}
      <Card sx={{ mb: 3 }}>
        <Box sx={{ p: 2.5, display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Recent Tasks</Typography>
          <Button size="small" variant="outlined">View All</Button>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                {['Task', 'Customer', 'Helper', 'Amount', 'Status'].map(h => (
                  <TableCell key={h} sx={{ fontWeight: 700, fontSize: 13 }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {RECENT_TASKS.map(task => (
                <TableRow key={task.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{task.title}</TableCell>
                  <TableCell>{task.customer}</TableCell>
                  <TableCell>{task.worker}</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'success.main' }}>₹{task.amount}</TableCell>
                  <TableCell>
                    <Chip label={task.status.replace('_', ' ')} size="small"
                      color={STATUS_COLORS[task.status] || 'default'} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Quick Admin Actions */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <Button variant="contained" color="warning" fullWidth size="large"
            startIcon={<VerifiedUserIcon />} onClick={() => navigate('/admin/verifications')}>
            Pending Verifications (14)
          </Button>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Button variant="contained" color="error" fullWidth size="large" startIcon={<ReportProblemIcon />}>
            Fraud Reports (3)
          </Button>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Button variant="outlined" fullWidth size="large" startIcon={<AttachMoneyIcon />}>
            Payment Management
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
