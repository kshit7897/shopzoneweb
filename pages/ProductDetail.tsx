import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Product } from '../types';
import { fetchProductById } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Rating from '../components/Rating';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const getProduct = async () => {
      if (id) {
        setLoading(true);
        const fetchedProduct = await fetchProductById(id);
        setProduct(fetchedProduct);
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!product) return <div className="text-center text-xl text-red-500">Product not found.</div>;

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
        </div>
        <div>
          <p className="text-sm font-medium text-teal-500 uppercase tracking-wider">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">{product.title}</h1>
          <div className="flex items-center mt-4">
            <Rating rate={product.rating.rate} />
            <span className="text-slate-500 text-sm ml-3">({product.rating.count} reviews)</span>
          </div>
          <p className="text-slate-600 mt-6 text-base leading-relaxed">{product.description}</p>
          <div className="mt-8 flex items-center justify-between">
            <span className="text-4xl font-bold text-teal-500">₹{product.price.toFixed(2)}</span>
            <button
              onClick={() => addToCart(product)}
              className="bg-teal-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-600 transition-all duration-300 transform hover:scale-105"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;