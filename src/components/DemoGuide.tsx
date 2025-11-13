import { useState, useEffect } from 'react';
import { X, Zap, User, Wrench, Truck, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

export default function DemoGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show guide on first visit
    const hasSeenGuide = localStorage.getItem('techzo_demo_guide_seen');
    if (!hasSeenGuide) {
      setTimeout(() => setIsOpen(true), 1000);
      localStorage.setItem('techzo_demo_guide_seen', 'true');
    }
  }, []);

  if (!isOpen) return null;

  const roles = [
    {
      icon: User,
      name: 'Customer',
      email: 'customer@techzo.com',
      features: ['Browse products', 'Place orders', 'Track deliveries', 'Request service'],
      color: 'bg-blue-500'
    },
    {
      icon: Wrench,
      name: 'Technician',
      email: 'technician@techzo.com',
      features: ['View assigned jobs', 'Update job status', 'Upload reports', 'Track earnings'],
      color: 'bg-green-500'
    },
    {
      icon: Truck,
      name: 'Delivery Agent',
      email: 'delivery@techzo.com',
      features: ['View deliveries', 'Update delivery status', 'Track routes', 'View earnings'],
      color: 'bg-orange-500'
    },
    {
      icon: Shield,
      name: 'Admin',
      email: 'admin@techzo.com',
      features: ['User management', 'Order oversight', 'Analytics dashboard', 'Payment tracking'],
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full my-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0047FF] to-[#0066FF] rounded-t-3xl p-6 relative">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center">
              <Zap className="w-7 h-7 text-[#0047FF]" />
            </div>
            <div>
              <h2 className="text-white text-2xl">Welcome to TECHZO Demo!</h2>
              <p className="text-white/80">Explore all features with demo accounts</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 mb-6 border-2 border-green-200">
            <p className="text-sm text-gray-700">
              <strong className="text-green-700">🎯 Fully Functional Demo</strong> - 
              All features are working with realistic mock data. Try placing orders, tracking deliveries, 
              managing services, and exploring the admin dashboard!
            </p>
          </div>

          <h3 className="text-gray-900 mb-4">Choose a role to explore:</h3>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {roles.map((role) => (
              <div
                key={role.name}
                className="border-2 border-gray-200 rounded-2xl p-4 hover:border-[#0047FF] transition-all cursor-pointer group"
                onClick={() => {
                  setIsOpen(false);
                  navigate('/auth');
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${role.color} rounded-xl flex items-center justify-center`}>
                    <role.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-gray-900 group-hover:text-[#0047FF] transition-colors">
                      {role.name}
                    </h4>
                    <p className="text-xs text-gray-600">{role.email}</p>
                  </div>
                </div>
                <ul className="space-y-1 text-sm text-gray-600">
                  {role.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-2xl p-4 mb-6">
            <h4 className="text-gray-900 mb-2">How to Login:</h4>
            <ol className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#0047FF]">1.</span>
                <span>Click "Get Started" or "Sign In" button</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0047FF]">2.</span>
                <span>Select a role (Customer, Technician, Delivery, or Admin)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0047FF]">3.</span>
                <span>Use the email shown above for your chosen role</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0047FF]">4.</span>
                <span>Enter any password (e.g., "demo123") and sign in!</span>
              </li>
            </ol>
          </div>

          <div className="flex gap-3">
            <Button
              className="flex-1 bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
              onClick={() => {
                setIsOpen(false);
                navigate('/auth');
              }}
            >
              Try Demo Now
            </Button>
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => setIsOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
