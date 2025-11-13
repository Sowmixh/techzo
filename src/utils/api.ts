// Mock user data storage (simulates database)
const mockUsers: any[] = [
  {
    id: '1',
    email: 'customer@techzo.com',
    password: 'demo123',
    name: 'John Customer',
    role: 'customer',
    phone: '+1-555-0101',
  },
  {
    id: '2',
    email: 'technician@techzo.com',
    password: 'demo123',
    name: 'Mike Technician',
    role: 'technician',
    phone: '+1-555-0102',
  },
  {
    id: '3',
    email: 'delivery@techzo.com',
    password: 'demo123',
    name: 'Sarah Delivery',
    role: 'delivery_agent',
    phone: '+1-555-0103',
  },
  {
    id: '4',
    email: 'admin@techzo.com',
    password: 'demo123',
    name: 'Admin User',
    role: 'admin',
    phone: '+1-555-0104',
  },
];

// Counter for generating unique IDs
let userIdCounter = 1;

// Mock products data with better images
const mockProducts = [
  {
    id: '1',
    name: 'Smart Refrigerator Pro',
    category: 'Refrigerator',
    price: 1299,
    description: 'AI-powered temperature control with inventory management and energy efficiency',
    image: 'https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZWZyaWdlcmF0b3IlMjBraXRjaGVufGVufDF8fHx8MTc2Mjk2MTQzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    inStock: true,
    warranty: '2 years',
  },
  {
    id: '2',
    name: 'Washing Machine Elite',
    category: 'Washing Machine',
    price: 899,
    description: 'Advanced cleaning with steam refresh and smart dosing system',
    image: 'https://images.unsplash.com/photo-1624381987697-3f93d65ddeea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcnl8ZW58MXx8fHwxNzYyOTUxOTg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    inStock: true,
    warranty: '3 years',
  },
  {
    id: '3',
    name: 'Air Conditioner Ultra',
    category: 'Air Conditioner',
    price: 749,
    description: 'Inverter technology with air purification and smart cooling',
    image: 'https://images.unsplash.com/photo-1757219525975-03b5984bc6e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMHVuaXR8ZW58MXx8fHwxNzYyOTcyMDkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    inStock: true,
    warranty: '2 years',
  },
  {
    id: '4',
    name: 'Microwave Oven Deluxe',
    category: 'Microwave',
    price: 349,
    description: 'Convection cooking meets microwave speed with auto-cook menus',
    image: 'https://images.unsplash.com/photo-1608384156808-418b5c079968?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3dhdmUlMjBvdmVuJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NjI5Njk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.5,
    inStock: true,
    warranty: '1 year',
  },
  {
    id: '5',
    name: 'Dishwasher Premium',
    category: 'Dishwasher',
    price: 699,
    description: 'Whisper-quiet operation with eco-wash and adjustable racks',
    image: 'https://images.unsplash.com/photo-1758631130778-42d518bf13aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNod2FzaGVyJTIwa2l0Y2hlbiUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NjMwMDc3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    inStock: true,
    warranty: '2 years',
  },
];

// Mock orders data
const mockOrders = [
  {
    id: '1',
    items: [
      { productId: '1', quantity: 1 },
      { productId: '2', quantity: 2 },
    ],
    deliveryAddress: '123 Techzo Lane, Techville',
    paymentMethod: 'credit_card',
    totalAmount: 2097,
    status: 'shipped',
    createdAt: '2023-10-01T10:00:00Z',
  },
  {
    id: '2',
    items: [
      { productId: '3', quantity: 1 },
      { productId: '4', quantity: 1 },
    ],
    deliveryAddress: '456 Techzo Street, Techville',
    paymentMethod: 'upi',
    totalAmount: 1098,
    status: 'pending',
    createdAt: '2023-10-02T14:30:00Z',
  },
];

