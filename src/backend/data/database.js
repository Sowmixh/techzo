const { v4: uuidv4 } = require('uuid');

// In-memory database (simulated)
const database = {
  users: [
    {
      id: uuidv4(),
      email: 'customer@techzo.com',
      password: '$2a$10$8ZqXQVxJX3qZ9Q0qYKZX1.0q9QZ0qYKZX1.0q9QZ0qYKZX1.0q9QZ', // password: customer123
      name: 'John Customer',
      role: 'customer',
      phone: '+1234567890',
      address: '123 Main St, City, State 12345',
      createdAt: new Date('2024-01-15').toISOString()
    },
    {
      id: uuidv4(),
      email: 'technician@techzo.com',
      password: '$2a$10$8ZqXQVxJX3qZ9Q0qYKZX1.0q9QZ0qYKZX1.0q9QZ0qYKZX1.0q9QZ', // password: tech123
      name: 'Mike Technician',
      role: 'technician',
      phone: '+1234567891',
      specialization: 'Refrigeration & AC',
      rating: 4.8,
      completedJobs: 156,
      status: 'available',
      createdAt: new Date('2024-01-10').toISOString()
    },
    {
      id: uuidv4(),
      email: 'delivery@techzo.com',
      password: '$2a$10$8ZqXQVxJX3qZ9Q0qYKZX1.0q9QZ0qYKZX1.0q9QZ0qYKZX1.0q9QZ', // password: delivery123
      name: 'Sarah Delivery',
      role: 'delivery',
      phone: '+1234567892',
      vehicleNumber: 'TZ-1234',
      rating: 4.9,
      completedDeliveries: 203,
      status: 'available',
      createdAt: new Date('2024-01-12').toISOString()
    },
    {
      id: uuidv4(),
      email: 'admin@techzo.com',
      password: '$2a$10$8ZqXQVxJX3qZ9Q0qYKZX1.0q9QZ0qYKZX1.0q9QZ0qYKZX1.0q9QZ', // password: admin123
      name: 'Admin User',
      role: 'admin',
      phone: '+1234567893',
      createdAt: new Date('2024-01-01').toISOString()
    }
  ],

  products: [
    {
      id: uuidv4(),
      name: 'Samsung Smart Refrigerator',
      category: 'Refrigerator',
      brand: 'Samsung',
      price: 89999,
      image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5',
      description: 'Family Hub™ with 21.5" touchscreen, Twin Cooling Plus™ technology',
      specifications: {
        capacity: '665L',
        energyRating: '5 Star',
        warranty: '10 years on compressor'
      },
      stock: 15,
      rating: 4.6,
      reviews: 234
    },
    {
      id: uuidv4(),
      name: 'LG Front Load Washing Machine',
      category: 'Washing Machine',
      brand: 'LG',
      price: 42999,
      image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1',
      description: 'AI Direct Drive™ with Steam technology, 7kg capacity',
      specifications: {
        capacity: '7kg',
        energyRating: '5 Star',
        warranty: '2 years comprehensive'
      },
      stock: 22,
      rating: 4.5,
      reviews: 189
    },
    {
      id: uuidv4(),
      name: 'Daikin Split AC 1.5 Ton',
      category: 'Air Conditioner',
      brand: 'Daikin',
      price: 45999,
      image: 'https://images.unsplash.com/photo-1631545806609-7e7b1b630ecb',
      description: 'Inverter technology with PM 2.5 filter, copper condenser',
      specifications: {
        capacity: '1.5 Ton',
        energyRating: '3 Star',
        warranty: '5 years on compressor'
      },
      stock: 18,
      rating: 4.7,
      reviews: 312
    },
    {
      id: uuidv4(),
      name: 'Bosch Dishwasher',
      category: 'Dishwasher',
      brand: 'Bosch',
      price: 38999,
      image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d',
      description: 'Free-standing dishwasher with 12 place settings',
      specifications: {
        capacity: '12 Place Settings',
        energyRating: '4 Star',
        warranty: '2 years'
      },
      stock: 10,
      rating: 4.4,
      reviews: 98
    },
    {
      id: uuidv4(),
      name: 'Panasonic Microwave Oven',
      category: 'Microwave',
      brand: 'Panasonic',
      price: 12999,
      image: 'https://images.unsplash.com/photo-1585518419759-7f8880ff1bff',
      description: '27L convection microwave with auto-cook menus',
      specifications: {
        capacity: '27L',
        power: '900W',
        warranty: '1 year'
      },
      stock: 30,
      rating: 4.3,
      reviews: 156
    },
    {
      id: uuidv4(),
      name: 'Whirlpool Water Purifier',
      category: 'Water Purifier',
      brand: 'Whirlpool',
      price: 15999,
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2',
      description: 'RO + UV + UF purification with 7L storage',
      specifications: {
        capacity: '7L',
        purification: 'RO + UV + UF',
        warranty: '1 year comprehensive'
      },
      stock: 25,
      rating: 4.5,
      reviews: 201
    }
  ],

  orders: [],
  services: [],
  deliveries: [],
  payments: [],
  notifications: []
};

