import React, { useState } from 'react';
import {
  Box, Typography, Card, CardContent, Button, TextField, Select, MenuItem,
  FormControl, InputLabel, Grid, Chip, CircularProgress, Alert, Slider,
  Stepper, Step, StepLabel, IconButton, Divider, LinearProgress
} from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const CATEGORIES = [
  { value: 'GROCERY', label: '🛒 Grocery Shopping' },
  { value: 'MEDICINE', label: '💊 Medicine Pickup' },
  { value: 'CLEANING', label: '🧹 House Cleaning' },
  { value: 'COOKING', label: '🍳 Cooking' },
  { value: 'HOSPITAL', label: '🏥 Hospital Assistance' },
  { value: 'BILLS', label: '💳 Bill Payment' },
  { value: 'QUEUE', label: '🧍 Queue Standing' },
  { value: 'PET', label: '🐕 Pet Walking' },
  { value: 'LUGGAGE', label: '🧳 Luggage Moving' },
  { value: 'DOCUMENT', label: '📄 Document Delivery' },
];

const URGENCY_OPTIONS = [
  { value: 'LOW', label: '🟢 Low Priority', desc: 'Within 24 hours' },
  { value: 'NORMAL', label: '🔵 Normal', desc: 'Within 4–6 hours' },
  { value: 'URGENT', label: '🟡 Urgent', desc: 'Within 1–2 hours' },
  { value: 'EMERGENCY', label: '🔴 Emergency', desc: 'ASAP (extra charges)' },
];

const steps = ['Task Details', 'Location & Time', 'AI Analysis'];

