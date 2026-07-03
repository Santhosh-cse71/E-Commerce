import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me')
};

// Mock products data
const mockProducts = [
  {
    _id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality noise-canceling wireless headphones with 30-hour battery life',
    price: 199.99,
    stock: 45,
    category: 'Electronics',
    rating: 4.8,
    reviews: 324,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    sku: 'WH-1000XM5'
  },
  {
    _id: '2',
    name: 'Ultra HD 4K Webcam',
    description: '4K resolution webcam perfect for streaming and video calls',
    price: 129.99,
    stock: 32,
    category: 'Electronics',
    rating: 4.6,
    reviews: 218,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop',
    sku: 'CAM-4K-PRO'
  },
  {
    _id: '3',
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB mechanical keyboard with cherry switches',
    price: 149.99,
    stock: 28,
    category: 'Gaming',
    rating: 4.7,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1587829191301-6732cf3ef472?w=500&h=500&fit=crop',
    sku: 'KBD-MECH-RGB'
  },
  {
    _id: '4',
    name: 'Portable Phone Stand',
    description: 'Adjustable phone stand for all devices, aluminum alloy construction',
    price: 24.99,
    stock: 150,
    category: 'Accessories',
    rating: 4.5,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    sku: 'STAND-PORTABLE'
  },
  {
    _id: '5',
    name: 'USB-C Fast Charging Cable',
    description: '6ft USB-C cable with fast charging support up to 100W',
    price: 19.99,
    stock: 200,
    category: 'Cables',
    rating: 4.9,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1591920591022-11cb08106402?w=500&h=500&fit=crop',
    sku: 'CABLE-USBC'
  },
  {
    _id: '6',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 34.99,
    stock: 87,
    category: 'Accessories',
    rating: 4.4,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
    sku: 'MOUSE-WIRELESS'
  },
  {
    _id: '7',
    name: 'Desktop Monitor Stand',
    description: 'Adjustable monitor stand with storage drawer',
    price: 44.99,
    stock: 56,
    category: 'Furniture',
    rating: 4.6,
    reviews: 345,
    image: 'https://images.unsplash.com/photo-1587829191301-6732cf3ef472?w=500&h=500&fit=crop',
    sku: 'STAND-MONITOR'
  },
  {
    _id: '8',
    name: 'Laptop Cooling Pad',
    description: 'USB-powered cooling pad for laptops up to 17 inches',
    price: 39.99,
    stock: 72,
    category: 'Accessories',
    rating: 4.7,
    reviews: 421,
    image: 'https://images.unsplash.com/photo-1596994838336-6c0d0b9b67f8?w=500&h=500&fit=crop',
    sku: 'COOL-PAD-17'
  }
];

export const productService = {
  getAll: async (params) => {
    try {
      const response = await apiClient.get('/products', { params });
      return response.products || response;
    } catch (error) {
      // Fallback to mock data if API fails
      let filtered = [...mockProducts];
      if (params?.search) {
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(params.search.toLowerCase())
        );
      }
      return filtered;
    }
  },
  getById: async (id) => {
    try {
      return await apiClient.get(`/products/${id}`);
    } catch (error) {
      return mockProducts.find(p => p._id === id);
    }
  },
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  delete: (id) => apiClient.delete(`/products/${id}`)
};

export const orderService = {
  create: (data) => apiClient.post('/orders', data),
  getMyOrders: () => apiClient.get('/orders/my-orders')
};

export const adminService = {
  getStats: () => apiClient.get('/admin/stats')
};

export default apiClient;
