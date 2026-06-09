import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            console.log("Fetching orders...");
            const response = await api.get('/api/transactions/orders');
            console.log("Orders API Response:", response.data);
            
            if (response.data.success) {
                setOrders(response.data.data || []);
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            setError('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">Loading orders...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="text-red-600 mb-4">{error}</div>
                    <Link to="/products">
                        <button className="bg-black text-white px-8 py-3 rounded-full font-semibold">
                            Continue Shopping →
                        </button>
                    </Link>
                </div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="text-6xl mb-4">📦</div>
                    <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
                    <p className="text-gray-600 mb-6">You haven't placed any orders yet</p>
                    <Link to="/products">
                        <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800">
                            Start Shopping →
                        </button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-4">
                <h1 className="text-3xl font-bold mb-8">My Orders</h1>
                
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id_pesanan} className="bg-white rounded-xl shadow-md overflow-hidden">
                            <div className="border-b p-4 bg-gray-50 flex justify-between items-center flex-wrap gap-2">
                                <div>
                                    <p className="text-sm text-gray-500">Order #{order.id_pesanan}</p>
                                    <p className="text-sm text-gray-500">
                                        {order.tanggal ? new Date(order.tanggal).toLocaleDateString('id-ID') : '-'}
                                    </p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                                    order.status === 'diproses' ? 'bg-blue-100 text-blue-700' :
                                    order.status === 'dikirim' ? 'bg-purple-100 text-purple-700' :
                                    'bg-green-100 text-green-700'
                                }`}>
                                    {order.status || 'Pending'}
                                </span>
                            </div>
                            
                            <div className="p-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-sm text-gray-500">Total Items: {order.total_items || 0}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500">Total Amount</p>
                                        <p className="text-xl font-bold text-gray-800">
                                            Rp {order.total_harga?.toLocaleString() || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Orders;