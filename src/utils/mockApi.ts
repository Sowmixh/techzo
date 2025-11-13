import {
  MOCK_USERS,
  MOCK_PRODUCTS,
  MOCK_ORDERS,
  MOCK_SERVICES,
  mockApiResponse,
  generateMockToken,
  decodeMockToken,
  mockStorage
} from './mockData';

// Mock Authentication APIs
export const mockAuthAPI = {
  login: async (email: string, password: string) => {
    // For demo purposes, accept any password for known demo accounts
    const user = MOCK_USERS.find(u => u.email === email);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const token = generateMockToken(user);
    const { password: _, ...userWithoutPassword } = user;
    
    return mockApiResponse({
      success: true,
      token,
      user: userWithoutPassword
    });
  },

  register: async (userData: any) => {
    const existingUser = MOCK_USERS.find(u => u.email === userData.email);
    
    if (existingUser) {
      throw new Error('User already exists');
    }

    const newUser = {
      id: `user-${Date.now()}`,
      ...userData,
      role: 'customer'
    };

    MOCK_USERS.push(newUser);
    mockStorage.set(`user-${newUser.id}`, newUser);

    const token = generateMockToken(newUser);
    const { password: _, ...userWithoutPassword } = newUser;

    return mockApiResponse({
      success: true,
      token,
      user: userWithoutPassword
    });
  },

  verifyToken: async (token: string) => {
    const decoded = decodeMockToken(token);
    
    if (!decoded) {
      throw new Error('Invalid token');
    }

    const user = MOCK_USERS.find(u => u.id === decoded.userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    const { password: _, ...userWithoutPassword } = user;

    return mockApiResponse({
      success: true,
      data: {
        user: userWithoutPassword
      }
    });
  }
};

// Mock Product APIs
export const mockProductAPI = {
  getAllProducts: async () => {
    return mockApiResponse({
      success: true,
      products: MOCK_PRODUCTS
    });
  },

  getAll: async () => {
    return mockApiResponse({
      success: true,
      data: { products: MOCK_PRODUCTS }
    });
  },

  getProductById: async (id: string) => {
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    
    if (!product) {
      throw new Error('Product not found');
    }

    return mockApiResponse({
      success: true,
      product
    });
  },

  getCategories: async () => {
    const categories = [...new Set(MOCK_PRODUCTS.map(p => p.category))];
    return mockApiResponse({
      success: true,
      categories
    });
  }
};

// Mock Order APIs
export const mockOrderAPI = {
  createOrder: async (orderData: any) => {
    const newOrder = {
      id: `order-${Date.now()}`,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
    };

    MOCK_ORDERS.push(newOrder);
    mockStorage.set(`order-${newOrder.id}`, newOrder);

    return mockApiResponse({
      success: true,
      order: newOrder
    });
  },

  getOrders: async (userId?: string) => {
    const userOrders = userId 
      ? MOCK_ORDERS.filter(o => o.userId === userId)
      : MOCK_ORDERS;
    return mockApiResponse({
      success: true,
      orders: userOrders
    });
  },

  getAll: async () => {
    return mockApiResponse({
      success: true,
      data: { orders: MOCK_ORDERS }
    });
  },

  getOrderById: async (orderId: string) => {
    const order = MOCK_ORDERS.find(o => o.id === orderId);
    
    if (!order) {
      throw new Error('Order not found');
    }

    return mockApiResponse({
      success: true,
      order
    });
  },

  updateOrderStatus: async (orderId: string, status: string) => {
    const order = MOCK_ORDERS.find(o => o.id === orderId);
    
    if (!order) {
      throw new Error('Order not found');
    }

    order.status = status;
    mockStorage.set(`order-${order.id}`, order);

    return mockApiResponse({
      success: true,
      order
    });
  },

  cancelOrder: async (orderId: string) => {
    const order = MOCK_ORDERS.find(o => o.id === orderId);
    
    if (!order) {
      throw new Error('Order not found');
    }

    order.status = 'cancelled';
    mockStorage.set(`order-${order.id}`, order);

    return mockApiResponse({
      success: true,
      order
    });
  }
};

// Mock Service APIs
export const mockServiceAPI = {
  createService: async (serviceData: any) => {
    const newService = {
      id: `service-${Date.now()}`,
      ...serviceData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      scheduledDate: serviceData.scheduledDate || new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
    };

    MOCK_SERVICES.push(newService);
    mockStorage.set(`service-${newService.id}`, newService);

    return mockApiResponse({
      success: true,
      service: newService
    });
  },

  getServices: async (userId?: string) => {
    const userServices = userId
      ? MOCK_SERVICES.filter(s => s.userId === userId)
      : MOCK_SERVICES;
    return mockApiResponse({
      success: true,
      services: userServices
    });
  },

  getAll: async () => {
    return mockApiResponse({
      success: true,
      data: { services: MOCK_SERVICES }
    });
  },

  updateServiceStatus: async (serviceId: string, status: string) => {
    const service = MOCK_SERVICES.find(s => s.id === serviceId);
    
    if (!service) {
      throw new Error('Service not found');
    }

    service.status = status;
    mockStorage.set(`service-${service.id}`, service);

    return mockApiResponse({
      success: true,
      service
    });
  }
};

// Mock Payment APIs
export const mockPaymentAPI = {
  initiatePayment: async (paymentData: any) => {
    return mockApiResponse({
      success: true,
      paymentId: `pay-${Date.now()}`,
      orderId: paymentData.orderId,
      amount: paymentData.amount,
      status: 'initiated'
    });
  },

  processPayment: async (paymentId: string, paymentMethod: string) => {
    return mockApiResponse({
      success: true,
      paymentId,
      status: 'completed',
      transactionId: `txn-${Date.now()}`,
      method: paymentMethod
    });
  },

  getAll: async () => {
    return mockApiResponse({
      success: true,
      data: { payments: [] }
    });
  }
};

// Mock Admin APIs
export const mockAdminAPI = {
  getDashboard: async () => {
    return mockApiResponse({
      success: true,
      stats: {
        totalOrders: MOCK_ORDERS.length,
        totalUsers: MOCK_USERS.length,
        totalRevenue: MOCK_ORDERS.reduce((sum, order) => sum + order.totalAmount, 0),
        pendingServices: MOCK_SERVICES.filter(s => s.status === 'pending').length
      }
    });
  },

  getAllUsers: async () => {
    const usersWithoutPasswords = MOCK_USERS.map(({ password, ...user }) => user);
    return mockApiResponse({
      success: true,
      users: usersWithoutPasswords
    });
  },

  getUsers: async () => {
    const usersWithoutPasswords = MOCK_USERS.map(({ password, ...user }) => user);
    return mockApiResponse({
      success: true,
      data: { users: usersWithoutPasswords }
    });
  },

  getAllOrders: async () => {
    return mockApiResponse({
      success: true,
      orders: MOCK_ORDERS
    });
  },

  getOrders: async () => {
    return mockApiResponse({
      success: true,
      data: { orders: MOCK_ORDERS }
    });
  },

  getServices: async () => {
    return mockApiResponse({
      success: true,
      data: { services: MOCK_SERVICES }
    });
  },

  getPayments: async () => {
    return mockApiResponse({
      success: true,
      data: { payments: [] }
    });
  }
};

// Health check
export const mockHealthCheck = async () => {
  return mockApiResponse({
    status: 'OK',
    message: 'Running in OFFLINE MODE with mock data',
    timestamp: new Date().toISOString(),
    mode: 'mock'
  }, 100); // Faster response for better UX
};