// Mock services data
const mockServices = [
  {
    id: '1',
    productId: '1',
    productName: 'Smart Refrigerator Pro',
    issueType: 'Leakage',
    description: 'Water leakage from the back panel',
    preferredDate: '2023-10-05',
    address: '123 Techzo Lane, Techville',
    status: 'assigned',
    technicianId: '2',
    createdAt: '2023-10-03T09:00:00Z',
  },
  {
    id: '2',
    productId: '3',
    productName: 'Air Conditioner Ultra',
    issueType: 'Noise',
    description: 'Excessive noise from the unit',
    preferredDate: '2023-10-06',
    address: '456 Techzo Street, Techville',
    status: 'pending',
    createdAt: '2023-10-04T11:00:00Z',
  },
];

// Mock delivery data
const mockDelivery = [
  {
    id: '1',
    orderId: '1',
    agentId: '3',
    status: 'in_transit',
    message: 'Delivery agent is on the way',
    location: 'Techzo Lane, Techville',
    createdAt: '2023-10-01T10:30:00Z',
  },
  {
    id: '2',
    orderId: '2',
    agentId: '3',
    status: 'pending',
    message: 'Waiting for agent assignment',
    createdAt: '2023-10-02T15:00:00Z',
  },
];

// Mock payments data
const mockPayments = [
  {
    id: '1',
    orderId: '1',
    amount: 2097,
    paymentMethod: 'credit_card',
    gateway: 'stripe',
    status: 'completed',
    createdAt: '2023-10-01T10:00:00Z',
  },
  {
    id: '2',
    orderId: '2',
    amount: 1098,
    paymentMethod: 'upi',
    status: 'pending',
    createdAt: '2023-10-02T14:30:00Z',
  },
];

// Mock technicians data
const mockTechnicians = [
  {
    id: '2',
    name: 'Mike Technician',
    phone: '+1-555-0102',
    status: 'available',
    rating: 4.7,
    servicesCompleted: 10,
    createdAt: '2023-09-30T08:00:00Z',
  },
  {
    id: '5',
    name: 'John Doe',
    phone: '+1-555-0105',
    status: 'busy',
    rating: 4.5,
    servicesCompleted: 5,
    createdAt: '2023-09-30T09:00:00Z',
  },
];

// Mock admin data
const mockAdmin = {
  dashboard: {
    totalUsers: 4,
    totalOrders: 2,
    totalServices: 2,
    totalPayments: 2,
    totalRevenue: 3195,
  },
  users: mockUsers,
  orders: mockOrders,
  services: mockServices,
  payments: mockPayments,
  analytics: {
    revenue: [
      { period: '2023-10-01', amount: 2097 },
      { period: '2023-10-02', amount: 1098 },
    ],
    performance: {
      totalTechnicians: 2,
      totalDeliveries: 2,
      totalOrders: 2,
      totalServices: 2,
    },
  },
};

// Mock health check data
const mockHealthCheckData = {
  status: 'healthy',
  uptime: '2023-10-01T00:00:00Z',
  version: '1.0.0',
  environment: 'production',
};

// Mock API functions
export const mockAuthAPI = {
  login: async (email: string, password: string) => {
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }
    
    // Check password - accept both the stored password and 'demo123' for demo accounts
    if (user.password === password || password === 'demo123') {
      return {
        success: true,
        token: 'mock_token_' + user.id,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          phone: user.phone,
        },
      };
    }
    
    return { success: false, message: 'Invalid email or password' };
  },

  register: async (userData: {
    email: string;
    password: string;
    name: string;
    role: string;
    phone?: string;
    address?: string;
  }) => {
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, message: 'User already exists' };
    }
    const id = (userIdCounter++).toString();

const newUser = {
  id,
  email: userData.email,
  password: userData.password, // Store the password
  name: userData.name,
  role: userData.role === 'delivery' ? 'delivery_agent' : userData.role,
  phone: userData.phone || '',
  address: userData.address || '',
};

    mockUsers.push(newUser);
    console.log('New user registered:', newUser);
    console.log('All users:', mockUsers);
    return {
      success: true,
      token: 'mock_token_' + newUser.id,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        phone: newUser.phone,
      },
    };
  },

  verify: async (token: string) => {
    const userId = token.replace('mock_token_', '');
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      return {
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            phone: user.phone,
          },
        },
      };
    }
    return { success: false, message: 'Invalid token' };
  },

  verifyToken: async (token: string) => {
    const userId = token.replace('mock_token_', '');
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          phone: user.phone,
        },
      };
    }
    return { success: false, message: 'Invalid token' };
  },

  logout: async () => {
    // In a real app, this would invalidate the token on the server
    return { success: true, message: 'Logged out successfully' };
  },
};

