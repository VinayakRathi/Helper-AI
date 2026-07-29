import React, { useState } from 'react';
import {
  Box, Typography, Card, Button, Radio, RadioGroup, FormControlLabel,
  Divider, TextField, Alert, IconButton, Grid, Chip
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from 'react-router-dom';

const PAYMENT_METHODS = [
  { value: 'upi', label: '📱 UPI', desc: 'Pay via PhonePe, GPay, Paytm', popular: true },
  { value: 'card', label: '💳 Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
  { value: 'netbanking', label: '🏦 Net Banking', desc: 'All major banks supported' },
  { value: 'wallet', label: '👜 HelpMate Wallet', desc: 'Balance: ₹2,340 available', highlight: true },
  { value: 'cash', label: '💵 Cash on Delivery', desc: 'Pay after task completion' },
];

export default function PaymentPage() {
  const navigate = useNavigate();
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [loading, setLoading] = useState(false);

  const amount = 280;
  const platformFee = 14;
  const tax = Math.round(amount * 0.05);
  const total = amount + platformFee + tax;

  const handlePay = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    navigate('/payment-success', { state: { amount: total, method, taskTitle: 'Grocery Shopping' } });
  };

  return (
    <Box sx={{ maxWidth: 560, mx: 'auto', pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Secure Payment</Typography>
        <LockIcon sx={{ ml: 1, fontSize: 18, color: 'success.main' }} />
      </Box>

      {/* Order Summary */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Order Summary</Typography>
        {[
          { label: 'Grocery Shopping', value: `₹${amount}` },
          { label: 'Platform Fee', value: `₹${platformFee}` },
          { label: 'GST (5%)', value: `₹${tax}` },
        ].map(item => (
          <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
            <Typography variant="body2" color="text.secondary">{item.label}</Typography>
            <Typography variant="body2">{item.value}</Typography>
          </Box>
        ))}
        <Divider sx={{ my: 1.5 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Total</Typography>
          <Typography variant="h6" sx={{ fontWeight: 900, color: 'primary.main' }}>₹{total}</Typography>
        </Box>
      </Card>

      {/* Payment Methods */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Select Payment Method</Typography>
        <RadioGroup value={method} onChange={(e) => setMethod(e.target.value)}>
          {PAYMENT_METHODS.map(m => (
            <Box
              key={m.value}
              onClick={() => setMethod(m.value)}
              sx={{
                p: 2, mb: 1.5, borderRadius: 2, border: '2px solid',
                borderColor: method === m.value ? 'primary.main' : 'divider',
                bgcolor: method === m.value ? '#EFF6FF' : 'background.paper',
                cursor: 'pointer', transition: 'all 0.15s',
                '&:hover': { borderColor: 'primary.light' }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Radio value={m.value} size="small" sx={{ p: 0.5 }} />
                <Box sx={{ ml: 1.5, flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{m.label}</Typography>
                    {m.popular && <Chip label="Popular" size="small" color="primary" sx={{ fontSize: 10, height: 18 }} />}
                    {m.highlight && <Chip label="Recommended" size="small" color="success" sx={{ fontSize: 10, height: 18 }} />}
                  </Box>
                  <Typography variant="caption" color="text.secondary">{m.desc}</Typography>
                </Box>
              </Box>

              {/* UPI Input */}
              {method === 'upi' && m.value === 'upi' && (
                <TextField
                  label="Enter UPI ID" size="small" fullWidth
                  sx={{ mt: 1.5 }} value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@paytm"
                />
              )}
            </Box>
          ))}
        </RadioGroup>
      </Card>

      <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
        🔒 256-bit SSL Encrypted • 100% Safe & Secure Payment
      </Alert>

      <Button
        variant="contained" fullWidth size="large"
        onClick={handlePay} disabled={loading}
        sx={{
          height: 56, fontWeight: 800, fontSize: 18, borderRadius: 2,
          background: 'linear-gradient(90deg, #22C55E, #16A34A)',
          boxShadow: '0 4px 20px rgba(34, 197, 94, 0.4)',
          '&:hover': { boxShadow: '0 6px 24px rgba(34, 197, 94, 0.5)' }
        }}
      >
        {loading ? 'Processing...' : `💳 Pay ₹${total}`}
      </Button>
    </Box>
  );
}
