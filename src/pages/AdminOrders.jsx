import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [updating, setUpdating] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, [filter]);

    const fetchOrders = async () => {
        try {
            const response = await api.get(`/api/transactions/admin/orders?status=${filter}`);
            setOrders(response.data.data || []);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, newStatus) => {
        setUpdating(id);
        try {
            await api.put(`/api/transactions/admin/orders/${id}/status`, { status: newStatus });
            fetchOrders(); // Refresh daftar
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Gagal mengupdate status');
        } finally {
            setUpdating(null);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-700',
            diproses: 'bg-blue-100 text-blue-700',
            dikirim: 'bg-purple-100 text-purple-700',
            selesai: 'bg-green-100 text-green-700',
            dibatalkan: 'bg-red-100 text-red-700'
        };
        return colors[status] || 'bg-gray-100 text-gray-700';
    };

    const getNextStatus = (currentStatus) => {
        const flow = {
            pending: 'diproses',
            diproses: 'dikirim',
            dikirim: 'selesai'
        };
        return flow[currentStatus] || null;
    };

    if (loading) return <div className="text-center py-20">Loading orders...</div>;

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Manage Orders</h1>
                    <p className="text-gray-500 text-sm mt-1">Kelola dan update status pesanan customer</p>
                </div>
                
                {/* Filter Status */}
                <select 
                    value={filter} 
                    onChange={(e) => setFilter(e.target.value)}
                    className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="all">Semua Status</option>
                    <option value="pending">Menunggu</option>
                    <option value="diproses">Diproses</option>
                    <option value="dikirim">Dikirim</option>
                    <option value="selesai">Selesai</option>
                    <option value="dibatalkan">Dibatalkan</option>
                </select>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">ID</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Customer</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Tanggal</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Total</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Status</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-500">
                                        Belum ada pesanan
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => {
                                    const nextStatus = getNextStatus(order.status);
                                    return (
                                        <tr key={order.id_pesanan} className="border-t hover:bg-gray-50 transition">
                                            <td className="p-4 text-sm text-gray-700">#{order.id_pesanan}</td>
                                            <td className="p-4">
                                                <div>
                                                    <p className="font-medium text-gray-800">{order.customer_name}</p>
                                                    <p className="text-xs text-gray-500">{order.email}</p>
                                                </div>
                                            </td>
                                            <td className="p-4 text-sm text-gray-700">{order.tanggal}</td>
                                            <td className="p-4 text-sm font-semibold text-gray-800">
                                                Rp {order.total_harga?.toLocaleString()}
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                                    {order.status === 'pending' ? 'Menunggu' :
                                                     order.status === 'diproses' ? 'Diproses' :
                                                     order.status === 'dikirim' ? 'Dikirim' :
                                                     order.status === 'selesai' ? 'Selesai' :
                                                     order.status === 'dibatalkan' ? 'Dibatalkan' : order.status}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                {nextStatus && (
                                                    <button
                                                        onClick={() => updateStatus(order.id_pesanan, nextStatus)}
                                                        disabled={updating === order.id_pesanan}
                                                        className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                                                    >
                                                        {updating === order.id_pesanan ? 'Processing...' : `✓ Proses ke ${nextStatus === 'diproses' ? 'Diproses' : nextStatus === 'dikirim' ? 'Dikirim' : 'Selesai'}`}
                                                    </button>
                                                )}
                                                {order.status === 'pending' && (
                                                    <button
                                                        onClick={() => updateStatus(order.id_pesanan, 'dibatalkan')}
                                                        disabled={updating === order.id_pesanan}
                                                        className="ml-2 px-3 py-1.5 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition disabled:opacity-50"
                                                    >
                                                        Batalkan
                                                    </button>
                                                )}
                                                {order.status === 'selesai' && (
                                                    <span className="text-green-600 text-sm font-medium">✓ Selesai</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;