// Helper functions
const db = {
  // Users
  getAllUsers: () => database.users,
  getUserById: (id) => database.users.find(u => u.id === id),
  getUserByEmail: (email) => database.users.find(u => u.email === email),
  createUser: (user) => {
    const newUser = { id: uuidv4(), ...user, createdAt: new Date().toISOString() };
    database.users.push(newUser);
    return newUser;
  },
  updateUser: (id, updates) => {
    const index = database.users.findIndex(u => u.id === id);
    if (index !== -1) {
      database.users[index] = { ...database.users[index], ...updates };
      return database.users[index];
    }
    return null;
  },
  deleteUser: (id) => {
    const index = database.users.findIndex(u => u.id === id);
    if (index !== -1) {
      return database.users.splice(index, 1)[0];
    }
    return null;
  },

  // Products
  getAllProducts: () => database.products,
  getProductById: (id) => database.products.find(p => p.id === id),
  getProductsByCategory: (category) => database.products.filter(p => p.category === category),
  createProduct: (product) => {
    const newProduct = { id: uuidv4(), ...product };
    database.products.push(newProduct);
    return newProduct;
  },
  updateProduct: (id, updates) => {
    const index = database.products.findIndex(p => p.id === id);
    if (index !== -1) {
      database.products[index] = { ...database.products[index], ...updates };
      return database.products[index];
    }
    return null;
  },

  // Orders
  getAllOrders: () => database.orders,
  getOrderById: (id) => database.orders.find(o => o.id === id),
  getOrdersByUserId: (userId) => database.orders.filter(o => o.userId === userId),
  createOrder: (order) => {
    const newOrder = { 
      id: uuidv4(), 
      ...order, 
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    database.orders.push(newOrder);
    return newOrder;
  },
  updateOrder: (id, updates) => {
    const index = database.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      database.orders[index] = { 
        ...database.orders[index], 
        ...updates,
        updatedAt: new Date().toISOString()
      };
      return database.orders[index];
    }
    return null;
  },

  // Services
  getAllServices: () => database.services,
  getServiceById: (id) => database.services.find(s => s.id === id),
  getServicesByUserId: (userId) => database.services.filter(s => s.userId === userId),
  getServicesByTechnicianId: (technicianId) => database.services.filter(s => s.technicianId === technicianId),
  createService: (service) => {
    const newService = { 
      id: uuidv4(), 
      ...service, 
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    database.services.push(newService);
    return newService;
  },
  updateService: (id, updates) => {
    const index = database.services.findIndex(s => s.id === id);
    if (index !== -1) {
      database.services[index] = { 
        ...database.services[index], 
        ...updates,
        updatedAt: new Date().toISOString()
      };
      return database.services[index];
    }
    return null;
  },

  // Deliveries
  getAllDeliveries: () => database.deliveries,
  getDeliveryById: (id) => database.deliveries.find(d => d.id === id),
  getDeliveriesByAgentId: (agentId) => database.deliveries.filter(d => d.agentId === agentId),
  createDelivery: (delivery) => {
    const newDelivery = { 
      id: uuidv4(), 
      ...delivery, 
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    database.deliveries.push(newDelivery);
    return newDelivery;
  },
  updateDelivery: (id, updates) => {
    const index = database.deliveries.findIndex(d => d.id === id);
    if (index !== -1) {
      database.deliveries[index] = { 
        ...database.deliveries[index], 
        ...updates,
        updatedAt: new Date().toISOString()
      };
      return database.deliveries[index];
    }
    return null;
  },

  // Payments
  getAllPayments: () => database.payments,
  getPaymentById: (id) => database.payments.find(p => p.id === id),
  getPaymentsByUserId: (userId) => database.payments.filter(p => p.userId === userId),
  createPayment: (payment) => {
    const newPayment = { 
      id: uuidv4(), 
      ...payment, 
      createdAt: new Date().toISOString()
    };
    database.payments.push(newPayment);
    return newPayment;
  },
  updatePayment: (id, updates) => {
    const index = database.payments.findIndex(p => p.id === id);
    if (index !== -1) {
      database.payments[index] = { 
        ...database.payments[index], 
        ...updates,
        updatedAt: new Date().toISOString()
      };
      return database.payments[index];
    }
    return null;
  },

  // Notifications
  getAllNotifications: () => database.notifications,
  getNotificationsByUserId: (userId) => database.notifications.filter(n => n.userId === userId),
  createNotification: (notification) => {
    const newNotification = { 
      id: uuidv4(), 
      ...notification, 
      createdAt: new Date().toISOString(),
      read: false
    };
    database.notifications.push(newNotification);
    return newNotification;
  },
  markNotificationAsRead: (id) => {
    const index = database.notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      database.notifications[index].read = true;
      return database.notifications[index];
    }
    return null;
  }
};

module.exports = db;