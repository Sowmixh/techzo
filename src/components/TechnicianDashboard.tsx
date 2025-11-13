import { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Briefcase, Upload, History, User as UserIcon, LogOut, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import TechnicianHome from './technician/TechnicianHome';
import TechnicianJobs from './technician/TechnicianJobs';
import TechnicianUpload from './technician/TechnicianUpload';
import TechnicianHistory from './technician/TechnicianHistory';
import TechnicianProfile from './technician/TechnicianProfile';
import type { User } from '../App';

interface TechnicianDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function TechnicianDashboard({ user, onLogout }: TechnicianDashboardProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Home', path: '/technician' },
    { icon: Briefcase, label: 'Assigned Jobs', path: '/technician/jobs' },
    { icon: Upload, label: 'Upload Proof', path: '/technician/upload' },
    { icon: History, label: 'History', path: '/technician/history' },
    { icon: UserIcon, label: 'Profile', path: '/technician/profile' },
  ];

  const isActive = (path: string) => {
    if (path === '/technician') {
      return location.pathname === '/technician' || location.pathname === '/technician/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#F8F9FB] via-[#E8EEF5] to-[#F0F4F8] overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-200 shadow-lg
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-transparent bg-gradient-to-r from-[#622347] via-[#E0B4B2] to-[#622347] bg-clip-text text-xl">TECHZO</h2>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>
            <p className="text-gray-600 mt-1">Technician Portal</p>
          </div>

          <nav className="flex-1 p-4 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all
                  ${isActive(item.path)
                    ? 'bg-gradient-to-r from-[#622347] to-[#E0B4B2] text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 px-4 py-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#622347] to-[#E0B4B2] rounded-full flex items-center justify-center text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 truncate">{user.name}</p>
                <p className="text-gray-500 text-sm truncate">{user.email}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={onLogout}
            >
              <LogOut className="w-5 h-5 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="lg:hidden bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-transparent bg-gradient-to-r from-[#622347] via-[#E0B4B2] to-[#622347] bg-clip-text text-xl">TECHZO</h2>
            <button onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>

        <div className="p-6 lg:p-8">
          <Routes>
            <Route index element={<TechnicianHome user={user} />} />
            <Route path="jobs" element={<TechnicianJobs />} />
            <Route path="upload" element={<TechnicianUpload />} />
            <Route path="history" element={<TechnicianHistory />} />
            <Route path="profile" element={<TechnicianProfile user={user} />} />
          </Routes>
        </div>
      </main>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}