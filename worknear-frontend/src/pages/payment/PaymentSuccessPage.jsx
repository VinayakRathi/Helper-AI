import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, Button, Divider, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DownloadIcon from '@mui/icons-material/Download';
import HomeIcon from '@mui/icons-material/Home';
import StarIcon from '@mui/icons-material/Star';
import { useNavigate, useLocation } from 'react-router-dom';

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [animate, setAnimate] = useState(false);

  const amount = location.state?.amount || 308;
  const method = location.state?.method || 'upi';
  const taskTitle = location.state?.taskTitle || 'Grocery Shopping';
  const txnId = 'WN' + Date.now().toString().slice(-8);
  const date = new Date().toLocaleString('en-IN');

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)',
      px: 2, py: 4
    }}>
      <Card sx={{ maxWidth: 420, width: '100%', p: 4, borderRadius: 4, textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}>
        {/* Animated Success Icon */}
        <Box sx={{
          transform: animate ? 'scale(1)' : 'scale(0)',
          transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          mb: 2
        }}>
          <Box sx={{
            width: 100, height: 100, borderRadius: '50%', bgcolor: '#22C55E',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            mx: 'auto', mb: 2,
            boxShadow: '0 0 0 16px rgba(34, 197, 94, 0.15)',
            animation: animate ? 'ripple 1.5s ease-out' : 'none',
            '@keyframes ripple': {
              '0%': { boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.4)' },
              '100%': { boxShadow: '0 0 0 30px rgba(34, 197, 94, 0)' }
            }
          }}>
            <CheckCircleIcon sx={{ fontSize: 56, color: 'white' }} />
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 900, color: 'success.main', mb: 0.5 }}>
          Payment Successful! 🎉
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Your task payment has been processed
        </Typography>

        {/* Amount */}
        <Box sx={{ bgcolor: '#F0FDF4', borderRadius: 3, p: 2.5, mb: 3, border: '2px solid #86EFAC' }}>
          <Typography variant="body2" color="text.secondary">Amount Paid</Typography>
          <Typography variant="h3" sx={{ fontWeight: 900, color: 'success.main' }}>₹{amount}</Typography>
          <Chip label={method.toUpperCase()} size="small" color="success" sx={{ mt: 0.5, fontWeight: 700 }} />
        </Box>

        {/* Receipt Details */}
        <Box sx={{ textAlign: 'left', mb: 3 }}>
          {[
            { label: 'Transaction ID', value: txnId },
            { label: 'Task', value: taskTitle },
            { label: 'Date & Time', value: date },
            { label: 'Status', value: '✅ Completed' },
          ].map(item => (
            <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" color="text.secondary">{item.label}</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>{item.value}</Typography>
            </Box>
          ))}
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Rate Worker */}
        <Box sx={{ mb: 3, p: 2, bgcolor: '#FFFBEB', borderRadius: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>⭐ Rate your helper</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
            {[1, 2, 3, 4, 5].map(s => (
              <StarIcon key={s} sx={{ fontSize: 32, color: '#F59E0B', cursor: 'pointer', '&:hover': { transform: 'scale(1.2)' }, transition: 'transform 0.1s' }} />
            ))}
          </Box>
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button variant="outlined" fullWidth startIcon={<DownloadIcon />} size="large">
            Invoice
          </Button>
          <Button
            variant="contained" fullWidth startIcon={<HomeIcon />} size="large"
            onClick={() => navigate('/customer')}
            sx={{ fontWeight: 700 }}
          >
            Go Home
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
