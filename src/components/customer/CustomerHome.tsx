import { useState, useEffect } from 'react';
import { ShoppingCart, Wrench, Package, TrendingUp, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import type { User } from '../../App';
import { productAPI, orderAPI, serviceAPI } from '../../utils/api';
import { useCart } from '../../contexts/CartContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useNavigate } from 'react-router-dom';

interface CustomerHomeProps {
  user: User;
}

export default function CustomerHome({ user }: CustomerHomeProps) {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeOrders: 0,
    serviceRequests: 0,
    totalPurchases: 0
  });
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const { addToCart, cart, getCartCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load products
      const productsRes = await productAPI.getAll();
      if (productsRes.success) {
        // Get first 4 products for featured section
        const productsList = productsRes.data?.products || productsRes.data || [];
        setProducts(Array.isArray(productsList) ? productsList.slice(0, 4) : []);
      }

      // Load stats
      const ordersRes = await orderAPI.getAll();
      const servicesRes = await serviceAPI.getAll();
      
      if (ordersRes.success) {
        const orders = ordersRes.data?.orders || ordersRes.data || [];
        const activeOrders = orders.filter((o: any) => 
          !['delivered', 'cancelled'].includes(o.status)
        ).length;
        setStats(prev => ({
          ...prev,
          activeOrders,
          totalPurchases: orders.length
        }));
      }

      if (servicesRes.success) {
        const services = servicesRes.data?.services || servicesRes.data || [];
        const activeServices = services.filter((s: any) => 
          s.status !== 'completed'
        ).length;
        setStats(prev => ({ ...prev, serviceRequests: activeServices }));
      }
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: any) => {
    addToCart(product);
  };

  const statCards = [
    { icon: Package, label: 'Active Orders', value: stats.activeOrders.toString(), gradient: 'from-[#1F6FEB] to-[#58A6FF]', glow: 'shadow-[#58A6FF]/50' },
    { icon: Wrench, label: 'Service Requests', value: stats.serviceRequests.toString(), gradient: 'from-[#58A6FF] to-[#1F6FEB]', glow: 'shadow-[#1F6FEB]/50' },
    { icon: ShoppingCart, label: 'Total Purchases', value: stats.totalPurchases.toString(), gradient: 'from-[#2EA043] to-[#26A641]', glow: 'shadow-[#2EA043]/50' },
    { icon: ShoppingBag, label: 'Cart Items', value: getCartCount().toString(), gradient: 'from-[#1F6FEB] via-[#58A6FF] to-[#2EA043]', glow: 'shadow-[#58A6FF]/30' },
  ];

  return (
    <div className="space-y-6">
      {/* GitHub Dark Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative bg-gradient-to-br from-[#161B22] via-[#0D1117] to-[#161B22] rounded-3xl p-8 overflow-hidden border border-[#30363D]"
      >
        {/* Ambient glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#58A6FF]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1F6FEB]/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center gap-3 mb-3"
          >
            <h1 className="text-3xl text-[#C9D1D9]">Welcome back, {user.name}</h1>
            <motion.span
              animate={{ rotate: [0, 14, -8, 14, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
              className="text-3xl"
            >
              👋
            </motion.span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-[#8B949E] flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-[#58A6FF]" />
            Your smart appliance command center
          </motion.p>
        </div>
      </motion.div>

      {/* Glassmorphic Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            whileHover={{ y: -5 }}
          >
            <Card className={`p-6 rounded-2xl border border-[#30363D] bg-gradient-to-br from-[#161B22]/80 to-[#0D1117]/80 backdrop-blur-xl hover:shadow-2xl hover:${stat.glow} transition-all overflow-hidden relative group cursor-pointer`}>
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9D1D9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-4 relative z-10">
                <motion.div 
                  className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <p className="text-[#8B949E] text-sm">{stat.label}</p>
                  <motion.p 
                    className="text-2xl text-[#C9D1D9]"
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 0.3, delay: idx * 0.1 + 0.4 }}
                  >
                    {stat.value}
                  </motion.p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Featured Appliances */}
      <div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-between mb-4"
        >
          <motion.h2 
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            className="text-2xl text-[#C9D1D9] flex items-center gap-2"
          >
            <Sparkles className="w-6 h-6 text-[#58A6FF]" />
            Featured Appliances
          </motion.h2>
          <motion.div whileHover={{ x: 5 }}>
            <Button 
              variant="ghost" 
              className="text-[#58A6FF] hover:text-[#1F6FEB] hover:bg-[#161B22] transition-colors"
              onClick={() => navigate('/customer/shop')}
            >
              View All →
            </Button>
          </motion.div>
        </motion.div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="rounded-2xl border border-[#30363D] bg-[#161B22]/50 h-80 animate-pulse">
                <div className="bg-[#C9D1D9]/5 h-48"></div>
                <div className="p-4 space-y-2">
                  <div className="bg-[#C9D1D9]/5 h-4 rounded"></div>
                  <div className="bg-[#C9D1D9]/5 h-6 rounded w-24"></div>
                  <div className="bg-[#C9D1D9]/5 h-10 rounded"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="rounded-2xl border border-[#30363D] bg-gradient-to-br from-[#161B22]/90 to-[#0D1117]/90 backdrop-blur-xl hover:border-[#58A6FF]/50 hover:shadow-2xl hover:shadow-[#58A6FF]/20 transition-all overflow-hidden group cursor-pointer h-full relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#58A6FF]/10 via-transparent to-[#1F6FEB]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-[#58A6FF]/20 to-[#1F6FEB]/20 h-48 overflow-hidden">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <Badge className="absolute top-4 right-4 bg-gradient-to-r from-[#1F6FEB] to-[#58A6FF] hover:from-[#58A6FF] hover:to-[#1F6FEB] border-0 shadow-lg text-white">
                          ⭐ {product.rating}
                        </Badge>
                      </motion.div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-[#C9D1D9] mb-1 line-clamp-1">{product.name}</h3>
                      <p className="bg-gradient-to-r from-[#58A6FF] to-[#1F6FEB] bg-clip-text text-transparent text-xl mb-1">
                        ₹{product.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-[#8B949E] mb-3">{product.category}</p>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          className="w-full bg-gradient-to-r from-[#2EA043] to-[#26A641] hover:from-[#26A641] hover:to-[#2EA043] rounded-xl border-0 shadow-lg text-white"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* GitHub Dark Service Offers */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ y: -5 }}
        >
          <Card className="rounded-2xl border border-[#30363D] bg-gradient-to-br from-[#161B22]/90 to-[#0D1117]/90 backdrop-blur-xl p-6 hover:border-[#58A6FF]/50 hover:shadow-2xl hover:shadow-[#58A6FF]/20 transition-all overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#58A6FF]/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <motion.div
              whileHover={{ rotate: 15, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#1F6FEB] to-[#58A6FF] rounded-xl flex items-center justify-center shadow-lg shadow-[#58A6FF]/50 relative z-10 mb-4">
                <Wrench className="w-7 h-7 text-white" />
              </div>
            </motion.div>
            <h3 className="text-xl text-[#C9D1D9] mb-2 relative z-10">Free Installation</h3>
            <p className="text-[#8B949E] mb-4 relative z-10">Get professional installation for all major appliances at no extra cost</p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                className="bg-gradient-to-r from-[#1F6FEB] to-[#58A6FF] hover:from-[#58A6FF] hover:to-[#1F6FEB] rounded-xl relative z-10 shadow-lg border-0 text-white"
                onClick={() => setSelectedFeature('installation')}
              >
                Learn More
              </Button>
            </motion.div>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0 }}
          whileHover={{ y: -5 }}
        >
          <Card className="rounded-2xl border border-[#30363D] bg-gradient-to-br from-[#161B22]/90 to-[#0D1117]/90 backdrop-blur-xl p-6 hover:border-[#2EA043]/50 hover:shadow-2xl hover:shadow-[#2EA043]/20 transition-all overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#2EA043]/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <motion.div
              whileHover={{ rotate: 15, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#2EA043] to-[#26A641] rounded-xl flex items-center justify-center shadow-lg shadow-[#2EA043]/50 relative z-10 mb-4">
                <Package className="w-7 h-7 text-white" />
              </div>
            </motion.div>
            <h3 className="text-xl text-[#C9D1D9] mb-2 relative z-10">Extended Warranty</h3>
            <p className="text-[#8B949E] mb-4 relative z-10">Protect your investment with our comprehensive warranty plans</p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                className="bg-gradient-to-r from-[#2EA043] to-[#26A641] hover:from-[#26A641] hover:to-[#2EA043] rounded-xl relative z-10 shadow-lg border-0 text-white"
                onClick={() => setSelectedFeature('warranty')}
              >
                View Plans
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </div>

      {/* Feature Details Dialog */}
      <Dialog open={selectedFeature !== null} onOpenChange={() => setSelectedFeature(null)}>
        <DialogContent className="rounded-2xl bg-[#161B22] border border-[#30363D] text-[#C9D1D9]" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle className="text-[#C9D1D9]">
              {selectedFeature === 'installation' ? 'Free Installation Service' : 'Extended Warranty Plans'}
            </DialogTitle>
          </DialogHeader>
          {selectedFeature === 'installation' ? (
            <div className="space-y-3 mt-4">
              <p className="text-[#8B949E]">Our professional installation service includes:</p>
              <ul className="list-disc list-inside space-y-2 text-[#C9D1D9]">
                <li>Expert technician visit at your convenience</li>
                <li>Complete installation and setup</li>
                <li>Safety checks and testing</li>
                <li>Removal of packaging materials</li>
                <li>Basic usage demonstration</li>
              </ul>
              <p className="text-[#2EA043] mt-4">✓ Completely FREE with every purchase</p>
            </div>
          ) : (
            <div className="space-y-3 mt-4">
              <p className="text-[#8B949E]">Choose the perfect warranty plan for your needs:</p>
              <div className="space-y-3 mt-3">
                <Card className="p-4 border border-[#58A6FF]/30 bg-[#58A6FF]/10">
                  <h4 className="text-[#58A6FF] mb-2">Basic Plan - ₹999/year</h4>
                  <ul className="text-sm space-y-1 text-[#8B949E]">
                    <li>✓ Parts replacement</li>
                    <li>✓ 2 free service visits</li>
                  </ul>
                </Card>
                <Card className="p-4 border border-[#1F6FEB]/50 bg-[#1F6FEB]/10">
                  <h4 className="text-[#1F6FEB] mb-2">Premium Plan - ₹1,999/year</h4>
                  <ul className="text-sm space-y-1 text-[#8B949E]">
                    <li>✓ Parts + Labor coverage</li>
                    <li>✓ Unlimited service visits</li>
                    <li>✓ Priority support</li>
                  </ul>
                </Card>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
