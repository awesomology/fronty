import { Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import AboutPage from '../pages/AboutPage';
import DashboardPage from '../pages/DashboardPage';
import HalfLogoutPage from '../pages/HalfLogoutPage';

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
      <Route path='/about' element={<ProtectedRoute><AboutPage/></ProtectedRoute>} />
      <Route path='/dashboard' element={<ProtectedRoute><DashboardPage/></ProtectedRoute>} />
    </Routes>
  )
}

export default AppRoutes
