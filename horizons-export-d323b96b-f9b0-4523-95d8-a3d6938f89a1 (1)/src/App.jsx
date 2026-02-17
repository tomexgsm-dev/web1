import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import { Toaster } from "@/components/ui/toaster";
import FuturisticBackground from '@/components/FuturisticBackground';
import { AuthProvider } from '@/context/AuthContext';

// Admin Imports
import AdminLoginPage from '@/pages/admin/AdminLoginPage';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import ServicesManagement from '@/pages/admin/ServicesManagement';
import InquiriesManagement from '@/pages/admin/InquiriesManagement';
import SettingsPage from '@/pages/admin/SettingsPage';
import AdminLayout from '@/components/admin/AdminLayout';
import ProtectedRoute from '@/components/admin/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <FuturisticBackground />
      {/* 
        Root container wrapper
        - relative z-0 to ensure content sits above the fixed background
        - min-h-screen to cover full height
      */}
      <div className="relative z-0 min-h-screen flex flex-col">
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Route */}
            <Route path="/" element={<HomePage />} />

            {/* Admin Login */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="services" element={<ServicesManagement />} />
                <Route path="inquiries" element={<InquiriesManagement />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>
            
          </Routes>
          <Toaster />
        </Router>
      </div>
    </AuthProvider>
  );
}

export default App;