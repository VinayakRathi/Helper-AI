import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, Chip, Avatar, Button, LinearProgress, Divider, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PhoneIcon from '@mui/icons-material/Phone';
import ChatIcon from '@mui/icons-material/Chat';
import NavigationIcon from '@mui/icons-material/Navigation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { useNavigate } from 'react-router-dom';

const STATUS_STEPS = [
  { key: 'ACCEPTED', label: 'Task Accepted', desc: 'Ramesh Kumar accepted your request', icon: '✅' },
  { key: 'TRAVELLING', label: 'Helper on the Way', desc: 'Helper is travelling to your location', icon: '🚶' },
  { key: 'ARRIVED', label: 'Helper Arrived', desc: 'Helper has reached your location', icon: '📍' },
  { key: 'WORKING', label: 'Task in Progress', desc: 'Helper is completing your task', icon: '⚙️' },
  { key: 'COMPLETED', label: 'Task Completed', desc: 'Task finished successfully!', icon: '🎉' },
];

export default function LiveTrackingPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [eta, setEta] = useState(8);

  useEffect(() => {
    if (currentStep < 4) {
      const timer = setInterval(() => {
        setCurrentStep(s => {
          if (s < 4) {
            setEta(e => Math.max(0, e - 2));
            return s + 1;
          }
          clearInterval(timer);
          return s;
        });
      }, 5000); // Advance step every 5s for demo
      return () => clearInterval(timer);
    }
  }, []);

  return (
    <Box sx={{ pb: 4, maxWidth: 600, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Live Tracking</Typography>
          <Typography variant="body2" color="text.secondary">Grocery Shopping • Ramesh Kumar</Typography>
        </Box>
      </Box>

      {/* Map Placeholder */}
      <Card sx={{ mb: 3, overflow: 'hidden', height: 240, position: 'relative', borderRadius: 3 }}>
        <iframe
          title="live-map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=72.82,19.08,72.92,19.18&layer=mapnik&marker=19.13,72.87"
          style={{ width: '100%', height: '100%', border: 0 }}
        />
        {/* ETA Overlay */}
        <Box sx={{
          position: 'absolute', top: 12, right: 12,
          bgcolor: 'white', borderRadius: 2, p: 1.5, boxShadow: 3,
          textAlign: 'center', minWidth: 80
        }}>
          <Typography variant="h5" sx={{ fontWeight: 900, color: 'primary.main' }}>{eta}</Typography>
          <Typography variant="caption" color="text.secondary">min ETA</Typography>
        </Box>
        {/* Status Pill */}
        <Box sx={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)' }}>
          <Chip
            label={STATUS_STEPS[currentStep]?.label || 'Tracking...'}
            color={currentStep === 4 ? 'success' : 'primary'}
            sx={{ fontWeight: 700, px: 1 }}
          />
        </Box>
      </Card>

      {/* Worker Info */}
      <Card sx={{ p: 2.5, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 800, width: 52, height: 52 }}>R</Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 800 }}>Ramesh Kumar</Typography>
            <Typography variant="body2" color="text.secondary">⭐ 4.9 • 432 tasks • 0.8 km away</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton size="medium" sx={{ bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }}>
              <PhoneIcon />
            </IconButton>
            <IconButton size="medium" sx={{ bgcolor: 'secondary.main', color: 'white', '&:hover': { bgcolor: 'secondary.dark' } }}
              onClick={() => navigate('/chat-ai')}>
              <ChatIcon />
            </IconButton>
          </Box>
        </Box>
      </Card>

      {/* Status Timeline */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Task Status</Typography>
        {STATUS_STEPS.map((step, i) => {
          const isDone = i < currentStep;
          const isActive = i === currentStep;
          return (
            <Box key={step.key} sx={{ display: 'flex', gap: 2, mb: i < STATUS_STEPS.length - 1 ? 2 : 0 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Box sx={{
                  width: 36, height: 36, borderRadius: '50%', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: 16,
                  bgcolor: isDone ? 'success.main' : isActive ? 'primary.main' : '#F1F5F9',
                  color: isDone || isActive ? 'white' : 'text.secondary',
                  border: isActive ? '3px solid' : 'none',
                  borderColor: 'primary.light',
                  boxShadow: isActive ? '0 0 0 6px rgba(37,99,235,0.15)' : 'none',
                  transition: 'all 0.3s',
                  fontWeight: 700
                }}>
                  {isDone ? '✓' : step.icon}
                </Box>
                {i < STATUS_STEPS.length - 1 && (
                  <Box sx={{ width: 2, height: 32, bgcolor: isDone ? 'success.main' : '#E2E8F0', my: 0.5, transition: 'all 0.3s' }} />
                )}
              </Box>
              <Box sx={{ flex: 1, pt: 0.5 }}>
                <Typography variant="body2" sx={{
                  fontWeight: isActive ? 800 : isDone ? 700 : 500,
                  color: isDone || isActive ? 'text.primary' : 'text.disabled'
                }}>
                  {step.label}
                </Typography>
                {(isDone || isActive) && (
                  <Typography variant="caption" color="text.secondary">{step.desc}</Typography>
                )}
              </Box>
            </Box>
          );
        })}

        {currentStep === 4 && (
          <Button
            variant="contained" color="success" fullWidth size="large"
            sx={{ mt: 3, height: 52, fontWeight: 700 }}
            onClick={() => navigate('/payment')}
          >
            Proceed to Payment →
          </Button>
        )}
      </Card>

      {/* Task Summary */}
      <Card sx={{ p: 2.5 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>Task Summary</Typography>
        {[
          { label: 'Service', value: 'Grocery Shopping' },
          { label: 'Location', value: 'DMart Andheri West, Mumbai' },
          { label: 'Amount', value: '₹280' },
        ].map(item => (
          <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
            <Typography variant="caption" color="text.secondary">{item.label}</Typography>
            <Typography variant="caption" sx={{ fontWeight: 700 }}>{item.value}</Typography>
          </Box>
        ))}
      </Card>
    </Box>
  );
}
