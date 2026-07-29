import React, { useState } from 'react';
import {
  Box, Typography, Card, Grid, Button, Divider, IconButton, LinearProgress, Chip
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { useNavigate } from 'react-router-dom';

const TRANSACTIONS = [
  { id: 1, title: 'Grocery Shopping', customer: 'Anita K.', amount: 280, date: 'Today, 2:30 PM', type: 'credit' },
  { id: 2, title: 'Medicine Pickup', customer: 'Rajesh M.', amount: 200, date: 'Today, 11:00 AM', type: 'credit' },
  { id: 3, title: 'Withdrawal', customer: 'To Bank Account', amount: 2000, date: 'Yesterday', type: 'debit' },
  { id: 4, title: 'House Cleaning', customer: 'Sunita D.', amount: 450, date: 'Jul 23', type: 'credit' },
  { id: 5, title: 'Queue Standing', customer: 'Mohan L.', amount: 220, date: 'Jul 22', type: 'credit' },
];

export default function EarningsPage() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState('week');

  const earningsData = {
    today: 480, week: 3200, month: 11400, total: 67800, walletBalance: 4320,
    weeklyTarget: 5000,
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Earnings & Wallet</Typography>
      </Box>

      {/* Wallet Balance Card */}
      <Card sx={{
        p: 3, mb: 3, background: 'linear-gradient(135deg, #1E1B4B, #2563EB)',
        color: 'white', borderRadius: 3
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <AccountBalanceWalletIcon />
          <Typography variant="body2">Wallet Balance</Typography>
        </Box>
        <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>₹{earningsData.walletBalance.toLocaleString()}</Typography>
        <Button variant="contained" sx={{ bgcolor: 'white', color: 'primary.dark', fontWeight: 700, mr: 1 }}>
          Withdraw to Bank
        </Button>
        <Button variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>
          View UPI
        </Button>
      </Card>

      {/* Period Selector */}
      <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
        {['today', 'week', 'month', 'total'].map(p => (
          <Chip key={p} label={p.charAt(0).toUpperCase() + p.slice(1)}
            clickable onClick={() => setPeriod(p)}
            color={period === p ? 'primary' : 'default'}
            sx={{ fontWeight: 600 }}
          />
        ))}
      </Box>

      {/* Earnings Amount */}
      <Card sx={{ p: 3, mb: 3, textAlign: 'center', bgcolor: '#F0FDF4', border: '1px solid #86EFAC' }}>
        <Typography variant="h2" sx={{ fontWeight: 900, color: 'success.main' }}>
          ₹{earningsData[period]?.toLocaleString() || 0}
        </Typography>
        <Typography variant="body2" color="text.secondary">{period === 'today' ? 'Today' : period === 'week' ? 'This Week' : period === 'month' ? 'This Month' : 'Total Lifetime'} Earnings</Typography>

        {period === 'week' && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption">Weekly Target: ₹{earningsData.weeklyTarget.toLocaleString()}</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                {Math.round((earningsData.week / earningsData.weeklyTarget) * 100)}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={(earningsData.week / earningsData.weeklyTarget) * 100}
              sx={{ height: 10, borderRadius: 5, bgcolor: '#DCFCE7', '& .MuiLinearProgress-bar': { bgcolor: 'success.main' } }}
            />
          </Box>
        )}
      </Card>

      {/* Stats Grid */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Tasks', value: 189, icon: '✅' },
          { label: 'Avg Per Task', value: '₹359', icon: '💰' },
          { label: 'Best Day', value: '₹1,240', icon: '🏆' },
          { label: 'This Week %', value: '+14%', icon: '📈' },
        ].map(s => (
          <Grid item xs={6} key={s.label}>
            <Card sx={{ p: 2, textAlign: 'center' }}>
              <Typography sx={{ fontSize: 28 }}>{s.icon}</Typography>
              <Typography variant="h5" sx={{ fontWeight: 900 }}>{s.value}</Typography>
              <Typography variant="caption" color="text.secondary">{s.label}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Transaction History */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Transaction History</Typography>
      {TRANSACTIONS.map(tx => (
        <Card key={tx.id} sx={{ p: 2, mb: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>{tx.title}</Typography>
              <Typography variant="caption" color="text.secondary">{tx.customer} • {tx.date}</Typography>
            </Box>
            <Typography
              variant="h6" sx={{ fontWeight: 800, color: tx.type === 'credit' ? 'success.main' : 'error.main' }}
            >
              {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
            </Typography>
          </Box>
        </Card>
      ))}
    </Box>
  );
}
