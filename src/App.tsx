import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AlertsProvider } from './context/AlertsContext';
import { MainLayout } from './components/layout/MainLayout';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { TwoFactorPage } from './pages/auth/TwoFactorPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { RequestAccessPage } from './pages/auth/RequestAccessPage';

// Console Pages
import { DashboardPage } from './pages/DashboardPage';
import { AlertDetailPage } from './pages/AlertDetailPage';
import { IncidentReportPage } from './pages/IncidentReportPage';
import { ModelHealthPage } from './pages/ModelHealthPage';
import { SettingsPage } from './pages/SettingsPage';
import { UserManagementPage } from './pages/UserManagementPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AlertsProvider>
          <Routes>
            {/* Public Authentication Flow Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/login/2fa" element={<TwoFactorPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/request-access" element={<RequestAccessPage />} />

            {/* Authenticated Application Routes */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/alerts/:id" element={<AlertDetailPage />} />
              <Route path="/incident-report" element={<IncidentReportPage />} />
              <Route path="/model-health" element={<ModelHealthPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/users" element={<UserManagementPage />} />
            </Route>

            {/* Fallback redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AlertsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
