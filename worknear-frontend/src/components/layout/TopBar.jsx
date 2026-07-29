import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Badge, Avatar } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { useThemeMode } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function TopBar({ onToggleSidebar }) {
  const { mode, toggleColorMode } = useThemeMode();
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper', color: 'text.primary' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton edge="start" onClick={onToggleSidebar} sx={{ display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={() => navigate('/')}>
            <Box sx={{ p: 1, bgcolor: 'primary.main', color: 'white', borderRadius: 2, display: 'flex' }}>
              <AutoFixHighIcon />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, background: 'linear-gradient(45deg, #2563EB, #14B8A6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              HelpMate AI
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton onClick={toggleColorMode} color="inherit">
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          
          <IconButton color="inherit" onClick={() => navigate('/notifications')}>
            <Badge badgeContent={3} color="primary">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {user && (
            <Avatar 
              onClick={() => navigate('/profile')}
              sx={{ cursor: 'pointer', bgcolor: 'secondary.main', width: 36, height: 36, fontSize: 15 }}
            >
              {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </Avatar>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