export const mockProductAPI = {
  getAll: async (filters?: {
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  }) => {
    let filteredProducts = mockProducts;
    if (filters) {
      if (filters.category) {
        filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
      }
      if (filters.brand) {
        filteredProducts = filteredProducts.filter(p => p.brand?.toLowerCase() === filters.brand.toLowerCase());
      }
      if (filters.minPrice !== undefined) {
        filteredProducts = filteredProducts.filter(p => p.price >= filters.minPrice);
      }
      if (filters.maxPrice !== undefined) {
        filteredProducts = filteredProducts.filter(p => p.price <= filters.maxPrice);
      }
      if (filters.search) {
        filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()));
      }
    }
    return filteredProducts;
  },

  getById: async (id: string) => {
    const product = mockProducts.find(p => p.id === id);
    if (product) {
      return product;
    }
    return { success: false, message: 'Product not found' };
  },

  getCategories: async () => {
    const categories = Array.from(new Set(mockProducts.map(p => p.category)));
    return categories;
  },

  create: async (productData: any) => {
  const id = (userIdCounter++).toString(); // safer syntax
  const newProduct = {
    id,
    ...productData,
  };
  mockProducts.push(newProduct);
  return newProduct;
},

  update: async (id: string, updates: any) => {
    const productIndex = mockProducts.findIndex(p => p.id === id);
    if (productIndex !== -1) {
      const updatedProduct = {
        ...mockProducts[productIndex],
        ...updates,
      };
      mockProducts[productIndex] = updatedProduct;
      return updatedProduct;
    }
    return { success: false, message: 'Product not found' };
  },
};

export const mockOrderAPI = {
  getAll: async () => {
    return mockOrders;
  },

  getById: async (id: string) => {
    const order = mockOrders.find(o => o.id === id);
    if (order) {
      return order;
    }
    return { success: false, message: 'Order not found' };
  },

  updateStatus: async (id: string, status: string, message?: string) => {
    const orderIndex = mockOrders.findIndex(o => o.id === id);
    if (orderIndex !== -1) {
      const updatedOrder = {
        ...mockOrders[orderIndex],
        status,
        message,
      };
      mockOrders[orderIndex] = updatedOrder;
      return updatedOrder;
    }
    return { success: false, message: 'Order not found' };
  },

  cancel: async (id: string) => {
    const orderIndex = mockOrders.findIndex(o => o.id === id);
    if (orderIndex !== -1) {
      const updatedOrder = {
        ...mockOrders[orderIndex],
        status: 'cancelled',
      };
      mockOrders[orderIndex] = updatedOrder;
      return updatedOrder;
    }
    return { success: false, message: 'Order not found' };
  },
};

export const mockServiceAPI = {
  getAll: async () => {
    return mockServices;
  },

  getAvailable: async () => {
    return mockServices.filter(s => s.status === 'pending');
  },

  getById: async (id: string) => {
    const service = mockServices.find(s => s.id === id);
    if (service) {
      return service;
    }
    return { success: false, message: 'Service not found' };
  },

  assign: async (id: string, technicianId?: string) => {
    const serviceIndex = mockServices.findIndex(s => s.id === id);
    if (serviceIndex !== -1) {
      const updatedService = {
        ...mockServices[serviceIndex],
        status: 'assigned',
        technicianId,
      };
      mockServices[serviceIndex] = updatedService;
      return updatedService;
    }
    return { success: false, message: 'Service not found' };
  },

  updateStatus: async (id: string, status: string, message?: string) => {
    const serviceIndex = mockServices.findIndex(s => s.id === id);
    if (serviceIndex !== -1) {
      const updatedService = {
        ...mockServices[serviceIndex],
        status,
        message,
      };
      mockServices[serviceIndex] = updatedService;
      return updatedService;
    }
    return { success: false, message: 'Service not found' };
  },

  complete: async (id: string, resolution?: string, cost?: number) => {
    const serviceIndex = mockServices.findIndex(s => s.id === id);
    if (serviceIndex !== -1) {
      const updatedService = {
        ...mockServices[serviceIndex],
        status: 'completed',
        resolution,
        cost,
      };
      mockServices[serviceIndex] = updatedService;
      return updatedService;
    }
    return { success: false, message: 'Service not found' };
  },
};

