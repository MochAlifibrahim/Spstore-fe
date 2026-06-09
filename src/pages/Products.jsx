import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { getProducts } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart, getTotalItems } = useCart();
  const navigate = useNavigate();

  const categories = ['all', 'Men', 'Women', 'Training', 'Running', 'Accessories', 'Clothing'];

  useEffect(() => { fetchProducts(); }, []);
  useEffect(() => {
    let filtered = [...products];
    if (selectedCategory !== 'all') filtered = filtered.filter(p => p.kategori === selectedCategory);
    setFilteredProducts(filtered);
  }, [products, selectedCategory]);

  const fetchProducts = async () => {
    try { const response = await getProducts(); setProducts(response.data.data || []); } 
    catch (error) { console.error('Error fetching products:', error); } 
    finally { setLoading(false); }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    // Redirect ke halaman cart setelah add to cart
    navigate('/cart');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="text-center">Loading products...</div></div>;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-nike py-8">
        <h1 className="text-3xl font-bold mb-2">All Products</h1>
        <p className="text-gray-600 mb-8">Find your perfect pair</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedCategory === cat ? 'bg-black text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}>
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id_produk} className="bg-white rounded-lg shadow-md overflow-hidden group">
              <Link to={`/product/${product.id_produk}`}>
                <img src={product.gambar || 'https://via.placeholder.com/400'} alt={product.nama_produk} className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
              </Link>
              <div className="p-4">
                <Link to={`/product/${product.id_produk}`}>
                  <h3 className="font-semibold text-gray-900 hover:underline">{product.nama_produk}</h3>
                </Link>
                <p className="text-sm text-gray-500">{product.kategori || 'General'}</p>
                <p className="text-xl font-bold mt-2">Rp {product.harga?.toLocaleString()}</p>
                <button 
                  onClick={() => handleAddToCart(product)} 
                  className="mt-3 w-full bg-black text-white py-2 rounded-full font-semibold hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredProducts.length === 0 && <div className="text-center py-20"><p className="text-gray-500">No products found</p></div>}
      </div>
    </div>
  );
};

export default Products;