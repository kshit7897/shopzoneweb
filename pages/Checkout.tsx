import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout: React.FC = () => {
  const { totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
    setTimeout(() => navigate('/'), 3000);
  };

  if (submitted) {
    return (
      <div className="text-center py-20 bg-white rounded-lg shadow-xl">
        <h1 className="text-4xl font-bold text-teal-500 mb-4">Thank You!</h1>
        <p className="text-slate-600 text-lg">Your order has been placed successfully.</p>
        <p className="text-slate-500 mt-2">You will be redirected to the home page shortly.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-extrabold text-center mb-10">Checkout</h1>
      <div className="bg-white p-8 rounded-lg shadow-xl">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
              <input type="text" id="name" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">Email Address</label>
              <input type="email" id="email" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-slate-600 mb-1">Shipping Address</label>
              <textarea id="address" rows={3} required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400"></textarea>
            </div>
            <div>
              <label htmlFor="payment" className="block text-sm font-medium text-slate-600 mb-1">Payment Method</label>
              <select id="payment" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400">
                <option>Credit Card</option>
                <option>PayPal</option>
                <option>Bank Transfer</option>
              </select>
            </div>
          </div>
          <div className="border-t border-gray-200 my-6"></div>
          <div className="flex justify-between font-bold text-xl mb-6">
            <span>Total:</span>
            <span className="text-teal-500">₹{totalPrice.toFixed(2)}</span>
          </div>
          <button
            type="submit"
            className="w-full bg-teal-500 text-white font-bold py-3 rounded-lg hover:bg-teal-600 transition-colors"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;