export const mockDeliveryAPI = {
  getAll: async () => {
    return mockDelivery;
  },

  getAvailable: async () => {
    return mockDelivery.filter(d => d.status === 'pending');
  },

  assign: async (orderId: string, agentId?: string) => {
    const deliveryIndex = mockDelivery.findIndex(d => d.orderId === orderId);
    if (deliveryIndex !== -1) {
      const updatedDelivery = {
        ...mockDelivery[deliveryIndex],
        status: 'assigned',
        agentId,
      };
      mockDelivery[deliveryIndex] = updatedDelivery;
      return updatedDelivery;
    }
    return { success: false, message: 'Delivery not found' };
  },

  updateStatus: async (id: string, status: string, message?: string, location?: string) => {
    const deliveryIndex = mockDelivery.findIndex(d => d.id === id);
    if (deliveryIndex !== -1) {
      const updatedDelivery = {
        ...mockDelivery[deliveryIndex],
        status,
        message,
        location,
      };
      mockDelivery[deliveryIndex] = updatedDelivery;
      return updatedDelivery;
    }
    return { success: false, message: 'Delivery not found' };
  },

  getById: async (id: string) => {
    const delivery = mockDelivery.find(d => d.id === id);
    if (delivery) {
      return delivery;
    }
    return { success: false, message: 'Delivery not found' };
  },
};

export const mockPaymentAPI = {
  getAll: async () => {
    return mockPayments;
  },

  getById: async (id: string) => {
    const payment = mockPayments.find(p => p.id === id);
    if (payment) {
      return payment;
    }
    return { success: false, message: 'Payment not found' };
  },

  refund: async (paymentId: string, reason?: string) => {
    const paymentIndex = mockPayments.findIndex(p => p.id === paymentId);
    if (paymentIndex !== -1) {
      const updatedPayment = {
        ...mockPayments[paymentIndex],
        status: 'refunded',
        reason,
      };
      mockPayments[paymentIndex] = updatedPayment;
      return updatedPayment;
    }
    return { success: false, message: 'Payment not found' };
  },

  getGateways: async () => {
    return ['stripe', 'upi'];
  },
};

export const mockTechnicianAPI = {
  getAll: async () => {
    return mockTechnicians;
  },

  getAvailable: async () => {
    return mockTechnicians.filter(t => t.status === 'available');
  },

  getById: async (id: string) => {
    const technician = mockTechnicians.find(t => t.id === id);
    if (technician) {
      return technician;
    }
    return { success: false, message: 'Technician not found' };
  },

  updateStatus: async (id: string, status: string) => {
    const technicianIndex = mockTechnicians.findIndex(t => t.id === id);
    if (technicianIndex !== -1) {
      const updatedTechnician = {
        ...mockTechnicians[technicianIndex],
        status,
      };
      mockTechnicians[technicianIndex] = updatedTechnician;
      return updatedTechnician;
    }
    return { success: false, message: 'Technician not found' };
  },

  getStats: async (id: string) => {
    const technician = mockTechnicians.find(t => t.id === id);
    if (technician) {
      return {
        totalServices: technician.servicesCompleted,
        rating: technician.rating,
      };
    }
    return { success: false, message: 'Technician not found' };
  },

  updateRating: async (id: string, rating: number, serviceId: string) => {
    const technicianIndex = mockTechnicians.findIndex(t => t.id === id);
    if (technicianIndex !== -1) {
      const updatedTechnician = {
        ...mockTechnicians[technicianIndex],
        rating,
      };
      mockTechnicians[technicianIndex] = updatedTechnician;
      return updatedTechnician;
    }
    return { success: false, message: 'Technician not found' };
  },
};

