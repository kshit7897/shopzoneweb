import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { fetchProducts } from '../services/api';
import HeroSlider from '../components/HeroSlider';
import ProductCarousel from '../components/ProductCarousel';
import LoadingSpinner from '../components/LoadingSpinner';

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const fetchedProducts = await fetchProducts();
      setProducts(fetchedProducts);
      setLoading(false);
    };
    getProducts();
  }, []);

  const featuredProducts = products.filter(p => p.rating.rate >= 4.5).slice(0, 8);
  const electronics = products.filter(p => p.category === 'electronics').slice(0, 8);
  
  const categories = [
    { name: "Electronics", path: "/products?category=electronics", icon: "💻" },
    { name: "Jewelery", path: "/products?category=jewelery", icon: "💍" },
    { name: "Men's Clothing", path: "/products?category=men's clothing", icon: "👕" },
    { name: "Women's Clothing", path: "/products?category=women's clothing", icon: "👗" },
  ];

  return (
    <div>
      <HeroSlider />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <ProductCarousel title="Top Rated Products" products={featuredProducts} />

          <div className="bg-white rounded-lg p-8 mb-12 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map(category => (
                <Link key={category.name} to={category.path} className="group flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-teal-50 transition-colors text-center">
                  <span className="text-4xl mb-2">{category.icon}</span>
                  <span className="font-semibold text-slate-700 group-hover:text-teal-600">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
          
          <ProductCarousel title="Latest in Electronics" products={electronics} />
        </>
      )}
    </div>
  );
};

export default Home;
