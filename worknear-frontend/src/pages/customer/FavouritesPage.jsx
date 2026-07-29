import React, { useState } from 'react';
import { Box, Typography, Card, Grid, Avatar, Chip, Button, IconButton, Rating } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import VerifiedIcon from '@mui/icons-material/Verified';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

const FAV_WORKERS = [
  { id: 1, name: 'Ramesh Kumar', avatar: 'R', rating: 4.9, tasks: 432, skills: ['Grocery', 'Cooking'], verified: true, eta: '8 min' },
  { id: 2, name: 'Priya Sharma', avatar: 'P', rating: 4.8, tasks: 321, skills: ['Cleaning', 'Hospital'], verified: true, eta: '12 min' },
];

export default function FavouritesPage() {
  const navigate = useNavigate();
  const [favourites, setFavourites] = useState(FAV_WORKERS);

  const removeFav = (id) => setFavourites(favs => favs.filter(f => f.id !== id));

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Favourite Helpers</Typography>
          <Typography variant="body2" color="text.secondary">{favourites.length} saved helpers</Typography>
        </Box>
      </Box>

      {favourites.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <FavoriteIcon sx={{ fontSize: 60, color: 'divider', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">No favourites yet</Typography>
          <Button sx={{ mt: 2 }} onClick={() => navigate('/customer/workers')}>Browse Helpers →</Button>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {favourites.map(w => (
            <Grid item xs={12} sm={6} key={w.id}>
              <Card sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 800, width: 54, height: 54 }}>{w.avatar}</Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography sx={{ fontWeight: 800 }}>{w.name}</Typography>
                      {w.verified && <VerifiedIcon sx={{ fontSize: 16, color: '#2563EB' }} />}
                    </Box>
                    <Rating value={w.rating} precision={0.1} readOnly size="small" />
                    <Typography variant="caption" color="text.secondary">{w.tasks} tasks • ETA {w.eta}</Typography>
                  </Box>
                  <IconButton onClick={() => removeFav(w.id)} color="error" size="small">
                    <FavoriteIcon />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mb: 2 }}>
                  {w.skills.map(s => <Chip key={s} label={s} size="small" variant="outlined" />)}
                </Box>
                <Button variant="contained" fullWidth size="small" onClick={() => navigate('/customer/post-task')}>
                  Hire {w.name.split(' ')[0]}
                </Button>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