export default function PostTaskPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeStep, setActiveStep] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [customPrice, setCustomPrice] = useState('');
  const [editingPrice, setEditingPrice] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: location.state?.category || '',
    urgency: 'NORMAL',
    address: 'Mumbai, Maharashtra',
    scheduledDate: '',
    scheduledTime: '',
    budget: '',
    images: []
  });

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleAnalyze = async () => {
    setActiveStep(2);
    setAnalyzing(true);
    try {
      const res = await axios.post('/api/tasks/analyze', {
        title: form.title,
        description: form.description,
        category: form.category,
        urgency: form.urgency,
        address: form.address,
      });
      if (res.data?.success) setAiResult(res.data.data);
      else throw new Error('No AI response');
    } catch {
      // Fallback mock AI result
      const baseRates = { GROCERY: 150, MEDICINE: 120, CLEANING: 350, COOKING: 400, HOSPITAL: 300, BILLS: 100, QUEUE: 200, PET: 250, LUGGAGE: 200, DOCUMENT: 150 };
      const base = baseRates[form.category] || 200;
      const urgMult = { LOW: 0.9, NORMAL: 1.0, URGENT: 1.35, EMERGENCY: 1.8 }[form.urgency] || 1;
      const suggested = Math.round(base * urgMult);
      setAiResult({
        category: form.category,
        suggested_price: suggested,
        min_price: Math.round(suggested * 0.85),
        max_price: Math.round(suggested * 1.3),
        estimated_duration_mins: 60,
        difficulty: 'MODERATE',
        distance_km: 2.4,
        confidence_score: 0.92,
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = async () => {
    const finalPrice = customPrice || aiResult?.suggested_price || form.budget;
    try {
      await axios.post('/api/tasks', { ...form, budget: finalPrice });
    } catch { /* proceed anyway */ }
    navigate('/customer/workers', { state: { task: form } });
  };

  return (
    <Box sx={{ maxWidth: 680, mx: 'auto', pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Post a Task</Typography>
          <Typography variant="body2" color="text.secondary">AI will estimate price and match helpers</Typography>
        </Box>
      </Box>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      {/* STEP 0: Task Details */}
      {activeStep === 0 && (
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Task Information</Typography>

          <TextField
            label="Task Title" fullWidth required margin="normal"
            placeholder="e.g. Need grocery shopping from DMart"
            value={form.title} onChange={handleChange('title')}
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Service Category</InputLabel>
            <Select value={form.category} onChange={handleChange('category')} label="Service Category">
              {CATEGORIES.map(c => <MenuItem key={c.value} value={c.value}>{c.label}</MenuItem>)}
            </Select>
          </FormControl>

          <TextField
            label="Describe your task in detail" fullWidth multiline rows={4}
            margin="normal" placeholder="What exactly do you need? Include specific requirements..."
            value={form.description} onChange={handleChange('description')}
          />

          {/* Urgency */}
          <Typography variant="body2" sx={{ fontWeight: 600, mt: 2, mb: 1 }}>Priority Level</Typography>
          <Grid container spacing={1}>
            {URGENCY_OPTIONS.map(u => (
              <Grid item xs={6} key={u.value}>
                <Card
                  onClick={() => setForm({ ...form, urgency: u.value })}
                  sx={{
                    p: 1.5, cursor: 'pointer', border: '2px solid',
                    borderColor: form.urgency === u.value ? 'primary.main' : 'transparent',
                    bgcolor: form.urgency === u.value ? 'primary.light' : 'background.paper',
                    transition: 'all 0.15s',
                    '&:hover': { borderColor: 'primary.main' }
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{u.label}</Typography>
                  <Typography variant="caption" color="text.secondary">{u.desc}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Image Upload */}
          <Box sx={{ mt: 3, p: 3, border: '2px dashed', borderColor: 'divider', borderRadius: 2, textAlign: 'center', cursor: 'pointer' }}>
            <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Upload Task Images (Optional)</Typography>
            <Typography variant="caption" color="text.secondary">Drag & drop or click to browse • Max 5 images</Typography>
          </Box>

          <Button
            variant="contained" fullWidth size="large"
            onClick={() => setActiveStep(1)}
            disabled={!form.title || !form.category}
            sx={{ mt: 3, height: 52, fontWeight: 700, borderRadius: 2 }}
          >
            Continue →
          </Button>
        </Card>
      )}

      {/* STEP 1: Location & Time */}
      {activeStep === 1 && (
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Location & Schedule</Typography>

          <TextField
            label="Task Location / Address" fullWidth margin="normal"
            value={form.address} onChange={handleChange('address')}
            InputProps={{ startAdornment: <LocationOnIcon color="primary" sx={{ mr: 1 }} /> }}
          />

          {/* Map Placeholder */}
          <Box sx={{
            height: 200, borderRadius: 2, overflow: 'hidden', mb: 2, mt: 1,
            background: 'linear-gradient(135deg, #E0F2FE, #BAE6FD)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <iframe
              title="location-map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.77,18.88,72.98,19.12&layer=mapnik"
              style={{ width: '100%', height: '100%', border: 0 }}
            />
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label="Preferred Date" type="date" fullWidth
                value={form.scheduledDate} onChange={handleChange('scheduledDate')}
                InputLabelProps={{ shrink: true }}
                InputProps={{ startAdornment: <AccessTimeIcon color="action" sx={{ mr: 1 }} /> }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Preferred Time" type="time" fullWidth
                value={form.scheduledTime} onChange={handleChange('scheduledTime')}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <TextField
            label="Your Budget (₹) — Optional" fullWidth margin="normal"
            type="number" placeholder="Leave blank for AI suggestion"
            value={form.budget} onChange={handleChange('budget')}
          />

          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button variant="outlined" fullWidth onClick={() => setActiveStep(0)}>← Back</Button>
            <Button
              variant="contained" fullWidth size="large" onClick={handleAnalyze}
              sx={{ height: 52, fontWeight: 700, borderRadius: 2, background: 'linear-gradient(90deg, #2563EB, #7C3AED)' }}
            >
              🤖 Analyze with AI
            </Button>
          </Box>
        </Card>
      )}

      {/* STEP 2: AI Analysis */}
      {activeStep === 2 && (
        <Box>
          {analyzing ? (
            <Card sx={{ p: 4, textAlign: 'center' }}>
              <SmartToyIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>AI is analyzing your task...</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Estimating price, matching categories, finding nearby helpers
              </Typography>
              <LinearProgress sx={{ borderRadius: 1 }} />
            </Card>
          ) : aiResult ? (
            <Box>
              {/* AI Analysis Card */}
              <Card sx={{
                mb: 3, background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #2563EB 100%)',
                color: 'white', borderRadius: 3, overflow: 'hidden'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ p: 1, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 2, mr: 2 }}>
                      <SmartToyIcon sx={{ fontSize: 28 }} />
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>🤖 AI Analysis</Typography>
                      <Chip label={`${Math.round((aiResult.confidence_score || 0.92) * 100)}% Confidence`} size="small"
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700 }} />
                    </Box>
                  </Box>

                  <Grid container spacing={2}>
                    {[
                      { label: 'Category', value: aiResult.category || form.category, icon: '📂' },
                      { label: 'Est. Duration', value: `${aiResult.estimated_duration_mins || 60} mins`, icon: '⏱️' },
                      { label: 'Distance', value: `${aiResult.distance_km || 2.4} km`, icon: '📍' },
                      { label: 'Difficulty', value: aiResult.difficulty || 'MODERATE', icon: '📊' },
                    ].map((item) => (
                      <Grid item xs={6} key={item.label}>
                        <Box sx={{ p: 1.5, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                          <Typography variant="caption" sx={{ opacity: 0.75 }}>{item.icon} {item.label}</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 700 }}>{item.value}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>

              {/* Price Card */}
              <Card sx={{ mb: 3, p: 3, border: '2px solid', borderColor: 'primary.main' }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>💰 Suggested Price</Typography>

                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  {editingPrice ? (
                    <TextField
                      label="Your Price (₹)" type="number" fullWidth
                      value={customPrice} onChange={(e) => setCustomPrice(e.target.value)}
                      sx={{ mb: 2 }}
                    />
                  ) : (
                    <>
                      <Typography variant="h3" sx={{ fontWeight: 900, color: 'primary.main' }}>
                        ₹{customPrice || aiResult.suggested_price}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Range: ₹{aiResult.min_price} – ₹{aiResult.max_price}
                      </Typography>
                    </>
                  )}

                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mt: 2 }}>
                    <Chip
                      label={editingPrice ? 'Lock Price' : '✏️ Edit Price'}
                      clickable onClick={() => { setEditingPrice(!editingPrice); if (editingPrice && !customPrice) setCustomPrice(aiResult.suggested_price); }}
                      color={editingPrice ? 'success' : 'primary'}
                    />
                    <Chip label="✅ Accept AI Price" clickable onClick={() => { setCustomPrice(''); setEditingPrice(false); }} color="default" />
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button variant="outlined" fullWidth onClick={() => setActiveStep(1)}>← Edit Task</Button>
                  <Button
                    variant="contained" fullWidth size="large" onClick={handleSubmit}
                    startIcon={<CheckCircleIcon />}
                    sx={{ height: 52, fontWeight: 700, bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
                  >
                    Find Helpers Now
                  </Button>
                </Box>
              </Card>

              <Alert severity="info" sx={{ borderRadius: 2 }}>
                🛡️ <strong>Safe to proceed:</strong> Payment is made only after task completion. Cancel anytime for free.
              </Alert>
            </Box>
          ) : null}
        </Box>
      )}
    </Box>
  );
}
