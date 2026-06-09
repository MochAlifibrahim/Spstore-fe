import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const categories = [
    { name: 'New Arrivals', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop', link: '/products?filter=new' },
    { name: 'Men', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&h=400&fit=crop', link: '/products?category=Men' },
    { name: 'Women', image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=400&fit=crop', link: '/products?category=Women' },
    { name: 'Kids', image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&h=400&fit=crop', link: '/products?category=Kids' },
  ];

  const featuredProducts = [
    { id: 1, name: 'Nike Air Max Pulse', category: "Men's Shoes", price: 1899000, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop', rating: 4.8 },
    { id: 2, name: 'Nike Dunk Low Retro', category: "Men's Shoes", price: 1249000, originalPrice: 1499000, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop', rating: 4.9 },
    { id: 3, name: 'Nike Air Force 1', category: "Men's Shoes", price: 1199000, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop', rating: 4.9 },
    { id: 4, name: 'Nike Metcon 9', category: "Training Shoes", price: 1599000, originalPrice: 1799000, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop', rating: 4.7 },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[70vh] min-h-[500px] bg-black">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&h=800&fit=crop"
          alt="Hero"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">AIR MAX DN8</h1>
          <p className="text-lg md:text-xl mb-6">New This Season</p>
          <Link to="/products">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
              Shop Now →
            </button>
          </Link>
        </div>
      </div>

      {/* Categories */}
      <div className="py-16 bg-nike-gray">
        <div className="container-nike">
          <h2 className="text-3xl font-bold text-center mb-8">Shop By Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link key={cat.name} to={cat.link} className="group">
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="text-xl font-semibold text-center mt-3">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-16">
        <div className="container-nike">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold">Featured</h2>
              <p className="text-gray-600">The hottest products of the season</p>
            </div>
            <Link to="/products" className="text-sm font-medium hover:underline">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                  />
                  <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition w-11/12">
                    Quick Add
                  </button>
                </div>
                <div className="mt-3">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm">{product.rating}</span>
                  </div>
                  <h3 className="font-medium text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-semibold">Rp {product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        Rp {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;