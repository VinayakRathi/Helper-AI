import React, { useState } from 'react';
import { Box, Typography, Card, Chip, IconButton, Divider, Button } from '@mui/material';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import PaymentIcon from '@mui/icons-material/Payment';
import GppGoodIcon from '@mui/icons-material/GppGood';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';

const ALL_NOTIFICATIONS = [
  { id: 1, type: 'task_accepted', title: 'Task Accepted!', message: 'Ramesh Kumar has accepted your Grocery Shopping task.', time: '2 min ago', read: false, icon: <TaskAltIcon />, color: '#22C55E' },
  { id: 2, type: 'worker_arriving', title: 'Helper is On the Way', message: 'Ramesh Kumar is 0.8 km away. ETA: 8 minutes.', time: '15 min ago', read: false, icon: <DirectionsRunIcon />, color: '#2563EB' },
  { id: 3, type: 'payment_success', title: 'Payment Successful', message: 'Payment of ₹280 received for Grocery Shopping.', time: '1 hour ago', read: true, icon: <PaymentIcon />, color: '#7C3AED' },
  { id: 4, type: 'doc_approved', title: 'Document Approved', message: 'Your Aadhaar verification has been approved.', time: '3 hours ago', read: true, icon: <GppGoodIcon />, color: '#14B8A6' },
  { id: 5, type: 'task_completed', title: 'Task Completed!', message: 'Medicine Pickup task completed. Rate your helper.', time: 'Yesterday', read: true, icon: <CheckCircleIcon />, color: '#22C55E' },
  { id: 6, type: 'emergency', title: '🚨 Emergency Alert', message: 'SOS request nearby — Helper dispatched.', time: 'Yesterday', read: true, icon: <NotificationsActiveIcon />, color: '#EF4444' },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS);
  const unread = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(n => n.map(x => ({ ...x, read: true })));
  const markRead = (id) => setNotifications(n => n.map(x => x.id === id ? { ...x, read: true } : x));

  return (
    <Box sx={{ pb: 4, maxWidth: 600, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>Notifications</Typography>
          {unread > 0 && <Typography variant="body2" color="primary">{unread} unread</Typography>}
        </Box>
        {unread > 0 && (
          <Button size="small" startIcon={<MarkEmailReadIcon />} onClick={markAllRead}>Mark all read</Button>
        )}
      </Box>

      {notifications.map((notif, i) => (
        <Card
          key={notif.id}
          onClick={() => markRead(notif.id)}
          sx={{
            p: 2, mb: 1.5, cursor: 'pointer',
            bgcolor: notif.read ? 'background.paper' : `${notif.color}10`,
            border: '1px solid',
            borderColor: notif.read ? 'divider' : notif.color + '40',
            transition: 'all 0.2s',
            '&:hover': { transform: 'translateX(4px)', boxShadow: 2 }
          }}
        >
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box sx={{
              p: 1.2, borderRadius: 2, bgcolor: notif.color + '20', color: notif.color,
              display: 'flex', alignItems: 'center', flexShrink: 0
            }}>
              {notif.icon}
            </Box>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{notif.title}</Typography>
                <Typography variant="caption" color="text.secondary">{notif.time}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">{notif.message}</Typography>
            </Box>
            {!notif.read && (
              <Box sx={{ width: 8, height: 8, bgcolor: notif.color, borderRadius: '50%', mt: 0.5, flexShrink: 0 }} />
            )}
          </Box>
        </Card>
      ))}

      {notifications.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <NotificationsActiveIcon sx={{ fontSize: 60, color: 'divider', mb: 2 }} />
          <Typography color="text.secondary">No notifications yet</Typography>
        </Box>
      )}
    </Box>
  );
}
