import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Divider, Typography, Button } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AddTaskIcon from '@mui/icons-material/AddTask';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import ChatIcon from '@mui/icons-material/Chat';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const role = user?.role || 'CUSTOMER';

  const customerItems = [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/customer' },
    { label: 'Post a Task', icon: <AddTaskIcon />, path: '/customer/post-task' },
    { label: 'Browse Helpers', icon: <PeopleIcon />, path: '/customer/workers' },
    { label: 'Favourites', icon: <FavoriteIcon />, path: '/customer/favourites' },
    { label: 'Wallet', icon: <AccountBalanceWalletIcon />, path: '/wallet' },
    { label: 'Notifications', icon: <NotificationsNoneIcon />, path: '/notifications' },
    { label: 'Ratings', icon: <StarOutlineIcon />, path: '/ratings' },
    { label: 'AI Assistant', icon: <SmartToyIcon />, path: '/chat-ai' },
  ];

  const workerItems = [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/worker' },
    { label: 'Available Jobs', icon: <WorkIcon />, path: '/worker/jobs' },
    { label: 'My Earnings', icon: <AttachMoneyIcon />, path: '/worker/earnings' },
  ];

  const adminItems = [
    { label: 'Admin Panel', icon: <AdminPanelSettingsIcon />, path: '/admin' },
    { label: 'Verifications', icon: <PeopleIcon />, path: '/admin/verifications' },
  ];

  const navItems = role === 'ADMIN' ? adminItems : role === 'WORKER' ? workerItems : customerItems;

  const handleNav = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const drawerContent = (
    <Box sx={{ width: 260, height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
      <Box sx={{ p: 1, mb: 2 }}>
        <Typography variant="overline" color="text.secondary">Logged in as</Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{user?.fullName || 'User'}</Typography>
        <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>{role}</Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <List sx={{ flexGrow: 1 }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                selected={active}
                onClick={() => handleNav(item.path)}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    '& .MuiListItemIcon-root': { color: 'white' },
                    '&:hover': { bgcolor: 'primary.dark' },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: active ? 'white' : 'text.secondary' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: active ? 700 : 500 }} />
              </ListItemButton>
            </ListItem>
          );
        })}

        <ListItem disablePadding sx={{ mt: 1 }}>
          <ListItemButton onClick={() => handleNav('/profile')}>
            <ListItemIcon sx={{ minWidth: 40 }}><AccountCircleIcon /></ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>
      </List>

      <Button
        variant="outlined"
        color="error"
        startIcon={<LogoutIcon />}
        onClick={logout}
        fullWidth
        sx={{ borderRadius: 2 }}
      >
        Sign Out
      </Button>
      </Box>
  );

  return (
    <>
      <Drawer variant="temporary" open={open} onClose={onClose} sx={{ display: { xs: 'block', md: 'none' } }}>
        {drawerContent}
      </Drawer>
      <Box sx={{ display: { xs: 'none', md: 'block' }, width: 260, borderRight: 1, borderColor: 'divider', bgcolor: 'background.paper', height: 'calc(100vh - 64px)', overflowY: 'auto' }}>
        {drawerContent}
      </Box>
    </>
  );
}
