import React, { useState } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Button, Chip, Avatar,
  Rating, LinearProgress, IconButton, TextField, InputAdornment,
  ToggleButton, ToggleButtonGroup, Divider, Dialog, DialogContent, DialogTitle
} from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import StarIcon from '@mui/icons-material/Star';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PhoneIcon from '@mui/icons-material/Phone';
import ChatIcon from '@mui/icons-material/Chat';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNavigate } from 'react-router-dom';

const WORKERS = [
  {
    id: 1, name: 'Ramesh Kumar', avatar: 'R', rating: 4.9, reviews: 234, tasks: 432, distance: '0.8 km', eta: '8 min',
    skills: ['Grocery Shopping', 'Medicine Pickup', 'Cooking'], languages: ['Hindi', 'English', 'Marathi'],
    experience: '3 years', verified: true, available: true, price: '₹180/hr', badge: 'Top Rated'
  },
  {
    id: 2, name: 'Priya Sharma', avatar: 'P', rating: 4.8, reviews: 189, tasks: 321, distance: '1.2 km', eta: '12 min',
    skills: ['House Cleaning', 'Cooking', 'Hospital Assist'], languages: ['Hindi', 'Marathi'],
    experience: '2 years', verified: true, available: true, price: '₹200/hr', badge: 'Fast'
  },
  {
    id: 3, name: 'Suresh Das', avatar: 'S', rating: 4.7, reviews: 156, tasks: 267, distance: '1.8 km', eta: '15 min',
    skills: ['Hospital Assistance', 'Queue Standing', 'Luggage Moving'], languages: ['Hindi', 'Bengali'],
    experience: '4 years', verified: true, available: true, price: '₹160/hr', badge: 'Experienced'
  },
  {
    id: 4, name: 'Meena Patel', avatar: 'M', rating: 4.9, reviews: 312, tasks: 589, distance: '2.1 km', eta: '18 min',
    skills: ['Elderly Care', 'Cooking', 'Bill Payment'], languages: ['Gujarati', 'Hindi', 'English'],
    experience: '5 years', verified: true, available: false, price: '₹220/hr', badge: 'Super Helper'
  },
  {
    id: 5, name: 'Arjun Singh', avatar: 'A', rating: 4.6, reviews: 98, tasks: 145, distance: '2.5 km', eta: '20 min',
    skills: ['Pet Walking', 'Document Delivery', 'Luggage Moving'], languages: ['Hindi', 'Punjabi'],
    experience: '1.5 years', verified: true, available: true, price: '₹140/hr', badge: null
  },
];

const BADGE_COLORS = { 'Top Rated': '#F59E0B', 'Fast': '#22C55E', 'Experienced': '#7C3AED', 'Super Helper': '#EF4444' };

