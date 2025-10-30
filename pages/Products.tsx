import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product } from '../types';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<string>('default');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const fetchedProducts = await fetchProducts();
      setProducts(fetchedProducts);
      const uniqueCategories = [...new Set(fetchedProducts.map(p => p.category))];
      setCategories(uniqueCategories);
      
      const urlCategory = searchParams.get('category');
      if (urlCategory && uniqueCategories.includes(urlCategory)) {
        setSelectedCategory(urlCategory);
      }
      
      setLoading(false);
    };
    getProducts();
  }, [searchParams]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    if (searchTerm) {
      result = result.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (sortOrder === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, selectedCategory, sortOrder, searchTerm]);

  return (
    <div>
      <h1 className="text-4xl font-extrabold text-center mb-10">Our Products</h1>
      
      {/* Filters and Sorters */}
      <div className="bg-white p-4 rounded-lg mb-8 flex flex-col md:flex-row gap-4 justify-between items-center sticky top-20 z-40 shadow-sm">
        <div className="w-full md:w-1/3">
          <input 
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat} className="capitalize">{cat}</option>)}
          </select>
          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
            className="bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="default">Sort by</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;