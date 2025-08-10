// components/ui/Header.js
'use client'
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const { getTotalItems } = useCart();
  const pathname = usePathname();
  
  const isActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };
  
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
              TechStore
            </Link>
          </div>
          
          <nav className="flex space-x-8">
            <Link 
              href="/"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Products
            </Link>
            
            <Link 
              href="/cart"
              className={`px-3 py-2 text-sm font-medium relative transition-colors ${
                isActive('/cart') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <ShoppingCart className="w-5 h-5 inline mr-1" />
              Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;