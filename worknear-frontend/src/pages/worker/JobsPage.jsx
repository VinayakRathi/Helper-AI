import React, { useState } from 'react';
import {
  Box, Typography, Card, Chip, Button, Divider, IconButton, Tab, Tabs
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useNavigate } from 'react-router-dom';

const JOBS = {
  available: [
    { id: 1, title: 'Grocery Shopping', customer: 'Anita Kapoor', price: 280, distance: '0.8 km', urgency: 'NORMAL', cat: 'GROCERY', desc: 'Buy vegetables, milk, 2kg rice from DMart Andheri.' },
    { id: 2, title: 'Medicine Pickup', customer: 'Rajesh Mehta', price: 200, distance: '1.2 km', urgency: 'URGENT', cat: 'MEDICINE', desc: 'Pickup prescribed medicines from Apollo Pharmacy.' },
    { id: 3, title: 'House Cleaning', customer: 'Sunita Devi', price: 450, distance: '2.1 km', urgency: 'LOW', cat: 'CLEANING', desc: '2BHK apartment full cleaning required, 3 hours.' },
  ],
  completed: [
    { id: 4, title: 'Queue Standing', customer: 'Mohan Lal', price: 220, date: 'Yesterday', rating: 5, cat: 'QUEUE' },
    { id: 5, title: 'Document Delivery', customer: 'Priti Soni', price: 180, date: '2 days ago', rating: 4, cat: 'DOCUMENT' },
  ]
};

const URGENCY_COLOR = { LOW: 'success', NORMAL: 'primary', URGENT: 'warning', EMERGENCY: 'error' };

export default function JobsPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [accepted, setAccepted] = useState({});

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Job Board</Typography>
      </Box>

      <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label={`Available (${JOBS.available.length})`} />
        <Tab label={`Completed (${JOBS.completed.length})`} />
      </Tabs>

      {tab === 0 && JOBS.available.map(job => (
        <Card key={job.id} sx={{ p: 2.5, mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Chip label={job.cat} size="small" variant="outlined" color="primary" />
            <Chip label={job.urgency} size="small" color={URGENCY_COLOR[job.urgency]} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{job.title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{job.desc}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Typography variant="body2" color="text.secondary">👤 {job.customer}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
              <LocationOnIcon sx={{ fontSize: 16, color: 'primary.main' }} />
              <Typography variant="body2">{job.distance}</Typography>
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>₹{job.price}</Typography>
          </Box>
          {accepted[job.id] ? (
            <Button variant="contained" color="success" fullWidth onClick={() => navigate('/live-tracking')}>
              ✅ Accepted — Navigate to Customer
            </Button>
          ) : (
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button variant="outlined" color="error" fullWidth>Decline</Button>
              <Button variant="contained" fullWidth onClick={() => setAccepted({ ...accepted, [job.id]: true })}>
                ✓ Accept Job
              </Button>
            </Box>
          )}
        </Card>
      ))}

      {tab === 1 && JOBS.completed.map(job => (
        <Card key={job.id} sx={{ p: 2.5, mb: 2, opacity: 0.85 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Chip label={job.cat} size="small" variant="outlined" />
            <Chip label="Completed" size="small" color="success" />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{job.title}</Typography>
          <Typography variant="body2" color="text.secondary">👤 {job.customer} • {job.date}</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'success.main' }}>+₹{job.price}</Typography>
            <Typography variant="body2">{'⭐'.repeat(job.rating)} ({job.rating}/5)</Typography>
          </Box>
        </Card>
      ))}
    </Box>
  );
}
