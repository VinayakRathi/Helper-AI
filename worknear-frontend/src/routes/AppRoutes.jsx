import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { useAuth } from '../contexts/AuthContext';

// Auth Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import WorkerRegisterPage from '../pages/auth/WorkerRegisterPage';
import OtpVerificationPage from '../pages/auth/OtpVerificationPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';

// Customer Pages
import CustomerDashboard from '../pages/customer/CustomerDashboard';
import PostTaskPage from '../pages/customer/PostTaskPage';
import WorkerListPage from '../pages/customer/WorkerListPage';
import TaskDetailPage from '../pages/customer/TaskDetailPage';
import FavouritesPage from '../pages/customer/FavouritesPage';

// Worker Pages
import WorkerDashboard from '../pages/worker/WorkerDashboard';
import JobsPage from '../pages/worker/JobsPage';
import EarningsPage from '../pages/worker/EarningsPage';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import VerificationPage from '../pages/admin/VerificationPage';

// Tracking & Payment Pages
import LiveTrackingPage from '../pages/tracking/LiveTrackingPage';
import PaymentPage from '../pages/payment/PaymentPage';
import PaymentSuccessPage from '../pages/payment/PaymentSuccessPage';

// Chat & Shared
import ChatAIPage from '../pages/chat/ChatAIPage';
import ProfilePage from '../pages/shared/ProfilePage';
import NotificationsPage from '../pages/shared/NotificationsPage';
import WalletPage from '../pages/shared/WalletPage';
import RatingsPage from '../pages/shared/RatingsPage';

import ProtectedRoute from './ProtectedRoute';
import LandingPage from '../pages/LandingPage';
import AdminLoginPage from '../pages/auth/AdminLoginPage';

/** Smart root redirect: sends authenticated users to their dashboard, others to landing */
function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/landing" replace />;
  if (user?.role === 'ADMIN')    return <Navigate to="/admin"    replace />;
  if (user?.role === 'WORKER')   return <Navigate to="/worker"   replace />;
  return <Navigate to="/customer" replace />;
}

/** Guard for /login — unauthenticated users see landing page first */
function LoginGuard({ children }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/landing" replace />;
  if (user?.role === 'ADMIN') return <Navigate to="/admin" replace />;
  if (user?.role === 'WORKER') return <Navigate to="/worker" replace />;
  return <Navigate to="/customer" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/landing" element={<LandingPage />} />

      {/* Public Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/register/worker" element={<WorkerRegisterPage />} />
      <Route path="/verify-otp" element={<OtpVerificationPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Main Layout Protected Routes */}
      <Route element={<MainLayout />}>
        {/* Smart root redirect */}
        <Route path="/" element={<RootRedirect />} />

        {/* Customer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN']} />}>
          <Route path="/customer" element={<CustomerDashboard />} />
          <Route path="/customer/post-task" element={<PostTaskPage />} />
          <Route path="/customer/workers" element={<WorkerListPage />} />
          <Route path="/customer/tasks/:id" element={<TaskDetailPage />} />
          <Route path="/customer/favourites" element={<FavouritesPage />} />
        </Route>

        {/* Worker Routes */}
        <Route element={<ProtectedRoute allowedRoles={['WORKER', 'ADMIN']} />}>
          <Route path="/worker" element={<WorkerDashboard />} />
          <Route path="/worker/jobs" element={<JobsPage />} />
          <Route path="/worker/earnings" element={<EarningsPage />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/verifications" element={<VerificationPage />} />
        </Route>

        {/* Shared / General Routes (authenticated) */}
        <Route element={<ProtectedRoute allowedRoles={['CUSTOMER', 'WORKER', 'ADMIN']} />}>
          <Route path="/live-tracking" element={<LiveTrackingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-success" element={<PaymentSuccessPage />} />
          <Route path="/chat-ai" element={<ChatAIPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/ratings" element={<RatingsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
