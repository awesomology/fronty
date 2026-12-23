// routes/index.jsx
import { Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import AboutPage from '../pages/AboutPage';
import BlogPage from '../pages/BlogPage';
import BlogPostPage from '../pages/BlogPostPage';
import ConfirmRegistrationPage from '../pages/ConfirmRegistrationPage';
import FAQPage from '../pages/FAQPage';
import FeaturesPage from '../pages/FeaturesPage';
import HalfLogoutPage from '../pages/HalfLogoutPage';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';
import RegisterPage from '../pages/RegisterPage';
import ServicesPage from '../pages/ServicesPage';
import TermsOfServicePage from '../pages/TermsOfServicePage';
import VerifyEmailPage from '../pages/VerifyEmailPage'
import BeneficiaryPage from '../pages/AuthPages/BeneficiaryPage';
import DashboardPage from '../pages/AuthPages/DashboardPage';
import DepositPage from '../pages/AuthPages/DepositPage';
import KYCPage from '../pages/AuthPages/KYCPage';
import NotificationsPage from '../pages/AuthPages/NotificationPage';
import ProfilePage from '../pages/AuthPages/ProfilePage';
import SettingsPage from '../pages/AuthPages/SettingsPage';
import TransactionDetailsPage from '../pages/AuthPages/TransactionDetailsPage';
import TransactionPage from '../pages/AuthPages/TransactionPage';
import TransferPage from '../pages/AuthPages/TransferPage';
import StampDutyPage from '../pages/AuthPages/StampDutyPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated, isAppLocked } = useAuth();
  const location = useLocation();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (isAppLocked) {
    return <HalfLogoutPage from={location.pathname} />
  }

  return children
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/login' element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
      } />
      <Route path='/register' element={<RegisterPage />} />
      <Route path='/confirm-registration' element={<ConfirmRegistrationPage />} />
      <Route path='/verify-email' element={<VerifyEmailPage />} />
      <Route path='/features' element={<FeaturesPage />} />
      <Route path='/about' element={<AboutPage />} />
      <Route path='/services' element={<ServicesPage />} />
      <Route path='/blog' element={<BlogPage />} />
      <Route path='/blog/:slug' element={<BlogPostPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      {/* <Route path='/dashboard' element={<DashboardPage />} />
      <Route path='/profile' element={<ProfilePage />} />
      <Route path='/beneficiaries' element={<BeneficiaryPage />} />
      <Route path='/profile/kyc' element={<KYCPage />} />
      <Route path='/settings' element={<SettingsPage />} />
      <Route path='/transactions' element={<TransactionPage />} />
      <Route path='/transactions/:id' element={<TransactionDetailsPage />} />
      <Route path='/notifications' element={<NotificationsPage />} />
      <Route path='/transfer' element={<TransferPage />} />
      <Route path='/transfer/stamp-duty' element={<StampDutyPage />} />
      <Route path='/deposit' element={<DepositPage />} /> */}
      <Route path='/dashboard' element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path='/profile' element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path='/beneficiaries' element={<ProtectedRoute><BeneficiaryPage /></ProtectedRoute>} />
      <Route path='/profile/kyc' element={<ProtectedRoute><KYCPage /></ProtectedRoute>} />
      <Route path='/settings' element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
      <Route path='/transactions' element={<ProtectedRoute><TransactionPage /></ProtectedRoute>} />
      <Route path='/transactions/:id' element={<ProtectedRoute><TransactionDetailsPage /></ProtectedRoute>} />
      <Route path='/notifications' element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
      <Route path='/transfer' element={<ProtectedRoute><TransferPage /></ProtectedRoute>} />
      <Route path='/transfer/stamp-duty' element={<ProtectedRoute><StampDutyPage /></ProtectedRoute>} />
      <Route path='/deposit' element={<ProtectedRoute><DepositPage /></ProtectedRoute>} />
    </Routes>
  )
}

export default AppRoutes
