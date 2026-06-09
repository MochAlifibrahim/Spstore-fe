import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        nama_produk: '',
        harga: '',
        stok: '',
        kategori: '',
        deskripsi: '',
        gambar: ''
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/product');
            setProducts(response.data.data || []);
        } catch (error) {
            console.error('Error fetching products:', error);
            alert('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const productData = {
                nama_produk: formData.nama_produk,
                harga: parseInt(formData.harga),
                stok: parseInt(formData.stok),
                kategori: formData.kategori || null,
                deskripsi: formData.deskripsi || null,
                gambar: formData.gambar || null
            };

            console.log("Saving product:", productData);

            if (editingProduct) {
                await api.put(`/product/${editingProduct.id_produk}`, productData);
                alert('Product updated successfully');
            } else {
                await api.post('/product', productData);
                alert('Product created successfully');
            }
            
            fetchProducts();
            setShowModal(false);
            setEditingProduct(null);
            setFormData({ nama_produk: '', harga: '', stok: '', kategori: '', deskripsi: '', gambar: '' });
        } catch (error) {
            console.error('Error saving product:', error);
            console.error('Response:', error.response?.data);
            alert(error.response?.data?.message || 'Failed to save product');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/product/${id}`);
                alert('Product deleted successfully');
                fetchProducts();
            } catch (error) {
                console.error('Error deleting product:', error);
                alert('Failed to delete product');
            }
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            nama_produk: product.nama_produk || '',
            harga: product.harga || '',
            stok: product.stok || '',
            kategori: product.kategori || '',
            deskripsi: product.deskripsi || '',
            gambar: product.gambar || ''
        });
        setShowModal(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Manage Products</h1>
                    <p className="text-gray-500 text-sm mt-1">Add, edit, or remove products from your store</p>
                </div>
                <button
                    onClick={() => {
                        setEditingProduct(null);
                        setFormData({ nama_produk: '', harga: '', stok: '', kategori: '', deskripsi: '', gambar: '' });
                        setShowModal(true);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                >
                    <span className="text-xl">+</span> Add Product
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">ID</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Image</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Product Name</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Price</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Stock</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Category</th>
                                <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-gray-500">
                                        No products found. Click "Add Product" to create one.
                                    </td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr key={product.id_produk} className="border-t hover:bg-gray-50 transition">
                                        <td className="p-4 text-sm text-gray-700">{product.id_produk}</td>
                                        <td className="p-4">
                                            <img 
                                                src={product.gambar || 'https://via.placeholder.com/50'} 
                                                alt={product.nama_produk} 
                                                className="w-12 h-12 object-cover rounded-lg"
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }}
                                            />
                                        </td>
                                        <td className="p-4 text-sm font-medium text-gray-800">{product.nama_produk}</td>
                                        <td className="p-4 text-sm text-gray-700">Rp {product.harga?.toLocaleString()}</td>
                                        <td className="p-4 text-sm text-gray-700">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stok > 10 ? 'bg-green-100 text-green-700' : product.stok > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                                {product.stok} left
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-700">
                                            <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                                                {product.kategori || 'Uncategorized'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(product)}
                                                    className="text-blue-600 hover:text-blue-800 text-sm font-medium transition"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id_produk)}
                                                    className="text-red-600 hover:text-red-800 text-sm font-medium transition"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Form */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b p-4">
                            <h2 className="text-xl font-bold text-gray-800">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="p-5 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                                <input
                                    type="text"
                                    name="nama_produk"
                                    placeholder="Enter product name"
                                    value={formData.nama_produk}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    required
                                />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (Rp) *</label>
                                    <input
                                        type="number"
                                        name="harga"
                                        placeholder="Price"
                                        value={formData.harga}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
                                    <input
                                        type="number"
                                        name="stok"
                                        placeholder="Stock"
                                        value={formData.stok}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                        required
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <input
                                    type="text"
                                    name="kategori"
                                    placeholder="Category (e.g., Men, Women, Electronics)"
                                    value={formData.kategori}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    name="deskripsi"
                                    placeholder="Product description..."
                                    value={formData.deskripsi}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                                <input
                                    type="text"
                                    name="gambar"
                                    placeholder="https://example.com/image.jpg"
                                    value={formData.gambar}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                />
                                {formData.gambar && (
                                    <div className="mt-2">
                                        <img src={formData.gambar} alt="Preview" className="w-20 h-20 object-cover rounded-lg" />
                                    </div>
                                )}
                            </div>
                            
                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                                >
                                    {editingProduct ? 'Update Product' : 'Create Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;