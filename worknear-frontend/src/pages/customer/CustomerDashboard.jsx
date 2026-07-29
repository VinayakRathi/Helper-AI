import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Grid, Card, CardContent, Button, Chip, Avatar, IconButton,
  InputBase, Paper, LinearProgress, Badge, Fab
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import VerifiedIcon from '@mui/icons-material/Verified';
import StarIcon from '@mui/icons-material/Star';
import SosIcon from '@mui/icons-material/Sos';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { taskApi } from '../../api/taskApi';

const SERVICES = [
  { title: 'Grocery Shopping', icon: '🛒', color: '#EFF6FF', iconBg: '#2563EB', cat: 'GROCERY' },
  { title: 'Medicine Pickup', icon: '💊', color: '#FFF1F2', iconBg: '#EF4444', cat: 'MEDICINE' },
  { title: 'House Cleaning', icon: '🧹', color: '#F0FDF4', iconBg: '#22C55E', cat: 'CLEANING' },
  { title: 'Cooking', icon: '🍳', color: '#FFFBEB', iconBg: '#F59E0B', cat: 'COOKING' },
  { title: 'Hospital Assist', icon: '🏥', color: '#FFF1F2', iconBg: '#EF4444', cat: 'HOSPITAL' },
  { title: 'Bill Payment', icon: '💳', color: '#F5F3FF', iconBg: '#7C3AED', cat: 'BILLS' },
  { title: 'Queue Standing', icon: '🧍', color: '#ECFDF5', iconBg: '#14B8A6', cat: 'QUEUE' },
  { title: 'Pet Walking', icon: '🐕', color: '#FFFBEB', iconBg: '#F59E0B', cat: 'PET' },
  { title: 'Luggage Moving', icon: '🧳', color: '#EFF6FF', iconBg: '#2563EB', cat: 'LUGGAGE' },
  { title: 'Doc Delivery', icon: '📄', color: '#F0FDF4', iconBg: '#22C55E', cat: 'DOCUMENT' },
];

const NEARBY_WORKERS = [
  { id: 1, name: 'Ramesh Kumar', avatar: 'R', rating: 4.9, tasks: 234, distance: '0.8 km', eta: '8 min', skills: ['Cleaning', 'Cooking'], verified: true },
  { id: 2, name: 'Priya Sharma', avatar: 'P', rating: 4.8, tasks: 189, distance: '1.2 km', eta: '12 min', skills: ['Grocery', 'Medicine'], verified: true },
  { id: 3, name: 'Suresh Das', avatar: 'S', rating: 4.7, tasks: 156, distance: '1.8 km', eta: '15 min', skills: ['Hospital', 'Queue'], verified: true },
];

