import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Button } from './ui/button';
import { AlertCircle, CheckCircle, Loader2, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { healthCheck } from '../utils/api';

export default function BackendStatus() {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [message, setMessage] = useState('Checking backend connection...');
  const [showAlert, setShowAlert] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  const checkConnection = async () => {
    setStatus('checking');
    try {
      const response = await healthCheck();
      
      if (response && response.status === 'OK') {
        if (response.mode === 'mock') {
          setStatus('offline');
          setIsOfflineMode(true);
          setMessage('Running in OFFLINE MODE with mock data');
          setShowAlert(true);
        } else {
          setStatus('online');
          setIsOfflineMode(false);
          setMessage('Backend connected successfully');
          setTimeout(() => setShowAlert(false), 3000);
        }
      } else {
        setStatus('offline');
        setIsOfflineMode(true);
        setMessage('Backend not available - using offline mode');
        setShowAlert(true);
      }
    } catch (error) {
      setStatus('offline');
      setIsOfflineMode(true);
      setMessage('Backend not available - using offline mode');
      setShowAlert(true);
    }
  };

  useEffect(() => {
    checkConnection();
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!showAlert && status === 'online') {
    return null;
  }

  if (status === 'checking') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 right-4 z-50 max-w-md"
      >
        <Alert className="bg-white/95 border-[#4169E1]/30 backdrop-blur-xl shadow-lg text-gray-800">
          <Loader2 className="h-4 w-4 animate-spin text-[#4169E1]" />
          <AlertTitle className="text-gray-900 font-bold">Connecting...</AlertTitle>
          <AlertDescription className="text-gray-700">
            {message}
          </AlertDescription>
        </Alert>
      </motion.div>
    );
  }

  if (status === 'online') {
    return (
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-4 right-4 z-50 max-w-md"
        >
          <Alert className="bg-white/95 border-green-400/30 backdrop-blur-xl shadow-lg text-gray-800">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <AlertTitle className="text-gray-900 font-bold">Connected</AlertTitle>
            <AlertDescription className="text-gray-700">
              {message}
            </AlertDescription>
          </Alert>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 right-4 z-50 max-w-md"
    >
      <Alert className="bg-white/95 border-amber-400/30 backdrop-blur-xl shadow-lg text-gray-800">
        <WifiOff className="h-4 w-4 text-amber-500" />
        <AlertTitle className="text-gray-900 font-bold">Offline Mode</AlertTitle>
        <AlertDescription className="text-gray-700 space-y-3">
          <p>{message}</p>
          <div className="space-y-2">
            <p className="text-sm">✅ You can still use the app with mock data!</p>
            <p className="text-sm text-gray-900 font-medium">To connect to the real backend:</p>
            <ol className="text-sm list-decimal list-inside space-y-1">
              <li>Open terminal: <code className="bg-gray-100 px-1 rounded text-[#4169E1] font-medium">cd backend</code></li>
              <li>Install: <code className="bg-gray-100 px-1 rounded text-[#4169E1] font-medium">npm install</code></li>
              <li>Start: <code className="bg-gray-100 px-1 rounded text-[#4169E1] font-medium">npm start</code></li>
            </ol>
            <p className="text-sm mt-2">Backend runs on: <strong className="text-[#4169E1]">http://localhost:5000</strong></p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }}
          >
            <Button 
              onClick={checkConnection} 
              size="sm"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-orange-500 hover:to-amber-500 shadow-lg"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Check Backend Connection
            </Button>
          </motion.div>
        </AlertDescription>
      </Alert>
    </motion.div>
  );
}
