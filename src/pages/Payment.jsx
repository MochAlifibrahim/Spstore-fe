import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Payment = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [checkoutData, setCheckoutData] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('bank_transfer');

  useEffect(() => {
    // Ambil data checkout dari localStorage
    const data = localStorage.getItem('checkoutData');
    if (data) {
      setCheckoutData(JSON.parse(data));
      setSelectedPayment(JSON.parse(data).paymentMethod);
    } else {
      // Jika tidak ada data checkout, redirect ke cart
      navigate('/cart');
    }
  }, [navigate]);

  if (!checkoutData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  const paymentMethods = [
    { id: 'bank_transfer', name: 'Bank Transfer', icon: '🏦', desc: 'BCA / Mandiri / BNI / BRI' },
    { id: 'credit_card', name: 'Credit Card', icon: '💳', desc: 'Visa / Mastercard / JCB' },
    { id: 'qris', name: 'QRIS', icon: '📱', desc: 'Scan QR Code dengan GoPay, OVO, Dana' },
    { id: 'cod', name: 'Cash on Delivery', icon: '🚚', desc: 'Bayar saat barang diterima' },
  ];

  const handlePayment = () => {
    setProcessing(true);
    
    // Simulasi proses pembayaran
    setTimeout(() => {
      setProcessing(false);
      setPaymentSuccess(true);
      
      // Simpan pesanan ke localStorage
      const orderData = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: checkoutData.items,
        shippingInfo: checkoutData.shippingInfo,
        subtotal: checkoutData.subtotal,
        discount: checkoutData.discountAmount,
        shipping: checkoutData.shippingCost,
        total: checkoutData.total,
        paymentMethod: selectedPayment,
        status: 'paid'
      };
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.unshift(orderData);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      // Hapus data checkout
      localStorage.removeItem('checkoutData');
      localStorage.removeItem('cart');
      
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    }, 2000);
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-4">Your order has been confirmed.</p>
          <p className="text-sm text-gray-500 mb-6">Order ID: #{Date.now()}</p>
          <button
            onClick={() => navigate('/orders')}
            className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition"
          >
            View My Orders →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm">✓</div>
            <div className="w-16 h-0.5 bg-green-500"></div>
            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm">2</div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm">3</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>
              
              <div className="space-y-3 mb-6">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition ${
                      selectedPayment === method.id
                        ? 'border-black bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={selectedPayment === method.id}
                      onChange={(e) => setSelectedPayment(e.target.value)}
                      className="w-4 h-4"
                    />
                    <div className="text-2xl">{method.icon}</div>
                    <div className="flex-1">
                      <p className="font-semibold">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {/* Bank Transfer Details */}
              {selectedPayment === 'bank_transfer' && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <p className="font-semibold text-blue-800 mb-2">Bank Account Details</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">🏦 BCA: 123-456-7890 a.n SP Store</p>
                    <p className="text-gray-700">🏦 Mandiri: 098-765-4321 a.n SP Store</p>
                    <p className="text-gray-700">🏦 BNI: 555-123-4567 a.n SP Store</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">*Transfer sesuai total belanja, pesanan akan diproses setelah pembayaran dikonfirmasi</p>
                </div>
              )}

              {/* QRIS Details */}
              {selectedPayment === 'qris' && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6 text-center">
                  <p className="font-semibold text-blue-800 mb-2">Scan QR Code</p>
                  <div className="w-48 h-48 bg-white rounded-xl mx-auto flex items-center justify-center mb-3">
                    <span className="text-6xl">📱</span>
                  </div>
                  <p className="text-sm text-gray-700">Rp {checkoutData.total.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-2">Scan dengan GoPay, OVO, DANA, atau aplikasi payment lainnya</p>
                </div>
              )}

              {/* COD Info */}
              {selectedPayment === 'cod' && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <p className="font-semibold text-blue-800 mb-2">Cash on Delivery</p>
                  <p className="text-sm text-gray-700">Bayar tunai saat pesanan tiba di alamat Anda.</p>
                  <p className="text-xs text-gray-500 mt-2">Siapkan uang pas untuk memudahkan proses pengiriman</p>
                </div>
              )}

              <button
                onClick={handlePayment}
                disabled={processing}
                className={`w-full py-4 rounded-full font-semibold transition ${
                  processing
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {processing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  `Pay Rp ${checkoutData.total.toLocaleString()}`
                )}
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-2 max-h-60 overflow-auto mb-4">
              {checkoutData.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span>{item.nama_produk} x{item.quantity}</span>
                  <span>Rp {(item.harga * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>Rp {checkoutData.subtotal.toLocaleString()}</span>
              </div>
              
              {checkoutData.discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Member Discount</span>
                  <span>- Rp {checkoutData.discountAmount.toLocaleString()}</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span>{checkoutData.shippingCost === 0 ? 'Free' : `Rp ${checkoutData.shippingCost.toLocaleString()}`}</span>
              </div>
              
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>Rp {checkoutData.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm font-semibold mb-2">Shipping to:</p>
              <p className="text-sm text-gray-600">
                {checkoutData.shippingInfo.firstName} {checkoutData.shippingInfo.lastName}
              </p>
              <p className="text-sm text-gray-600">{checkoutData.shippingInfo.address}</p>
              <p className="text-sm text-gray-600">
                {checkoutData.shippingInfo.city}, {checkoutData.shippingInfo.postalCode}
              </p>
              <p className="text-sm text-gray-600">📞 {checkoutData.shippingInfo.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;