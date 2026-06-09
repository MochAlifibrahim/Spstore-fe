import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { 
  ShoppingBagIcon, 
  UserIcon,
  HomeIcon,
  ChartBarIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cartCount = getTotalItems();

  console.log("Navbar - User:", user); // Debug: lihat user state

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsDropdownOpen(false);
  };

  // Menu untuk semua user
  const menuItems = [
    { name: 'Home', path: '/', icon: <HomeIcon className="w-5 h-5" /> },
    { name: 'Products', path: '/products', icon: <ShoppingBagIcon className="w-5 h-5" /> },
    { name: 'Cart', path: '/cart', icon: <ShoppingBagIcon className="w-5 h-5" /> },
  ];

  // Tambah menu Dashboard jika user sudah login
  if (user) {
    if (isAdmin()) {
      menuItems.push({ name: 'Admin Dashboard', path: '/admin/dashboard', icon: <ChartBarIcon className="w-5 h-5" /> });
    } else {
      menuItems.push({ name: 'Dashboard', path: '/dashboard', icon: <UserIcon className="w-5 h-5" /> });
    }
  }

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-tighter hover:opacity-70 transition">
            SPSTORE
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-700 hover:text-black text-sm font-medium transition flex items-center gap-1"
              >
                {item.icon}
                {item.name}
                {item.name === 'Cart' && cartCount > 0 && (
                  <span className="ml-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              // ========== TAMPILAN JIKA SUDAH LOGIN ==========
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-full transition"
                >
                  {/* Avatar */}
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {user.nama?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className="hidden lg:block text-sm font-medium text-gray-700">
                    {user.nama?.split(' ')[0] || 'User'}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border overflow-hidden z-50">
                    <div className="p-3 border-b bg-gray-50">
                      <p className="font-semibold text-sm">{user.nama}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                      {isAdmin() && (
                        <span className="inline-block mt-1 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                          Admin
                        </span>
                      )}
                    </div>
                    
                    <div className="py-1">
                      <Link 
                        to="/profile" 
                        onClick={() => setIsDropdownOpen(false)} 
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <UserIcon className="w-4 h-4" /> Profile
                      </Link>
                      <Link 
                        to={isAdmin() ? "/admin/dashboard" : "/dashboard"} 
                        onClick={() => setIsDropdownOpen(false)} 
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <HomeIcon className="w-4 h-4" /> Dashboard
                      </Link>
                      <hr className="my-1" />
                      <button 
                        onClick={handleLogout} 
                        className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <ArrowRightOnRectangleIcon className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // ========== TAMPILAN JIKA BELUM LOGIN ==========
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <button className="px-4 py-2 text-sm font-medium hover:bg-gray-100 rounded-full transition">
                    Login
                  </button>
                </Link>
                <Link to="/register">
                  <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition">
                    Register
                  </button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition"
            >
              {isMenuOpen ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t py-4 px-4 space-y-3">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 py-2 text-gray-700 hover:text-black"
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
          
          {user ? (
            <>
              <hr />
              <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 py-2 text-gray-700">
                <UserIcon className="w-4 h-4" /> My Profile
              </Link>
              <button
                onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                className="flex items-center gap-3 py-2 text-red-600 w-full"
              >
                <ArrowRightOnRectangleIcon className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <hr />
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-700">Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block py-2 text-center bg-black text-white rounded-lg">
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;