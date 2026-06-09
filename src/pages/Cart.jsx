import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getSubtotal } = useCart();
  const subtotal = getSubtotal();
  const shippingCost = subtotal > 200000 ? 0 : 30000;
  const total = subtotal + shippingCost;

  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Looks like you haven't added any items yet</p>
        <Link to="/products">
          <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800">
            Continue Shopping →
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cart.length} items)</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="bg-white rounded-lg shadow-md p-4 flex gap-4">
                <img 
                  src={item.gambar || 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=100&h=100&fit=crop'} 
                  alt={item.nama_produk} 
                  className="w-24 h-24 object-cover rounded" 
                />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold">{item.nama_produk}</h3>
                      <p className="text-sm text-gray-500">{item.kategori || 'General'}</p>
                      {item.selectedSize && <p className="text-sm text-gray-500">Size: {item.selectedSize}</p>}
                    </div>
                    <p className="font-bold">Rp {(item.harga * item.quantity).toLocaleString()}</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)} 
                        className="w-8 h-8 border rounded-full hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)} 
                        className="w-8 h-8 border rounded-full hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize)} 
                      className="text-red-500 hover:text-red-600 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-lg shadow-md p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>Rp {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : `Rp ${shippingCost.toLocaleString()}`}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>Rp {total.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">*Free shipping for orders over Rp 200.000</p>
              </div>
              
              {/* TOMBOL LANGSUNG KE CHECKOUT - TANPA CONDITION */}
              <Link to="/checkout">
                <button className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition mt-4">
                  Proceed to Checkout →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;