import React, { useState } from 'react';
import { Box, Typography, Card, Button, Divider, IconButton, Grid, Chip } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useNavigate } from 'react-router-dom';

const TRANSACTIONS = [
  { id: 1, title: 'Grocery Shopping', type: 'debit', amount: 280, date: 'Today, 2:30 PM', note: 'Task payment' },
  { id: 2, title: 'Wallet Top-up', type: 'credit', amount: 1000, date: 'Today, 9:00 AM', note: 'UPI Top-up' },
  { id: 3, title: 'Medicine Pickup', type: 'debit', amount: 200, date: 'Yesterday', note: 'Task payment' },
  { id: 4, title: 'Refund - Cancelled', type: 'credit', amount: 350, date: 'Jul 22', note: 'Task cancelled refund' },
  { id: 5, title: 'House Cleaning', type: 'debit', amount: 450, date: 'Jul 21', note: 'Task payment' },
];

export default function WalletPage() {
  const navigate = useNavigate();
  const [balance] = useState(2340);

  return (
    <Box sx={{ maxWidth: 560, mx: 'auto', pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Wallet</Typography>
      </Box>

      {/* Balance Card */}
      <Card sx={{
        p: 4, mb: 3, background: 'linear-gradient(135deg, #1E1B4B, #312E81, #2563EB)',
        color: 'white', borderRadius: 3, textAlign: 'center'
      }}>
        <AccountBalanceWalletIcon sx={{ fontSize: 40, mb: 1, opacity: 0.85 }} />
        <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>Available Balance</Typography>
        <Typography variant="h2" sx={{ fontWeight: 900, mb: 3 }}>₹{balance.toLocaleString()}</Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Button variant="contained" fullWidth sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, fontWeight: 700 }}>
              + Add Money
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button variant="contained" fullWidth onClick={() => navigate('/payment')} sx={{ bgcolor: 'white', color: 'primary.dark', fontWeight: 700, '&:hover': { bgcolor: '#F1F5F9' } }}>
              Pay Now
            </Button>
          </Grid>
        </Grid>
      </Card>

      {/* Quick Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Spent', value: '₹8,240', color: '#EF4444', icon: '📤' },
          { label: 'Total Added', value: '₹10,580', color: '#22C55E', icon: '📥' },
          { label: 'Cashback', value: '₹340', color: '#F59E0B', icon: '🎁' },
        ].map(s => (
          <Grid item xs={4} key={s.label}>
            <Card sx={{ p: 1.5, textAlign: 'center' }}>
              <Typography sx={{ fontSize: 22 }}>{s.icon}</Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: s.color }}>{s.value}</Typography>
              <Typography variant="caption" color="text.secondary">{s.label}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Transaction History */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Transaction History</Typography>
      {TRANSACTIONS.map((tx) => (
        <Card key={tx.id} sx={{ p: 2, mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{
              p: 1, borderRadius: 2, flexShrink: 0,
              bgcolor: tx.type === 'credit' ? '#F0FDF4' : '#FFF1F2',
              color: tx.type === 'credit' ? '#22C55E' : '#EF4444'
            }}>
              {tx.type === 'credit' ? <ArrowDownwardIcon /> : <ArrowUpwardIcon />}
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>{tx.title}</Typography>
              <Typography variant="caption" color="text.secondary">{tx.note} • {tx.date}</Typography>
            </Box>
            <Typography variant="h6" sx={{
              fontWeight: 800,
              color: tx.type === 'credit' ? 'success.main' : 'error.main'
            }}>
              {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
            </Typography>
          </Box>
        </Card>
      ))}
    </Box>
  );
}
