import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { getProductById } from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  useEffect(() => { fetchProduct(); }, [id]);

  const fetchProduct = async () => {
    try { const response = await getProductById(id); setProduct(response.data.data || response.data.product); } 
    catch (error) { navigate('/products'); } 
    finally { setLoading(false); }
  };

  const handleAddToCart = () => { 
    if (!selectedSize) { alert('Please select a size'); return; } 
    addToCart(product, selectedSize, quantity); 
    // Redirect ke halaman cart setelah add to cart
    navigate('/cart');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

  return (
    <div className="bg-white min-h-screen py-8">
      <div className="container-nike">
        <div className="grid md:grid-cols-2 gap-12">
          <div><img src={product.gambar || 'https://via.placeholder.com/600'} alt={product.nama_produk} className="w-full h-96 object-cover rounded-lg" /></div>
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.nama_produk}</h1>
            <p className="text-gray-500 mb-4">{product.kategori || 'General'}</p>
            <span className="text-3xl font-bold">Rp {product.harga?.toLocaleString()}</span>
            <p className="text-gray-600 my-6">{product.deskripsi}</p>
            
            <div className="mb-6"><h3 className="font-semibold mb-3">Select Size</h3><div className="flex gap-3">{sizes.map(size => (<button key={size} onClick={() => setSelectedSize(size)} className={`w-12 h-12 rounded-full border font-medium transition ${selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-300 text-gray-700 hover:border-black'}`}>{size}</button>))}</div></div>
            
            <div className="mb-6"><h3 className="font-semibold mb-3">Quantity</h3><div className="flex items-center gap-3"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 border rounded-full hover:bg-gray-100">-</button><span className="w-12 text-center text-lg">{quantity}</span><button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 border rounded-full hover:bg-gray-100">+</button></div></div>
            
            <button onClick={handleAddToCart} className="w-full bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition">Add to Cart - Rp {(product.harga * quantity).toLocaleString()}</button>
            
            <div className="mt-8 pt-6 border-t space-y-3"><div className="flex items-center gap-3"><span className="text-xl">🚚</span><span className="text-sm">Free shipping on orders over Rp 200.000</span></div><div className="flex items-center gap-3"><span className="text-xl">🔄</span><span className="text-sm">30 days return policy</span></div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;