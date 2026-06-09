import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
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
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.nama}!</h1>
          <p className="text-gray-600">Member Dashboard</p>
          <p className="text-sm text-gray-500 mt-1">Email: {user.email}</p>
          <button
            onClick={handleLogout}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/profile">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold">Profile</h3>
              <p className="text-sm text-gray-500 mt-1">View and edit your profile</p>
            </div>
          </Link>
          <Link to="/orders">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold">My Orders</h3>
              <p className="text-sm text-gray-500 mt-1">Track your orders</p>
            </div>
          </Link>
          <Link to="/cart">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold">My Cart</h3>
              <p className="text-sm text-gray-500 mt-1">View your shopping cart</p>
            </div>
          </Link>
          <Link to="/products">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold">Shop</h3>
              <p className="text-sm text-gray-500 mt-1">Continue shopping</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;