export default function CustomerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTasks, setActiveTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await taskApi.getTasks({});
      if (res.success && res.data) setActiveTasks(res.data);
    } catch (err) { /* backend may not be running yet */ }
    finally { setLoading(false); }
  };

  const filteredServices = SERVICES.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ pb: 6 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="body2" color="text.secondary">{greeting} 👋</Typography>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            {user?.fullName?.split(' ')[0] || 'Welcome'}!
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton onClick={() => navigate('/notifications')} sx={{ bgcolor: 'background.paper', boxShadow: 1 }}>
            <Badge badgeContent={3} color="error">
              <NotificationsNoneIcon />
            </Badge>
          </IconButton>
          <Avatar
            onClick={() => navigate('/profile')}
            sx={{ cursor: 'pointer', bgcolor: 'primary.main', width: 40, height: 40, fontWeight: 700 }}
          >
            {user?.fullName?.[0] || 'U'}
          </Avatar>
        </Box>
      </Box>

      {/* Location Bar */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, p: 1.5, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        <LocationOnIcon color="primary" sx={{ mr: 1, fontSize: 20 }} />
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>Mumbai, Maharashtra</Typography>
        <Chip label="Change" size="small" sx={{ ml: 'auto', cursor: 'pointer' }} />
      </Box>

      {/* Hero Banner */}
      <Card sx={{
        mb: 3, overflow: 'hidden',
        background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 50%, #1E40AF 100%)',
        color: 'white', borderRadius: 3
      }}>
        <CardContent sx={{ p: 3, pb: '20px !important' }}>
          <Grid container alignItems="center">
            <Grid item xs={8}>
              <Chip label="🤖 AI-Powered" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mb: 1, fontWeight: 600 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5, lineHeight: 1.2 }}>
                Get help for any<br />everyday task
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.85 }}>
                Police-verified helpers • AI price estimation
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Button
                  variant="contained" size="medium" startIcon={<AddIcon />}
                  onClick={() => navigate('/customer/post-task')}
                  sx={{ bgcolor: 'white', color: 'primary.dark', fontWeight: 700, borderRadius: 2, '&:hover': { bgcolor: '#F1F5F9' } }}
                >
                  Post a Task
                </Button>
              </Box>
            </Grid>
            <Grid item xs={4} sx={{ textAlign: 'right' }}>
              <Typography sx={{ fontSize: 60 }}>🤝</Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Search */}
      <Paper elevation={2} sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1, mb: 3, borderRadius: 3 }}>
        <SearchIcon color="action" sx={{ mr: 1 }} />
        <InputBase
          placeholder="Search for a service..."
          fullWidth value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ fontSize: 14 }}
        />
      </Paper>

      {/* Services Grid */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Popular Services</Typography>
        <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/customer/post-task')}>View all</Button>
      </Box>
      {loading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}
      <Grid container spacing={1.5} sx={{ mb: 4 }}>
        {filteredServices.map((item) => (
          <Grid item xs={4} sm={2.4} key={item.cat}>
            <Card
              onClick={() => navigate('/customer/post-task', { state: { category: item.cat } })}
              sx={{
                p: 1.5, textAlign: 'center', cursor: 'pointer', bgcolor: item.color,
                border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                transition: 'all 0.2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }
              }}
            >
              <Box sx={{
                width: 44, height: 44, borderRadius: 2, bgcolor: item.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                mx: 'auto', mb: 1, fontSize: 22
              }}>
                {item.icon}
              </Box>
              <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', lineHeight: 1.2, color: '#1E293B' }}>
                {item.title}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Nearby Verified Workers */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Nearby Helpers</Typography>
        <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/customer/workers')}>See all</Button>
      </Box>
      <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 1, mb: 4, '&::-webkit-scrollbar': { height: 0 } }}>
        {NEARBY_WORKERS.map((w) => (
          <Card key={w.id} sx={{
            minWidth: 200, flexShrink: 0, p: 2, cursor: 'pointer',
            transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 }
          }}
            onClick={() => navigate('/customer/workers')}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700, mr: 1.5 }}>{w.avatar}</Avatar>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{w.name}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  {w.verified && <VerifiedIcon sx={{ fontSize: 14, color: '#2563EB' }} />}
                  <Typography variant="caption" sx={{ color: '#2563EB', fontWeight: 600 }}>Verified</Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <Chip icon={<StarIcon sx={{ fontSize: '14px !important' }} />} label={w.rating} size="small" sx={{ bgcolor: '#FFF7ED', color: '#F59E0B', fontWeight: 700 }} />
              <Chip label={w.eta} size="small" color="success" />
            </Box>
            <Typography variant="caption" color="text.secondary">{w.distance} away • {w.tasks} tasks done</Typography>
            <Box sx={{ display: 'flex', gap: 0.5, mt: 1, flexWrap: 'wrap' }}>
              {w.skills.map(s => <Chip key={s} label={s} size="small" variant="outlined" sx={{ fontSize: 10 }} />)}
            </Box>
          </Card>
        ))}
      </Box>

      {/* Active Tasks */}
      {activeTasks.length > 0 && (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Active Tasks</Typography>
            <Button endIcon={<ArrowForwardIcon />} size="small">View all</Button>
          </Box>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {activeTasks.slice(0, 4).map((task) => (
              <Grid item xs={12} sm={6} key={task.id}>
                <Card sx={{ p: 2, cursor: 'pointer' }} onClick={() => navigate(`/customer/tasks/${task.id}`)}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Chip label={task.category} size="small" color="primary" variant="outlined" />
                    <Chip label={task.status} size="small" color="success" />
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{task.title}</Typography>
                  <Typography variant="body2" color="text.secondary" noWrap sx={{ mb: 1 }}>{task.description}</Typography>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>₹{task.budget || 250}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}

      {/* Emergency SOS FAB */}
      <Fab
        variant="extended" color="error"
        sx={{
          position: 'fixed', bottom: { xs: 80, md: 24 }, right: 24,
          fontWeight: 700, boxShadow: '0 4px 20px rgba(239, 68, 68, 0.6)',
          animation: 'pulse 2s infinite',
          '@keyframes pulse': {
            '0%': { boxShadow: '0 0 0 0 rgba(239, 68, 68, 0.4)' },
            '70%': { boxShadow: '0 0 0 12px rgba(239, 68, 68, 0)' },
            '100%': { boxShadow: '0 0 0 0 rgba(239, 68, 68, 0)' },
          }
        }}
      >
        <SosIcon sx={{ mr: 1 }} />
        Emergency SOS
      </Fab>
    </Box>
  );
}
