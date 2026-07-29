import React, { useState } from 'react';
import { Box, Typography, Card, Rating, Avatar, Chip, Button, TextField, IconButton, Divider, Grid } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useNavigate } from 'react-router-dom';

const REVIEWS = [
  { id: 1, worker: 'Ramesh Kumar', avatar: 'R', task: 'Grocery Shopping', rating: 5, comment: 'Excellent service! Very punctual and polite.', date: 'Jul 24, 2026' },
  { id: 2, worker: 'Priya Sharma', avatar: 'P', task: 'House Cleaning', rating: 4, comment: 'Good cleaning, missed one area but overall good.', date: 'Jul 22, 2026' },
  { id: 3, worker: 'Suresh Das', avatar: 'S', task: 'Hospital Assistance', rating: 5, comment: 'Very helpful and caring. Will hire again!', date: 'Jul 20, 2026' },
];

export default function RatingsPage() {
  const navigate = useNavigate();
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const [submitted, setSubmitted] = useState(false);

  const avgRating = REVIEWS.reduce((a, r) => a + r.rating, 0) / REVIEWS.length;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Ratings & Reviews</Typography>
      </Box>

      {/* Summary */}
      <Card sx={{ p: 3, mb: 3, textAlign: 'center', background: 'linear-gradient(135deg, #FFFBEB, #FEF3C7)' }}>
        <Typography variant="h2" sx={{ fontWeight: 900, color: '#F59E0B' }}>{avgRating.toFixed(1)}</Typography>
        <Rating value={avgRating} precision={0.1} readOnly size="large" sx={{ mb: 1 }} />
        <Typography variant="body2" color="text.secondary">{REVIEWS.length} reviews given</Typography>
      </Card>

      {/* Reviews */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Your Reviews</Typography>
      {REVIEWS.map(r => (
        <Card key={r.id} sx={{ p: 2.5, mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 2, mb: 1.5 }}>
            <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700 }}>{r.avatar}</Avatar>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{r.worker}</Typography>
                <VerifiedIcon sx={{ fontSize: 14, color: '#2563EB' }} />
              </Box>
              <Typography variant="caption" color="text.secondary">{r.task} • {r.date}</Typography>
            </Box>
            <Rating value={r.rating} readOnly size="small" />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            "{r.comment}"
          </Typography>
        </Card>
      ))}

      <Divider sx={{ my: 3 }} />

      {/* Write Review */}
      {submitted ? (
        <Card sx={{ p: 3, textAlign: 'center', bgcolor: '#F0FDF4', border: '1px solid #86EFAC' }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>✅ Review Submitted!</Typography>
          <Typography variant="body2" color="text.secondary">Thank you for your feedback.</Typography>
          <Button sx={{ mt: 2 }} onClick={() => setSubmitted(false)}>Write Another</Button>
        </Card>
      ) : (
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Leave a Review</Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>Your rating</Typography>
          <Rating
            value={newReview.rating} size="large"
            onChange={(e, v) => setNewReview({ ...newReview, rating: v })}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Write your experience..." multiline rows={3} fullWidth
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained" fullWidth size="large"
            disabled={!newReview.rating}
            onClick={() => setSubmitted(true)}
            sx={{ fontWeight: 700 }}
          >
            Submit Review
          </Button>
        </Card>
      )}
    </Box>
  );
}
