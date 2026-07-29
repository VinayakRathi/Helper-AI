import React, { useState } from 'react';
import {
  Box, Typography, Card, Chip, Button, Avatar, Grid, IconButton,
  Tab, Tabs, Divider, Alert
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useNavigate } from 'react-router-dom';

const PENDING = [
  {
    id: 1, name: 'Amit Verma', phone: '+91 98765 00001', email: 'amit@example.com',
    skills: ['Grocery', 'Cleaning'], submitted: '2026-07-24', aadhaar: '✅ Uploaded', pan: '✅ Uploaded',
    police: '⏳ Pending Review', selfie: '✅ Uploaded', experience: '2 years'
  },
  {
    id: 2, name: 'Kavita Rao', phone: '+91 98765 00002', email: 'kavita@example.com',
    skills: ['Hospital Assist', 'Cooking'], submitted: '2026-07-23', aadhaar: '✅ Uploaded', pan: '✅ Uploaded',
    police: '✅ Uploaded', selfie: '✅ Uploaded', experience: '3 years'
  },
  {
    id: 3, name: 'Mohan Singh', phone: '+91 98765 00003', email: 'mohan@example.com',
    skills: ['Luggage', 'Queue'], submitted: '2026-07-22', aadhaar: '❌ Missing', pan: '✅ Uploaded',
    police: '✅ Uploaded', selfie: '✅ Uploaded', experience: '1 year'
  },
];

export default function VerificationPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [pending, setPending] = useState(PENDING);
  const [approved, setApproved] = useState([]);
  const [rejected, setRejected] = useState([]);

  const handleApprove = (id) => {
    const w = pending.find(p => p.id === id);
    setPending(p => p.filter(x => x.id !== id));
    setApproved(a => [...a, { ...w, approvedAt: 'Just now' }]);
  };

  const handleReject = (id) => {
    const w = pending.find(p => p.id === id);
    setPending(p => p.filter(x => x.id !== id));
    setRejected(r => [...r, { ...w, rejectedAt: 'Just now' }]);
  };

  const lists = [pending, approved, rejected];

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}><ArrowBackIcon /></IconButton>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Helper Verification Queue</Typography>
          <Typography variant="body2" color="text.secondary">{pending.length} pending review</Typography>
        </Box>
      </Box>

      <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label={`Pending (${pending.length})`} />
        <Tab label={`Approved (${approved.length})`} />
        <Tab label={`Rejected (${rejected.length})`} />
      </Tabs>

      {lists[tab].length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h6" color="text.secondary">No records in this category</Typography>
        </Box>
      ) : (
        lists[tab].map(worker => (
          <Card key={worker.id} sx={{ p: 3, mb: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 800, width: 56, height: 56 }}>
                {worker.name[0]}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{worker.name}</Typography>
                  {tab === 1 && <VerifiedIcon color="primary" />}
                  {tab === 2 && <CancelIcon color="error" />}
                </Box>
                <Typography variant="body2" color="text.secondary">{worker.phone} • {worker.email}</Typography>
                <Typography variant="caption" color="text.secondary">Submitted: {worker.submitted} • {worker.experience} exp</Typography>
              </Box>
              <Chip
                label={tab === 0 ? 'Pending' : tab === 1 ? 'Approved' : 'Rejected'}
                color={tab === 0 ? 'warning' : tab === 1 ? 'success' : 'error'}
                size="small"
              />
            </Box>

            {/* Skills */}
            <Box sx={{ display: 'flex', gap: 0.75, mb: 2, flexWrap: 'wrap' }}>
              {worker.skills.map(s => <Chip key={s} label={s} size="small" variant="outlined" />)}
            </Box>

            {/* Document Status */}
            <Grid container spacing={1} sx={{ mb: 2 }}>
              {[
                { label: 'Aadhaar', value: worker.aadhaar },
                { label: 'PAN Card', value: worker.pan },
                { label: 'Police Cert.', value: worker.police },
                { label: 'Selfie', value: worker.selfie },
              ].map(doc => (
                <Grid item xs={6} sm={3} key={doc.label}>
                  <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 2, textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>{doc.label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 12 }}>{doc.value}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Action Buttons (only for pending) */}
            {tab === 0 && (
              <>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Button
                    variant="outlined" color="error" fullWidth startIcon={<CancelIcon />}
                    onClick={() => handleReject(worker.id)}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="contained" color="success" fullWidth startIcon={<CheckCircleIcon />}
                    onClick={() => handleApprove(worker.id)}
                    disabled={worker.aadhaar.includes('❌')}
                  >
                    Approve & Verify
                  </Button>
                </Box>
                {worker.aadhaar.includes('❌') && (
                  <Alert severity="warning" sx={{ mt: 1.5, borderRadius: 2 }}>
                    Missing documents. Cannot approve until all documents are uploaded.
                  </Alert>
                )}
              </>
            )}
          </Card>
        ))
      )}
    </Box>
  );
}
