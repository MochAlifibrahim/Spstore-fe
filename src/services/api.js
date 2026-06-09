import axios from 'axios';

const API_URL = 'http://localhost:3000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor untuk token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ============ AUTH ============
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getProfile = () => api.get('/auth/profile');
export const updateProfile = (data) => api.put('/auth/profile', data);

// ============ PRODUCTS ============
export const getProducts = () => api.get('/product');
export const getProductById = (id) => api.get(`/product/${id}`);

// ============ KATEGORI ============
export const getCategories = () => api.get('/kategori');

// ============ CART & CHECKOUT ============
export const checkout = (data) => api.post('/api/transactions/checkout', data);
export const getOrders = () => api.get('/api/transactions/orders');

// ============ ADMIN ============
export const getAdminOrders = () => api.get('/api/transactions/admin/orders');
export const getAdminUsers = () => api.get('/admin/users');

export default api;