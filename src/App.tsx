import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Toaster } from 'sonner@2.0.3';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import CustomerDashboard from './components/CustomerDashboard';
import TechnicianDashboard from './components/TechnicianDashboard';
import DeliveryAgentDashboard from './components/DeliveryAgentDashboard';
import AdminDashboard from './components/AdminDashboard';
import ChatbotWidget from './components/ChatbotWidget';
import BackendStatus from './components/BackendStatus';
import { CartProvider } from './contexts/CartContext';
import { authAPI } from './utils/api';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'technician' | 'delivery' | 'admin';
  verified?: boolean;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session and verify token
    const verifySession = async () => {
      const token = localStorage.getItem('techzo_token');
      const storedUser = localStorage.getItem('techzo_user');
      
      if (token && storedUser) {
        try {
          const response = await authAPI.verify(token);
          if (response.success && response.data.user) {
            // Map role from backend format
            const userData = response.data.user;
            const mappedRole = userData.role === 'delivery_agent' ? 'delivery' : userData.role;
            setUser({ ...userData, role: mappedRole });
          } else {
            // Token invalid, clear storage
            localStorage.removeItem('techzo_token');
            localStorage.removeItem('techzo_user');
          }
        } catch (error) {
          console.error('Session verification failed:', error);
          localStorage.removeItem('techzo_token');
          localStorage.removeItem('techzo_user');
        }
      }
      setIsLoading(false);
    };

    verifySession();
  }, []);

  const handleLogin = (userData: User, token?: string) => {
    setUser(userData);
    localStorage.setItem('techzo_user', JSON.stringify(userData));
    if (token) {
      localStorage.setItem('techzo_token', token);
    }
  };

  const handleLogout = () => {
    setUser(null);
    authAPI.logout();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0D1117]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#58A6FF] border-t-transparent mx-auto mb-4"></div>
          <p className="text-[#C9D1D9]">Loading TECHZO...</p>
        </div>
      </div>
    );
  }

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-[#0D1117]">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
              path="/auth" 
              element={user ? <Navigate to={`/${user.role}`} /> : <AuthPage onLogin={handleLogin} />} 
            />
            <Route 
              path="/customer/*" 
              element={user?.role === 'customer' ? <CustomerDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/technician/*" 
              element={user?.role === 'technician' ? <TechnicianDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/delivery/*" 
              element={user?.role === 'delivery' ? <DeliveryAgentDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/admin/*" 
              element={user?.role === 'admin' ? <AdminDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/auth" />} 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          {user && <ChatbotWidget />}
          <Toaster position="top-right" richColors />
        </div>
      </Router>
    </CartProvider>
  );
}