import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white shadow-inner mt-12 border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-slate-500">
        <p>&copy; 2025 ShopZone. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;