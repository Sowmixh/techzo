// Mock data for offline mode
export const MOCK_USERS = [
  {
    id: '1',
    email: 'customer@techzo.com',
    password: 'password123',
    name: 'John Customer',
    role: 'customer',
    phone: '+1234567890',
    address: '123 Main St, City, State 12345'
  },
  {
    id: '2',
    email: 'technician@techzo.com',
    password: 'password123',
    name: 'Mike Technician',
    role: 'technician',
    phone: '+1234567891',
    specialization: 'Refrigerator, Washing Machine'
  },
  {
    id: '3',
    email: 'delivery@techzo.com',
    password: 'password123',
    name: 'Sarah Delivery',
    role: 'delivery',
    phone: '+1234567892',
    vehicle: 'Van #123'
  },
  {
    id: '4',
    email: 'admin@techzo.com',
    password: 'password123',
    name: 'Admin User',
    role: 'admin',
    phone: '+1234567893'
  }
];

export const MOCK_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Smart Refrigerator Pro',
    category: 'Refrigerator',
    price: 89999,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400',
    description: 'Advanced cooling technology with WiFi connectivity',
    features: ['WiFi Enabled', '500L Capacity', 'Energy Star'],
    rating: 4.5,
    inStock: true
  },
  {
    id: 'prod-2',
    name: 'UltraWash 5000',
    category: 'Washing Machine',
    price: 45999,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400',
    description: 'Front load washing machine with AI wash technology',
    features: ['AI Wash', '8kg Load', '1200 RPM'],
    rating: 4.3,
    inStock: true
  },
  {
    id: 'prod-3',
    name: 'CoolBreeze AC',
    category: 'Air Conditioner',
    price: 32999,
    image: 'https://images.unsplash.com/photo-1585698463936-30cdf0d5c6e6?w=400',
    description: '1.5 Ton inverter AC with smart temperature control',
    features: ['Inverter', '1.5 Ton', '5 Star Rating'],
    rating: 4.6,
    inStock: true
  },
  {
    id: 'prod-4',
    name: 'SmartCook Microwave',
    category: 'Microwave',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400',
    description: 'Convection microwave with auto-cook menus',
    features: ['Convection', '30L', 'Auto Cook'],
    rating: 4.2,
    inStock: true
  }
];

export const MOCK_ORDERS = [
  {
    id: 'order-1',
    userId: '1',
    products: [
      { productId: 'prod-1', quantity: 1, price: 89999 }
    ],
    totalAmount: 89999,
    status: 'processing',
    paymentStatus: 'completed',
    deliveryAddress: '123 Main St, City, State 12345',
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const MOCK_SERVICES = [
  {
    id: 'service-1',
    userId: '1',
    productId: 'prod-1',
    serviceType: 'repair',
    description: 'Refrigerator not cooling properly',
    status: 'pending',
    priority: 'high',
    createdAt: new Date().toISOString(),
    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Mock API response generator
export function mockApiResponse<T>(data: T, delay: number = 300): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
}

// Mock JWT token generator
export function generateMockToken(user: any): string {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role
  };
  return 'mock-jwt-' + btoa(JSON.stringify(payload));
}

// Decode mock token
export function decodeMockToken(token: string): any {
  if (!token.startsWith('mock-jwt-')) return null;
  try {
    const payload = token.replace('mock-jwt-', '');
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

// Mock storage manager
class MockStorage {
  private data: Map<string, any> = new Map();

  set(key: string, value: any) {
    this.data.set(key, value);
  }

  get(key: string) {
    return this.data.get(key);
  }

  delete(key: string) {
    this.data.delete(key);
  }

  getAll(prefix: string) {
    const results: any[] = [];
    this.data.forEach((value, key) => {
      if (key.startsWith(prefix)) {
        results.push(value);
      }
    });
    return results;
  }
}

export const mockStorage = new MockStorage();

// Initialize mock data
export function initializeMockData() {
  MOCK_USERS.forEach(user => {
    mockStorage.set(`user-${user.id}`, user);
  });
  
  MOCK_PRODUCTS.forEach(product => {
    mockStorage.set(`product-${product.id}`, product);
  });
  
  MOCK_ORDERS.forEach(order => {
    mockStorage.set(`order-${order.id}`, order);
  });
  
  MOCK_SERVICES.forEach(service => {
    mockStorage.set(`service-${service.id}`, service);
  });
}

// Initialize on load
initializeMockData();
