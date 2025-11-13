import { useNavigate } from 'react-router-dom';
import { Zap, ShoppingCart, Truck, Wrench, Shield, Clock, Sparkles, ArrowRight, Star, ChevronRight, ChevronLeft, Wifi, Award, Heart, Users, Package, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import DemoGuide from './DemoGuide';

export default function LandingPage() {
  const navigate = useNavigate();
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide products
  const products = [
    {
      title: 'Smart Refrigerator',
      desc: 'Keep your food fresh with AI-powered temperature control and inventory management',
      image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500',
      price: '$1,299',
      features: ['Energy Star Certified', 'WiFi Connected', 'Voice Control'],
    },
    {
      title: 'Washing Machine Pro',
      desc: 'Advanced cleaning technology with steam refresh and smart dosing system',
      image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500',
      price: '$899',
      features: ['Auto Detergent Dispenser', 'Smart Sensors', '15 Wash Programs'],
    },
    {
      title: 'Air Conditioner Elite',
      desc: 'Cool your space efficiently with inverter technology and air purification',
      image: 'https://images.unsplash.com/photo-1631545804308-e886f3ca46f7?w=500',
      price: '$749',
      features: ['Inverter Technology', 'Air Purifier', 'Sleep Mode'],
    },
    {
      title: 'Microwave Oven',
      desc: 'Convection cooking meets microwave speed for perfect meals every time',
      image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=500',
      price: '$349',
      features: ['Convection Cooking', 'Auto Cook Menus', 'Child Lock'],
    },
    {
      title: 'Dishwasher Ultra',
      desc: 'Spotless dishes with water-efficient technology and quiet operation',
      image: 'https://images.unsplash.com/photo-1556911261-6bd341186b2f?w=500',
      price: '$699',
      features: ['Whisper Quiet', 'Eco Wash', 'Adjustable Racks'],
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
  };

  const features = [
    { 
      icon: ShoppingCart, 
      title: 'Purchase', 
      desc: 'Browse & buy smart appliances',
      details: 'Explore our wide range of smart appliances including refrigerators, washing machines, air conditioners, and more. Get exclusive deals, easy EMI options, and warranty protection on all products.',
      benefits: [
        'Wide range of premium appliances',
        'Competitive pricing with EMI options',
        'Extended warranty programs',
        'Expert product recommendations'
      ]
    },
    { 
      icon: Truck, 
      title: 'Delivery', 
      desc: 'Track delivery in real-time',
      details: 'Get your appliances delivered safely with our professional delivery network. Track your order in real-time, choose delivery slots, and get installation support.',
      benefits: [
        'Real-time GPS tracking',
        'Flexible delivery scheduling',
        'Professional handling & installation',
        'SMS & email notifications'
      ]
    },
    { 
      icon: Wrench, 
      title: 'Service', 
      desc: 'Expert technician support',
      details: 'Access certified technicians for maintenance, repairs, and troubleshooting. Schedule service requests, track technician arrival, and get instant support.',
      benefits: [
        'Certified & verified technicians',
        'Same-day service available',
        'Transparent pricing',
        'Service history tracking'
      ]
    },
  ];

  const stats = [
    { value: '10k+', label: 'Happy Customers', icon: Users, color: '#2563EB' },
    { value: '500+', label: 'Expert Technicians', icon: Award, color: '#9CA3AF' },
    { value: '24/7', label: 'Support Available', icon: Clock, color: '#2563EB' },
    { value: '98%', label: 'Satisfaction Rate', icon: Heart, color: '#9CA3AF' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0a0e1a] relative overflow-hidden">
      {/* Animated background elements with INTENSE animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 2, 1],
            x: [0, 200, -100, 0],
            y: [0, -150, 50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-br from-[#1E3A8A]/50 via-[#E5E7EB]/20 to-[#1E3A8A]/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.5, 1, 2, 1.5],
            x: [0, -200, 100, 0],
            y: [0, 150, -50, 0],
            rotate: [360, 180, 0, 360],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-[700px] h-[700px] bg-gradient-to-br from-[#E5E7EB]/30 via-[#1E3A8A]/40 to-[#9CA3AF]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 2.2, 1],
            rotate: [0, 360, 720, 0],
            x: [0, 150, -150, 0],
            y: [0, -120, 120, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#9CA3AF]/40 via-[#1E3A8A]/50 to-[#E5E7EB]/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1.8, 1.2],
            rotate: [0, -360, 0],
            x: [0, -100, 100, 0],
            y: [0, 100, -100, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#1E3A8A]/60 to-[#E5E7EB]/40 rounded-full blur-3xl"
        />
      </div>

      {/* Floating particles - RESTRICTED (fewer, slower, subtle) */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-30"
          animate={{
            y: [0, -800],
            x: [0, Math.random() * 100 - 50],
            opacity: [0, 0.3, 0.3, 0],
            scale: [0, 1, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
          style={{
            width: `${Math.random() * 6 + 3}px`,
            height: `${Math.random() * 6 + 3}px`,
            background: ['#1E3A8A', '#E5E7EB', '#9CA3AF'][Math.floor(Math.random() * 3)],
            left: `${Math.random() * 100}%`,
            top: '100%',
            filter: 'blur(1px)'
          }}
        />
      ))}

      {/* Animated Demo Banner with INTENSE effects */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: 0,
          opacity: 1,
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ 
          y: { duration: 0.8, type: "spring" },
          opacity: { duration: 0.8 },
          backgroundPosition: { duration: 4, repeat: Infinity }
        }}
        className="relative z-10 bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-[length:200%_auto] py-3 px-6 text-center shadow-2xl border-b-4 border-[#E5E7EB]"
      >
        <p className="text-white flex items-center justify-center gap-2 flex-wrap font-medium">
          <motion.span
            animate={{ 
              rotate: [0, 360], 
              scale: [1, 1.5, 1],
              y: [0, -8, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-5 h-5 fill-white" />
          </motion.span>
          <strong className="text-lg">Interactive Demo:</strong> Fully functional prototype with all features enabled! 
          <span className="flex items-center gap-1">
            Try all 4 user roles 
            <motion.span
              animate={{ x: [0, 10, 0], scale: [1, 1.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.span>
          </span>
        </p>
      </motion.div>

      {/* Header with EXTREME animations */}
      <motion.header 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative z-10 container mx-auto px-6 py-6"
      >
        <div className="flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.15, rotate: 5 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <motion.div 
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1],
                boxShadow: [
                  '0 0 30px rgba(30, 58, 138, 0.8)',
                  '0 0 50px rgba(229, 231, 235, 0.6)',
                  '0 0 30px rgba(30, 58, 138, 0.8)',
                ]
              }}
              transition={{ 
                rotate: { duration: 12, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity },
                boxShadow: { duration: 3, repeat: Infinity }
              }}
              className="w-16 h-16 bg-gradient-to-br from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] rounded-3xl flex items-center justify-center shadow-2xl"
            >
              <Zap className="w-9 h-9 text-white" />
            </motion.div>
            <motion.span 
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                textShadow: [
                  '0 0 20px rgba(30, 58, 138, 0.8)',
                  '0 0 30px rgba(229, 231, 235, 0.6)',
                  '0 0 20px rgba(30, 58, 138, 0.8)',
                ]
              }}
              transition={{ 
                backgroundPosition: { duration: 3, repeat: Infinity },
                textShadow: { duration: 2, repeat: Infinity }
              }}
              className="text-3xl font-bold text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]"
            >
              TECHZO
            </motion.span>
          </motion.div>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.12, y: -5, rotate: 3 }}
              whileTap={{ scale: 0.92 }}
              animate={{ 
                y: [0, -5, 0],
                boxShadow: [
                  '0 0 15px rgba(30, 58, 138, 0.5)',
                  '0 0 30px rgba(37, 99, 235, 0.6)',
                  '0 0 15px rgba(30, 58, 138, 0.5)',
                ]
              }}
              transition={{ 
                y: { duration: 2, repeat: Infinity },
                boxShadow: { duration: 2, repeat: Infinity }
              }}
              className="px-7 py-3 bg-[#1E3A8A] text-white hover:bg-[#2563EB] rounded-xl transition-all font-medium shadow-lg"
              onClick={() => navigate('/auth')}
            >
              Sign In
            </motion.button>
            <motion.button
              whileHover={{ 
                scale: 1.12, 
                y: -5,
                rotate: -3,
                boxShadow: '0px 20px 50px rgba(30, 58, 138, 0.8)'
              }}
              whileTap={{ scale: 0.92 }}
              animate={{ 
                y: [0, -5, 0],
                boxShadow: [
                  '0px 10px 25px rgba(30, 58, 138, 0.6)',
                  '0px 18px 40px rgba(37, 99, 235, 0.5)',
                  '0px 10px 25px rgba(30, 58, 138, 0.6)',
                ]
              }}
              transition={{ 
                y: { duration: 2, repeat: Infinity },
                boxShadow: { duration: 2, repeat: Infinity }
              }}
              className="px-7 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white rounded-xl shadow-xl font-medium"
              onClick={() => navigate('/auth')}
            >
              Sign Up
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section with EXTREME animations */}
      <section className="relative z-10 container mx-auto px-6 py-12 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              rotate: 0,
              y: [0, -8, 0]
            }}
            transition={{ 
              opacity: { duration: 0.8 },
              scale: { duration: 0.8 },
              rotate: { duration: 0.8 },
              y: { duration: 2.5, repeat: Infinity }
            }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full mb-8 border-2 border-[#E5E7EB]/60 shadow-2xl"
          >
            <motion.span
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Star className="w-5 h-5 text-[#E5E7EB] fill-[#E5E7EB]" />
            </motion.span>
            <motion.span 
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto] font-medium"
            >
              Trusted by 10,000+ customers
            </motion.span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ 
              opacity: 1, 
              y: 0,
            }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white text-6xl font-bold mb-6"
          >
            <motion.span
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Smart Appliance
            </motion.span>
            <br />
            <motion.span 
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                scale: [1, 1.03, 1],
                textShadow: [
                  '0 0 30px rgba(30, 58, 138, 0.5)',
                  '0 0 50px rgba(156, 163, 175, 0.5)',
                  '0 0 30px rgba(229, 231, 235, 0.5)',
                ]
              }}
              transition={{ 
                backgroundPosition: { duration: 3, repeat: Infinity },
                scale: { duration: 2, repeat: Infinity },
                textShadow: { duration: 3, repeat: Infinity }
              }}
              className="text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]"
            >
              Management Platform
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ 
              opacity: 1, 
              y: [0, -3, 0]
            }}
            transition={{ 
              opacity: { duration: 0.8, delay: 0.4 },
              y: { duration: 2, repeat: Infinity, delay: 0.4 }
            }}
            className="text-gray-300 text-xl mb-12"
          >
            From Purchase to Service — All in One Platform
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <motion.button
              whileHover={{ 
                scale: 1.15, 
                y: -8,
                rotate: 5
              }}
              whileTap={{ scale: 0.92 }}
              animate={{
                y: [0, -8, 0],
                boxShadow: [
                  '0px 15px 35px rgba(30, 58, 138, 0.6)',
                  '0px 25px 60px rgba(37, 99, 235, 0.5)',
                  '0px 15px 35px rgba(30, 58, 138, 0.6)',
                ]
              }}
              transition={{
                y: { duration: 2.5, repeat: Infinity },
                boxShadow: { duration: 2.5, repeat: Infinity }
              }}
              className="px-10 py-4 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white rounded-2xl shadow-2xl font-medium flex items-center gap-3 text-lg"
              onClick={() => navigate('/auth')}
            >
              <span>Get Started</span>
              <motion.span
                animate={{ x: [0, 8, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </motion.button>
            <motion.button
              whileHover={{ 
                scale: 1.15, 
                y: -8,
                rotate: -5,
                backgroundColor: 'rgba(229, 231, 235, 0.2)',
                borderColor: '#E5E7EB'
              }}
              whileTap={{ scale: 0.92 }}
              animate={{
                y: [0, -8, 0],
                boxShadow: [
                  '0 0 15px rgba(156, 163, 175, 0.5)',
                  '0 0 30px rgba(229, 231, 235, 0.6)',
                  '0 0 15px rgba(156, 163, 175, 0.5)',
                ]
              }}
              transition={{
                y: { duration: 2.5, repeat: Infinity, delay: 0.5 },
                boxShadow: { duration: 2.5, repeat: Infinity }
              }}
              className="px-10 py-4 border-2 border-[#E5E7EB] text-[#E5E7EB] hover:bg-[#E5E7EB]/10 rounded-2xl font-medium text-lg backdrop-blur-sm"
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Stats with EXTREME animations */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ 
                  scale: 1.2, 
                  y: -15,
                  rotate: idx % 2 === 0 ? 8 : -8
                }}
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  y: { duration: 3.5, repeat: Infinity, delay: idx * 0.2 },
                  rotate: { duration: 4.5, repeat: Infinity, delay: idx * 0.3 },
                  hover: { duration: 0.3 }
                }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-[#E5E7EB]/40 shadow-2xl"
              >
                <motion.div 
                  animate={{ 
                    rotate: [0, 20, -20, 0],
                    scale: [1, 1.3, 1],
                    boxShadow: [
                      '0 15px 40px rgba(30, 58, 138, 0.5)',
                      '0 20px 50px rgba(156, 163, 175, 0.5)',
                      '0 15px 40px rgba(229, 231, 235, 0.5)',
                    ]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    delay: idx * 0.3 
                  }}
                  className="w-14 h-14 bg-gradient-to-br from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-2xl"
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </motion.div>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ 
                    scale: 1,
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ 
                    scale: { delay: 1 + idx * 0.1, type: "spring" },
                    backgroundPosition: { duration: 3, repeat: Infinity }
                  }}
                  className="text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text text-3xl font-bold mb-2 bg-[length:200%_auto]"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Auto-Sliding Product Showcase with MORE animations */}
      <section className="relative z-10 container mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2 
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl font-bold mb-4"
          >
            Our <span className="text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]">Premium Products</span>
          </motion.h2>
          <motion.p 
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-300 text-xl"
          >
            Discover the latest in smart home technology
          </motion.p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Carousel with MORE animations */}
          <div className="relative h-[550px] rounded-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100, scale: 0.9, rotate: 5 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, x: -100, scale: 0.9, rotate: -5 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="absolute inset-0 bg-gradient-to-br from-[#1a1f35] to-[#0f1419] rounded-3xl shadow-2xl overflow-hidden border border-[#1E3A8A]/30"
              >
                <div className="grid md:grid-cols-2 h-full">
                  {/* Image Side with MORE animations */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-[#1E3A8A]/20 to-[#E5E7EB]/10">
                    <motion.img
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 2, -2, 0]
                      }}
                      transition={{ duration: 5, repeat: Infinity }}
                      src={products[currentSlide].image}
                      alt={products[currentSlide].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/80 to-transparent" />
                    <motion.div 
                      initial={{ opacity: 0, y: 30, scale: 0.8 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ 
                        opacity: { delay: 0.3 },
                        y: { delay: 0.3 },
                        scale: { duration: 2, repeat: Infinity, delay: 1 }
                      }}
                      className="absolute bottom-6 left-6"
                    >
                      <span className="bg-gradient-to-r from-[#1E3A8A] to-[#E5E7EB] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-xl">
                        Featured Product
                      </span>
                    </motion.div>

                    {/* Floating price badge */}
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1],
                        boxShadow: [
                          '0 0 20px rgba(30, 58, 138, 0.5)',
                          '0 0 40px rgba(156, 163, 175, 0.5)',
                          '0 0 20px rgba(30, 58, 138, 0.5)',
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-6 right-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl border-2 border-[#1E3A8A]/50"
                    >
                      <motion.p 
                        animate={{
                          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#1E3A8A] to-[#E5E7EB] bg-clip-text bg-[length:200%_auto]"
                      >
                        {products[currentSlide].price}
                      </motion.p>
                    </motion.div>
                  </div>

                  {/* Content Side with MORE animations */}
                  <div className="p-8 flex flex-col justify-center bg-gradient-to-br from-[#1a1f35] to-[#0f1419]">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <motion.h3 
                        animate={{
                          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="text-3xl font-bold mb-4 text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]"
                      >
                        {products[currentSlide].title}
                      </motion.h3>
                      <p className="text-gray-300 mb-6 text-lg">
                        {products[currentSlide].desc}
                      </p>

                      <div className="mb-6">
                        <p className="text-sm text-gray-400 mb-3 font-medium">Key Features:</p>
                        <div className="space-y-2">
                          {products[currentSlide].features.map((feature, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ 
                                opacity: 1, 
                                x: 0,
                                y: [0, -3, 0]
                              }}
                              transition={{ 
                                opacity: { delay: 0.3 + idx * 0.1 },
                                x: { delay: 0.3 + idx * 0.1 },
                                y: { duration: 2, repeat: Infinity, delay: idx * 0.2 }
                              }}
                              className="flex items-center gap-2"
                            >
                              <motion.div 
                                animate={{ 
                                  scale: [1, 1.3, 1],
                                  boxShadow: [
                                    '0 0 5px rgba(156, 163, 175, 0.5)',
                                    '0 0 15px rgba(229, 231, 235, 0.7)',
                                    '0 0 5px rgba(156, 163, 175, 0.5)',
                                  ]
                                }}
                                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                                className="w-2.5 h-2.5 bg-gradient-to-r from-[#1E3A8A] to-[#E5E7EB] rounded-full"
                              />
                              <span className="text-white font-medium">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ 
                          scale: 1.08, 
                          x: 8,
                          rotate: 2
                        }}
                        whileTap={{ scale: 0.95 }}
                        animate={{
                          boxShadow: [
                            '0px 8px 20px rgba(30, 58, 138, 0.4)',
                            '0px 15px 35px rgba(156, 163, 175, 0.4)',
                            '0px 8px 20px rgba(30, 58, 138, 0.4)',
                          ]
                        }}
                        transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
                        className="px-8 py-3.5 bg-gradient-to-r from-[#1E3A8A] to-[#E5E7EB] text-white rounded-xl shadow-lg flex items-center gap-3 font-medium"
                        onClick={() => navigate('/auth')}
                      >
                        Shop Now
                        <motion.span
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="w-5 h-5" />
                        </motion.span>
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons with MORE animations */}
          <motion.button
            whileHover={{ scale: 1.2, x: -5, rotate: -10 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              scale: [1, 1.1, 1],
              boxShadow: [
                '0px 5px 15px rgba(30, 58, 138, 0.4)',
                '0px 10px 25px rgba(156, 163, 175, 0.4)',
                '0px 5px 15px rgba(30, 58, 138, 0.4)',
              ]
            }}
            transition={{
              scale: { duration: 2, repeat: Infinity },
              boxShadow: { duration: 2, repeat: Infinity }
            }}
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center hover:bg-gradient-to-r hover:from-[#1E3A8A] hover:to-[#E5E7EB] text-white transition-all border-2 border-[#1E3A8A]/50"
          >
            <ChevronLeft className="w-7 h-7" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.2, x: 5, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              scale: [1, 1.1, 1],
              boxShadow: [
                '0px 5px 15px rgba(30, 58, 138, 0.4)',
                '0px 10px 25px rgba(156, 163, 175, 0.4)',
                '0px 5px 15px rgba(30, 58, 138, 0.4)',
              ]
            }}
            transition={{
              scale: { duration: 2, repeat: Infinity, delay: 0.5 },
              boxShadow: { duration: 2, repeat: Infinity, delay: 0.5 }
            }}
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center hover:bg-gradient-to-r hover:from-[#1E3A8A] hover:to-[#E5E7EB] text-white transition-all border-2 border-[#1E3A8A]/50"
          >
            <ChevronRight className="w-7 h-7" />
          </motion.button>

          {/* Slide Indicators with animations */}
          <div className="flex justify-center gap-3 mt-8">
            {products.map((_, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.4 }}
                animate={{
                  scale: idx === currentSlide ? [1, 1.2, 1] : 1,
                  width: idx === currentSlide ? '32px' : '10px',
                  boxShadow: idx === currentSlide ? [
                    '0 0 10px rgba(156, 163, 175, 0.5)',
                    '0 0 20px rgba(229, 231, 235, 0.7)',
                    '0 0 10px rgba(156, 163, 175, 0.5)',
                  ] : '0 0 0 rgba(0,0,0,0)'
                }}
                transition={{
                  scale: { duration: 1, repeat: Infinity },
                  width: { duration: 0.3 },
                  boxShadow: { duration: 1, repeat: Infinity }
                }}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide 
                    ? 'bg-gradient-to-r from-[#1E3A8A] to-[#E5E7EB]' 
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="relative z-10 container mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2 
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl font-bold mb-4"
          >
            Everything You Need in <span className="text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]">One Platform</span>
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 * idx }}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotate: 3
              }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-2 border-[#E5E7EB]/40 cursor-pointer transition-all group relative overflow-hidden"
              onClick={() => setSelectedFeature(idx)}
            >
              {/* Animated gradient overlay */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/20 via-[#E5E7EB]/10 to-transparent"
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                  backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.25, rotate: 360 }}
                  animate={{ 
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      '0 10px 30px rgba(30, 58, 138, 0.5)',
                      '0 15px 40px rgba(156, 163, 175, 0.5)',
                      '0 10px 30px rgba(30, 58, 138, 0.5)',
                    ]
                  }}
                  transition={{ 
                    rotate: { duration: 5, repeat: Infinity },
                    scale: { duration: 3, repeat: Infinity },
                    boxShadow: { duration: 3, repeat: Infinity },
                    hover: { type: "spring", stiffness: 200, damping: 15 }
                  }}
                  className="w-18 h-18 bg-gradient-to-br from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] rounded-2xl flex items-center justify-center mb-6 shadow-2xl"
                >
                  <feature.icon className="w-9 h-9 text-white" />
                </motion.div>
                
                <motion.h3 
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text mb-2 font-bold bg-[length:200%_auto]"
                >
                  {feature.title}
                </motion.h3>
                <p className="text-gray-300 mb-4">{feature.desc}</p>
                
                <motion.div
                  className="mt-6 text-[#E5E7EB] flex items-center gap-2 group-hover:gap-5 transition-all font-bold"
                  whileHover={{ x: 6 }}
                >
                  <span>Explore</span>
                  <motion.span
                    animate={{ x: [0, 6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits Section with MORE animations */}
      <section className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { icon: Shield, text: 'Secure & Verified Technicians', color: '#1E3A8A' },
              { icon: Clock, text: '24/7 Customer Support', color: '#9CA3AF' },
              { icon: Wifi, text: 'Real-time Tracking', color: '#E5E7EB' },
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ 
                  scale: 1.1, 
                  y: -10,
                  rotate: idx % 2 === 0 ? 5 : -5
                }}
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, 3, -3, 0]
                }}
                transition={{ 
                  y: { duration: 3, repeat: Infinity, delay: idx * 0.3 },
                  rotate: { duration: 4, repeat: Infinity, delay: idx * 0.4 },
                  hover: { duration: 0.2 }
                }}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-6 rounded-2xl border-2 border-[#E5E7EB]/30 shadow-xl"
              >
                <motion.div 
                  animate={{ 
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.2, 1],
                    boxShadow: [
                      `0 10px 30px ${benefit.color}50`,
                      `0 15px 40px ${benefit.color}70`,
                      `0 10px 30px ${benefit.color}50`,
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: idx * 0.4 }}
                  className="w-14 h-14 bg-gradient-to-br from-[#1E3A8A] to-[#E5E7EB] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                >
                  <benefit.icon className="w-7 h-7 text-white" />
                </motion.div>
                <span className="text-white font-bold">{benefit.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 container mx-auto px-6 py-12 border-t-2 border-[#1E3A8A]/30">
        <div className="flex flex-wrap justify-center gap-6 text-gray-400 mb-6">
          {['About', 'Contact', 'FAQ', 'Privacy Policy'].map((link, idx) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ scale: 1.1, y: -2, color: '#E5E7EB' }}
              animate={{ y: [0, -3, 0] }}
              transition={{ 
                y: { duration: 2, repeat: Infinity, delay: idx * 0.2 }
              }}
              className="hover:text-[#E5E7EB] transition-colors font-medium"
            >
              {link}
            </motion.a>
          ))}
        </div>
        <motion.p 
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]"
        >
          © 2025 TECHZO. All rights reserved.
        </motion.p>
      </footer>

      {/* Demo Guide Modal */}
      <DemoGuide />

      {/* Feature Details Modal */}
      {selectedFeature !== null && (() => {
        const FeatureIcon = features[selectedFeature].icon;
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6" 
            onClick={() => setSelectedFeature(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50, rotate: -5 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              className="bg-gradient-to-br from-[#1a1f35] to-[#0f1419] rounded-3xl p-8 max-w-2xl w-full shadow-2xl border-2 border-[#E5E7EB]/40" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ 
                    rotate: { duration: 3, repeat: Infinity },
                    hover: { duration: 0.6 }
                  }}
                  className="w-16 h-16 bg-gradient-to-br from-[#1E3A8A] to-[#E5E7EB] rounded-2xl flex items-center justify-center shadow-xl"
                >
                  <FeatureIcon className="w-8 h-8 text-white" />
                </motion.div>
                <motion.h3 
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#1E3A8A] via-[#E5E7EB] to-[#1E3A8A] bg-clip-text bg-[length:200%_auto]"
                >
                  {features[selectedFeature].title}
                </motion.h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">{features[selectedFeature].details}</p>
              
              <div className="space-y-3">
                <h4 className="text-[#E5E7EB] font-bold">Key Benefits:</h4>
                {features[selectedFeature].benefits.map((benefit, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0,
                      y: [0, -3, 0]
                    }}
                    transition={{ 
                      opacity: { delay: idx * 0.1 },
                      x: { delay: idx * 0.1 },
                      y: { duration: 2, repeat: Infinity, delay: idx * 0.2 }
                    }}
                    className="flex items-start gap-3"
                  >
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                      transition={{ 
                        scale: { duration: 2, repeat: Infinity, delay: idx * 0.3 },
                        rotate: { duration: 4, repeat: Infinity, delay: idx * 0.4 }
                      }}
                      className="w-6 h-6 bg-gradient-to-br from-[#1E3A8A] to-[#E5E7EB] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                    <span className="text-white font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white rounded-xl shadow-md font-medium"
                  onClick={() => navigate('/auth')}
                >
                  Get Started
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 border-2 border-[#E5E7EB] text-[#E5E7EB] rounded-xl font-medium"
                  onClick={() => setSelectedFeature(null)}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        );
      })()}
    </div>
  );
}