import { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Package, Wrench, CreditCard, User as UserIcon, LogOut, Menu, X, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import CustomerHome from './customer/CustomerHome';
import CustomerShop from './customer/CustomerShop';
import CustomerOrders from './customer/CustomerOrders';
import CustomerService from './customer/CustomerService';
import CustomerPayments from './customer/CustomerPayments';
import CustomerProfile from './customer/CustomerProfile';
import type { User } from '../App';

interface CustomerDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function CustomerDashboard({ user, onLogout }: CustomerDashboardProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Home', path: '/customer' },
    { icon: ShoppingBag, label: 'Shop', path: '/customer/shop' },
    { icon: Package, label: 'My Orders', path: '/customer/orders' },
    { icon: Wrench, label: 'Service Requests', path: '/customer/service' },
    { icon: CreditCard, label: 'Payments', path: '/customer/payments' },
    { icon: UserIcon, label: 'Profile', path: '/customer/profile' },
  ];

  const isActive = (path: string) => {
    if (path === '/customer') {
      return location.pathname === '/customer' || location.pathname === '/customer/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-[#0D1117] overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-[#161B22] to-[#0D1117] border-r border-[#30363D] shadow-2xl
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-[#30363D]">
            <div className="flex items-center justify-between">
              <motion.h2 
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-transparent bg-gradient-to-r from-[#58A6FF] via-[#1F6FEB] to-[#58A6FF] bg-clip-text text-xl bg-[length:200%_auto]"
              >
                TECHZO
              </motion.h2>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
                <X className="w-6 h-6 text-[#C9D1D9]" />
              </button>
            </div>
            <p className="text-[#8B949E] mt-1">Customer Portal</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            {menuItems.map((item, idx) => (
              <motion.button
                key={item.path}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate(item.path);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all relative overflow-hidden
                  ${isActive(item.path)
                    ? 'bg-gradient-to-r from-[#1F6FEB] to-[#58A6FF] text-white shadow-lg shadow-[#58A6FF]/30'
                    : 'text-[#8B949E] hover:bg-[#161B22] hover:text-[#C9D1D9]'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </motion.button>
            ))}
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-[#30363D]">
            <div className="flex items-center gap-3 px-4 py-3 mb-2">
              <motion.div 
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                }}
                className="w-10 h-10 bg-gradient-to-br from-[#58A6FF] to-[#1F6FEB] rounded-full flex items-center justify-center text-white shadow-lg"
              >
                {user.name.charAt(0).toUpperCase()}
              </motion.div>
              <div className="flex-1 min-w-0">
                <p className="text-[#C9D1D9] truncate">{user.name}</p>
                <p className="text-[#8B949E] text-sm truncate">{user.email}</p>
              </div>
            </div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="ghost"
                className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10"
                onClick={onLogout}
              >
                <LogOut className="w-5 h-5 mr-3" />
                Logout
              </Button>
            </motion.div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="lg:hidden bg-gradient-to-r from-[#161B22] to-[#0D1117] border-b border-[#30363D] p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <motion.h2 
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-transparent bg-gradient-to-r from-[#58A6FF] via-[#1F6FEB] to-[#58A6FF] bg-clip-text text-xl bg-[length:200%_auto]"
            >
              TECHZO
            </motion.h2>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6 text-[#C9D1D9]" />
            </motion.button>
          </div>
        </div>

        <div className="p-6 lg:p-8">
          <Routes>
            <Route index element={<CustomerHome user={user} />} />
            <Route path="orders" element={<CustomerOrders />} />
            <Route path="service" element={<CustomerService />} />
            <Route path="payments" element={<CustomerPayments />} />
            <Route path="profile" element={<CustomerProfile user={user} />} />
            <Route path="shop" element={<CustomerShop />} />
          </Routes>
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}