import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { saveAs } from 'file-saver';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [exportLoading, setExportLoading] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Export Products ke Excel
  const exportProductsToExcel = async () => {
    setExportLoading(true);
    try {
      const response = await api.get('/api/export/products/excel', {
        responseType: 'blob'
      });
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      saveAs(blob, `products_${new Date().toISOString().slice(0,19)}.xlsx`);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export products');
    } finally {
      setExportLoading(false);
    }
  };

  // Export Products ke PDF
  const exportProductsToPDF = async () => {
    setExportLoading(true);
    try {
      const response = await api.get('/api/export/products/pdf', {
        responseType: 'blob'
      });
      const blob = new Blob([response.data], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export products to PDF');
    } finally {
      setExportLoading(false);
    }
  };

  // Export Orders ke Excel
  const exportOrdersToExcel = async () => {
    setExportLoading(true);
    try {
      const response = await api.get('/api/export/orders/excel', {
        responseType: 'blob'
      });
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      saveAs(blob, `orders_${new Date().toISOString().slice(0,19)}.xlsx`);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export orders');
    } finally {
      setExportLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Welcome Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.nama}!</h1>
          <p className="text-gray-600">Admin Dashboard</p>
          <button
            onClick={handleLogout}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Export Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">📊 Export Data</h2>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={exportProductsToExcel}
              disabled={exportLoading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 flex items-center gap-2"
            >
               Export Products to Excel
            </button>
            <button
              onClick={exportProductsToPDF}
              disabled={exportLoading}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 flex items-center gap-2"
            >
              Export Products to PDF
            </button>
            <button
              onClick={exportOrdersToExcel}
              disabled={exportLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center gap-2"
            >
               Export Orders to Excel
            </button>
          </div>
          {exportLoading && (
            <div className="mt-4 text-gray-500">Exporting data, please wait...</div>
          )}
        </div>

        {/* Menu Cards */}
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/admin/products">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-lg font-semibold">Manage Products</h3>
              <p className="text-sm text-gray-500 mt-1">Add, edit, or delete products</p>
            </div>
          </Link>
          <Link to="/admin/orders">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-lg font-semibold">Manage Orders</h3>
              <p className="text-sm text-gray-500 mt-1">View and update order status</p>
            </div>
          </Link>
          <Link to="/admin/users">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-lg font-semibold">Manage Users</h3>
              <p className="text-sm text-gray-500 mt-1">Manage user accounts</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;