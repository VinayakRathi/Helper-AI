import React, { useState } from 'react';
import { Box, Container } from '@mui/material';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <TopBar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, pb: { xs: 8, md: 4 }, overflowX: 'hidden' }}>
          <Container maxWidth="lg">
            <Outlet />
          </Container>
        </Box>
      </Box>
      <BottomNav />
    </Box>
  );
}