export default function WorkerListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [hiring, setHiring] = useState(null);

  const filtered = WORKERS.filter(w => {
    const matchSearch = w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === 'all' || (filter === 'available' && w.available) || (filter === 'top' && w.rating >= 4.8);
    return matchSearch && matchFilter;
  });

  const handleHire = (worker) => {
    setHiring(worker);
    setTimeout(() => {
      setHiring(null);
      navigate('/live-tracking');
    }, 1500);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Available Helpers</Typography>
          <Typography variant="body2" color="text.secondary">{filtered.length} verified helpers nearby</Typography>
        </Box>
      </Box>

      {/* Search & Filter */}
      <TextField
        fullWidth placeholder="Search by name or skill..." size="small" sx={{ mb: 2 }}
        value={search} onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>,
          sx: { borderRadius: 2 }
        }}
      />
      <ToggleButtonGroup value={filter} exclusive onChange={(e, v) => { if (v) setFilter(v); }} sx={{ mb: 3 }}>
        {[['all', 'All'], ['available', 'Available Now'], ['top', 'Top Rated']].map(([v, l]) => (
          <ToggleButton key={v} value={v} sx={{ borderRadius: 2, px: 2, py: 0.5, fontSize: 13 }}>{l}</ToggleButton>
        ))}
      </ToggleButtonGroup>

      {/* Worker Cards */}
      <Grid container spacing={2}>
        {filtered.map(worker => (
          <Grid item xs={12} key={worker.id}>
            <Card sx={{
              p: 2.5, transition: 'all 0.2s',
              '&:hover': { transform: 'translateY(-2px)', boxShadow: 6 },
              border: selected?.id === worker.id ? '2px solid' : '1px solid',
              borderColor: selected?.id === worker.id ? 'primary.main' : 'divider'
            }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                {/* Avatar */}
                <Box sx={{ position: 'relative' }}>
                  <Avatar sx={{ width: 60, height: 60, fontSize: 24, fontWeight: 800, bgcolor: 'primary.main' }}>
                    {worker.avatar}
                  </Avatar>
                  <Box sx={{
                    position: 'absolute', bottom: 2, right: 2,
                    width: 14, height: 14, borderRadius: '50%', border: '2px solid white',
                    bgcolor: worker.available ? '#22C55E' : '#94A3B8'
                  }} />
                </Box>

                {/* Info */}
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 0.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, fontSize: 17 }}>{worker.name}</Typography>
                    <VerifiedIcon sx={{ fontSize: 18, color: '#2563EB' }} />
                    {worker.badge && (
                      <Chip label={worker.badge} size="small" sx={{ bgcolor: BADGE_COLORS[worker.badge], color: 'white', fontWeight: 700, fontSize: 11 }} />
                    )}
                    <Chip label={worker.available ? 'Available' : 'Busy'} size="small"
                      color={worker.available ? 'success' : 'default'} />
                  </Box>

                  {/* Rating & Stats */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Rating value={worker.rating} precision={0.1} readOnly size="small" />
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{worker.rating}</Typography>
                      <Typography variant="caption" color="text.secondary">({worker.reviews} reviews)</Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">•</Typography>
                    <Typography variant="caption" color="text.secondary"><CheckCircleIcon sx={{ fontSize: 12, verticalAlign: 'middle', mr: 0.3 }} />{worker.tasks} tasks</Typography>
                    <Typography variant="caption" color="text.secondary">• {worker.experience}</Typography>
                  </Box>

                  {/* Distance & ETA */}
                  <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5, flexWrap: 'wrap' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                      <LocationOnIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>{worker.distance}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                      <AccessTimeIcon sx={{ fontSize: 16, color: 'success.main' }} />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>ETA {worker.eta}</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>{worker.price}</Typography>
                  </Box>

                  {/* Skills */}
                  <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mb: 1.5 }}>
                    {worker.skills.map(s => (
                      <Chip key={s} label={s} size="small" variant="outlined" sx={{ fontSize: 11, height: 22 }} />
                    ))}
                  </Box>

                  {/* Languages */}
                  <Typography variant="caption" color="text.secondary">
                    🗣️ {worker.languages.join(', ')}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Actions */}
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }} onClick={() => navigate('/chat-ai')}>
                  <ChatIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
                  <PhoneIcon fontSize="small" />
                </IconButton>
                <Button variant="outlined" size="small" onClick={() => setSelected(selected?.id === worker.id ? null : worker)}>
                  {selected?.id === worker.id ? 'Deselect' : 'View Profile'}
                </Button>
                <Button
                  variant="contained" size="small" disabled={!worker.available || hiring?.id === worker.id}
                  onClick={() => handleHire(worker)}
                  sx={{ fontWeight: 700, minWidth: 120 }}
                >
                  {hiring?.id === worker.id ? 'Booking...' : '✓ Hire Now'}
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filtered.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h6" color="text.secondary">No helpers match your search</Typography>
          <Button sx={{ mt: 2 }} onClick={() => { setSearch(''); setFilter('all'); }}>Clear Filters</Button>
        </Box>
      )}
    </Box>
  );
}
