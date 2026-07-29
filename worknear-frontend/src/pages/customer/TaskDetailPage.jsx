import React from 'react';
import { Box, Typography, Card, Chip, Button, Avatar, Divider, IconButton, Grid } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useNavigate, useParams } from 'react-router-dom';

export default function TaskDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock task data
  const task = {
    id, title: 'Grocery Shopping from DMart', category: 'GROCERY',
    status: 'IN_PROGRESS', urgency: 'NORMAL', description: 'Buy 2kg rice, 1L milk, eggs, vegetables and bread.',
    address: 'DMart, Andheri West, Mumbai', budget: 250, createdAt: '2026-07-25 10:30 AM',
    worker: { name: 'Ramesh Kumar', avatar: 'R', rating: 4.9, phone: '+91 98765 43210' }
  };

  const STATUS_COLOR = { POSTED: 'default', ASSIGNED: 'primary', IN_PROGRESS: 'warning', COMPLETED: 'success', CANCELLED: 'error' };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Task Details</Typography>
      </Box>

      <Card sx={{ p: 3, mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Chip label={task.category} color="primary" variant="outlined" />
          <Chip label={task.status.replace('_', ' ')} color={STATUS_COLOR[task.status] || 'default'} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>{task.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{task.description}</Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          {[
            { icon: <LocationOnIcon color="primary" />, label: 'Location', value: task.address },
            { icon: <AccessTimeIcon color="secondary" />, label: 'Posted', value: task.createdAt },
            { label: 'Budget', value: `₹${task.budget}`, bold: true },
            { label: 'Urgency', value: task.urgency },
          ].map((item, i) => (
            <Grid item xs={6} key={i}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                {item.icon}
                <Box>
                  <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: item.bold ? 800 : 600, color: item.bold ? 'primary.main' : 'text.primary' }}>
                    {item.value}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Card>

      {task.worker && (
        <Card sx={{ p: 3, mb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Assigned Helper</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700, width: 50, height: 50 }}>{task.worker.avatar}</Avatar>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography sx={{ fontWeight: 700 }}>{task.worker.name}</Typography>
                <VerifiedIcon sx={{ fontSize: 16, color: '#2563EB' }} />
              </Box>
              <Typography variant="body2" color="text.secondary">⭐ {task.worker.rating} • {task.worker.phone}</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button variant="outlined" size="small" onClick={() => navigate('/live-tracking')}>📍 Track</Button>
              <Button variant="outlined" size="small" onClick={() => navigate('/chat-ai')}>💬 Chat</Button>
            </Box>
          </Box>
        </Card>
      )}

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button variant="outlined" color="error" fullWidth>Cancel Task</Button>
        <Button variant="contained" fullWidth onClick={() => navigate('/payment')}>Pay ₹{task.budget}</Button>
      </Box>
    </Box>
  );
}
