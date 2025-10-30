import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import Rating from './Rating';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault(); // Prevent navigating to product detail when clicking the button
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group relative flex flex-col bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full">
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-slate-700 h-10 overflow-hidden">
          <span aria-hidden="true" className="absolute inset-0" />
          {product.title}
        </h3>
        <p className="mt-1 text-xs text-slate-500 capitalize">{product.category}</p>
        <div className="mt-2 flex items-center">
            <Rating rate={product.rating.rate} />
            <span className="ml-2 text-xs text-slate-400">({product.rating.count})</span>
        </div>
        <div className="flex-grow"></div>
        <div className="mt-4 flex justify-between items-center">
          <p className="text-lg font-bold text-slate-900">₹{product.price.toFixed(2)}</p>
          <button
            onClick={handleAddToCart}
            className="relative z-10 bg-teal-500 text-white text-xs font-bold py-2 px-4 rounded-full hover:bg-teal-600 transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
