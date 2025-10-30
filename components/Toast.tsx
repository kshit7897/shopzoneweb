import React, { useState, useEffect } from 'react';

interface ToastProps {
  message: string;
}

const Toast: React.FC<ToastProps> = ({ message }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 2800); // A bit shorter than the context timer to allow for fade-out
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div
      className={`fixed bottom-5 right-5 bg-white text-slate-800 py-3 px-5 rounded-lg shadow-2xl border border-teal-500 transition-all duration-300 z-50 ${
        visible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-5'
      }`}
    >
      {message}
    </div>
  );
};

export default Toast;