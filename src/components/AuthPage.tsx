import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, User, Phone, ArrowLeft, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import type { User as UserType } from '../App';
import { authAPI } from '../utils/api';

interface AuthPageProps {
  onLogin: (user: UserType, token?: string) => void;
}

export default function AuthPage({ onLogin }: AuthPageProps) {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState<'customer' | 'technician' | 'delivery' | 'admin'>('customer');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const email = formData.email.trim().toLowerCase();
      
      if (isSignUp) {
        const response = await authAPI.register({
          email: email,
          password: formData.password,
          name: formData.name,
          role: role,
          phone: formData.phone,
        });

        if (response.success) {
          const userData = response.user || response.data?.user;
          const token = response.token || response.data?.token;
          
          if (!userData) {
            toast.error('Registration failed. Please try again.');
            setLoading(false);
            return;
          }
          
          const mappedRole = userData.role === 'delivery_agent' ? 'delivery' : userData.role;
          toast.success('Account created successfully!');
          onLogin({ ...userData, role: mappedRole }, token);
          navigate(`/${mappedRole}`);
        }
      } else {
        // For Sign In - try to login without role restriction
        const response = await authAPI.login(email, formData.password);

        if (response.success) {
          const userData = response.user || response.data?.user;
          const token = response.token || response.data?.token;
          
          if (!userData) {
            toast.error('Login failed. Please try again.');
            setLoading(false);
            return;
          }
          
          const mappedRole = userData.role === 'delivery_agent' ? 'delivery' : userData.role;
          
          // Auto-update the selected role to match the user's actual role
          const userRole = mappedRole as 'customer' | 'technician' | 'delivery' | 'admin';
          setRole(userRole);
          
          toast.success(`Welcome back, ${userData.name}!`);
          onLogin({ ...userData, role: mappedRole }, token);
          navigate(`/${mappedRole}`);
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed. Please try again.');
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F4FF] via-[#FFF0F5] to-[#FFFAF0] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          x: [0, 50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#4169E1]/20 to-[#FFB6C1]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
          x: [0, -50, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FFB6C1]/20 to-[#F5DEB3]/30 rounded-full blur-3xl"
      />

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          animate={{
            y: [0, -800],
            x: [0, Math.random() * 200 - 100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 8,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          style={{
            backgroundColor: ['#4169E1', '#FFB6C1', '#F5DEB3'][Math.floor(Math.random() * 3)],
            left: `${Math.random() * 100}%`,
            top: '100%',
          }}
        />
      ))}

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <motion.div 
            animate={{ 
              rotate: [0, 360],
              boxShadow: [
                '0 0 20px rgba(65, 105, 225, 0.5)',
                '0 0 40px rgba(255, 182, 193, 0.7)',
                '0 0 20px rgba(65, 105, 225, 0.5)',
              ]
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              boxShadow: { duration: 2, repeat: Infinity }
            }}
            className="w-12 h-12 bg-gradient-to-br from-[#4169E1] to-[#FFB6C1] rounded-2xl flex items-center justify-center shadow-lg"
          >
            <Zap className="w-7 h-7 text-white" />
          </motion.div>
          <motion.span 
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#4169E1] via-[#FFB6C1] to-[#4169E1] bg-clip-text bg-[length:200%_auto]"
          >
            TECHZO
          </motion.span>
        </motion.div>

        {/* Auth Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-2 border-[#4169E1]/20"
        >
          <div className="mb-6">
            <motion.h2 
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-transparent bg-gradient-to-r from-[#4169E1] via-[#FFB6C1] to-[#4169E1] bg-clip-text text-2xl text-center mb-2 font-bold bg-[length:200%_auto]"
            >
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </motion.h2>
            <p className="text-gray-600 text-center">
              {isSignUp ? 'Sign up to get started' : 'Sign in to continue'}
            </p>
          </div>

          {/* Role Tabs */}
          <div className="mb-6">
            <Label className="text-gray-700 mb-2 block font-medium">Select Role</Label>
            <Tabs value={role} onValueChange={(val) => setRole(val as any)} className="w-full">
              <TabsList className="grid grid-cols-2 w-full mb-4 bg-gray-100">
                <TabsTrigger 
                  value="customer" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#4169E1] data-[state=active]:to-[#FFB6C1] data-[state=active]:text-white data-[state=active]:shadow-lg text-gray-700"
                >
                  Customer
                </TabsTrigger>
                <TabsTrigger 
                  value="technician" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#4169E1] data-[state=active]:to-[#FFB6C1] data-[state=active]:text-white data-[state=active]:shadow-lg text-gray-700"
                >
                  Technician
                </TabsTrigger>
              </TabsList>
              <TabsList className="grid grid-cols-2 w-full bg-gray-100">
                <TabsTrigger 
                  value="delivery" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#4169E1] data-[state=active]:to-[#FFB6C1] data-[state=active]:text-white data-[state=active]:shadow-lg text-gray-700"
                >
                  Delivery
                </TabsTrigger>
                <TabsTrigger 
                  value="admin" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#4169E1] data-[state=active]:to-[#FFB6C1] data-[state=active]:text-white data-[state=active]:shadow-lg text-gray-700"
                >
                  Admin
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Label htmlFor="name" className="text-gray-700 font-medium">Full Name</Label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    className="pl-10 rounded-xl border-gray-300 focus:border-[#4169E1] focus:ring-[#4169E1] bg-white text-gray-900 placeholder:text-gray-400"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required={isSignUp}
                  />
                </div>
              </motion.div>
            )}

            <div>
              <Label htmlFor="email" className="text-gray-700 font-medium">Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="pl-10 rounded-xl border-gray-300 focus:border-[#4169E1] focus:ring-[#4169E1] bg-white text-gray-900 placeholder:text-gray-400"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {isSignUp && role !== 'admin' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Label htmlFor="phone" className="text-gray-700 font-medium">Phone Number</Label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="pl-10 rounded-xl border-gray-300 focus:border-[#4169E1] focus:ring-[#4169E1] bg-white text-gray-900 placeholder:text-gray-400"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </motion.div>
            )}

            <div>
              <Label htmlFor="password" className="text-gray-700 font-medium">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 rounded-xl border-gray-300 focus:border-[#4169E1] focus:ring-[#4169E1] bg-white text-gray-900 placeholder:text-gray-400"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            {!isSignUp && (
              <div className="text-right">
                <a href="#" className="text-[#4169E1] hover:text-[#FFB6C1] transition-colors">
                  Forgot password?
                </a>
              </div>
            )}

            <motion.div 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
              animate={{ 
                boxShadow: [
                  '0px 0px 0px rgba(30, 58, 138, 0)',
                  '0px 10px 30px rgba(37, 99, 235, 0.4)',
                  '0px 0px 0px rgba(30, 58, 138, 0)'
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1E3A8A] rounded-xl shadow-lg text-white"
                disabled={loading}
              >
                {loading ? 'Please wait...' : (isSignUp ? 'Sign Up' : 'Sign In')}
              </Button>
            </motion.div>
          </form>

          {/* Toggle Sign In/Sign Up */}
          <div className="mt-6 text-center">
            <span className="text-gray-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            </span>
            {' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[#4169E1] hover:text-[#FFB6C1] transition-colors font-medium"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </div>

          {/* Demo Credentials */}
          {!isSignUp && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 p-4 bg-gradient-to-br from-[#4169E1]/10 to-[#FFB6C1]/10 rounded-xl border border-[#4169E1]/20 backdrop-blur-sm"
            >
              <div className="text-sm text-[#4169E1] mb-2 flex items-center gap-2 font-medium">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-4 h-4" />
                </motion.div>
                <strong>Quick Start Guide</strong>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-gray-700">
                  <strong>✅ New User?</strong> Click "Sign Up" above to create your account with any email
                </p>
                <p className="text-xs text-gray-700">
                  <strong>✅ Registered User?</strong> Enter your email and password to sign in
                </p>
                <div className="border-t border-[#4169E1]/20 my-2 pt-2">
                  <p className="text-xs text-gray-700 mb-1">
                    <strong>🎯 Try Demo Mode:</strong>
                  </p>
                  <p className="text-xs text-gray-600">
                    Email: <span className="font-medium text-gray-800">{role}@techzo.com</span> | Password: <span className="font-medium text-gray-800">demo123</span>
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2 bg-white/50 p-2 rounded">
                💡 <strong>Tip:</strong> Role selection doesn't matter for sign in - we auto-detect your role!
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Back to Home */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-6"
        >
          <motion.button
            whileHover={{ x: -4 }}
            onClick={() => navigate('/')}
            className="text-gray-700 hover:text-[#4169E1] flex items-center gap-2 mx-auto transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}