export const mockAdminAPI = {
  getDashboard: async () => {
    return mockAdmin.dashboard;
  },

  getUsers: async (filters?: { role?: string; status?: string; search?: string }) => {
    let filteredUsers = mockAdmin.users;
    if (filters) {
      if (filters.role) {
        filteredUsers = filteredUsers.filter(u => u.role.toLowerCase() === filters.role.toLowerCase());
      }
      if (filters.status) {
        filteredUsers = filteredUsers.filter(u => u.status?.toLowerCase() === filters.status.toLowerCase());
      }
      if (filters.search) {
        filteredUsers = filteredUsers.filter(u => u.name.toLowerCase().includes(filters.search.toLowerCase()));
      }
    }
    return filteredUsers;
  },

  getOrders: async (filters?: { status?: string; startDate?: string; endDate?: string }) => {
    let filteredOrders = mockAdmin.orders;
    if (filters) {
      if (filters.status) {
        filteredOrders = filteredOrders.filter(o => o.status.toLowerCase() === filters.status.toLowerCase());
      }
      if (filters.startDate) {
        filteredOrders = filteredOrders.filter(o => new Date(o.createdAt) >= new Date(filters.startDate));
      }
      if (filters.endDate) {
        filteredOrders = filteredOrders.filter(o => new Date(o.createdAt) <= new Date(filters.endDate));
      }
    }
    return filteredOrders;
  },

  getServices: async (filters?: { status?: string; priority?: string }) => {
    let filteredServices = mockAdmin.services;
    if (filters) {
      if (filters.status) {
        filteredServices = filteredServices.filter(s => s.status.toLowerCase() === filters.status.toLowerCase());
      }
      if (filters.priority) {
        filteredServices = filteredServices.filter(s => s.priority?.toLowerCase() === filters.priority.toLowerCase());
      }
    }
    return filteredServices;
  },

  getPayments: async (filters?: {
    status?: string;
    gateway?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    let filteredPayments = mockAdmin.payments;
    if (filters) {
      if (filters.status) {
        filteredPayments = filteredPayments.filter(p => p.status.toLowerCase() === filters.status.toLowerCase());
      }
      if (filters.gateway) {
        filteredPayments = filteredPayments.filter(p => p.gateway?.toLowerCase() === filters.gateway.toLowerCase());
      }
      if (filters.startDate) {
        filteredPayments = filteredPayments.filter(p => new Date(p.createdAt) >= new Date(filters.startDate));
      }
      if (filters.endDate) {
        filteredPayments = filteredPayments.filter(p => new Date(p.createdAt) <= new Date(filters.endDate));
      }
    }
    return filteredPayments;
  },

  updateUser: async (id: string, updates: any) => {
    const userIndex = mockAdmin.users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      const updatedUser = {
        ...mockAdmin.users[userIndex],
        ...updates,
      };
      mockAdmin.users[userIndex] = updatedUser;
      return updatedUser;
    }
    return { success: false, message: 'User not found' };
  },

  deleteUser: async (id: string) => {
    const userIndex = mockAdmin.users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      mockAdmin.users.splice(userIndex, 1);
      return { success: true };
    }
    return { success: false, message: 'User not found' };
  },

  getRevenueAnalytics: async (period?: string) => {
    if (period) {
      return mockAdmin.analytics.revenue.filter(r => r.period.includes(period));
    }
    return mockAdmin.analytics.revenue;
  },

  getPerformanceAnalytics: async () => {
    return mockAdmin.analytics.performance;
  },
};

export const mockHealthCheck = async () => {
  return mockHealthCheckData;
};

// Export API functions with and without mock prefix for compatibility
export const authAPI = mockAuthAPI;
export const productAPI = mockProductAPI;
export const orderAPI = mockOrderAPI;
export const serviceAPI = mockServiceAPI;
export const deliveryAPI = mockDeliveryAPI;
export const paymentAPI = mockPaymentAPI;
export const technicianAPI = mockTechnicianAPI;
export const adminAPI = mockAdminAPI;
export const healthCheck = mockHealthCheck;