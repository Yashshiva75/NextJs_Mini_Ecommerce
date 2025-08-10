// components/cart/CartItem.js
'use client'
import React, { useState } from 'react';
import { Plus, Minus, Trash2, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice, getVariantDisplayString } from '../../components/utils/priceCalculator';
import Link from 'next/link';

const CartItem = ({ item, index }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [isRemoving, setIsRemoving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      updateQuantity(index, newQuantity);
    }
  };
  
  const handleRemove = async () => {
    setIsRemoving(true);
    // Add a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300));
    removeFromCart(index);
  };
  
  const handleSaveForLater = () => {
    setIsSaved(!isSaved);
    // In a real app, this would save to a wishlist
  };
  
  const itemTotal = item.price * item.quantity;
  
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border transition-all duration-300 ${
      isRemoving ? 'opacity-50 scale-95' : 'hover:shadow-md'
    }`}>
      <div className="flex items-start space-x-4">
        {/* Product Image */}
        <Link href={`/products/${item.id}`} className="flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-24 h-24 object-cover rounded-lg hover:scale-105 transition-transform"
          />
        </Link>
        
        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <Link 
                href={`/products/${item.id}`}
                className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors block"
              >
                {item.name}
              </Link>
              
              {/* Variants Display */}
              <div className="mt-2 space-y-1">
                {Object.entries(item.selectedVariants).map(([key, value]) => (
                  <div key={key} className="flex items-center text-sm text-gray-600">
                    <span className="font-medium capitalize">{key}:</span>
                    <span className="ml-2 px-2 py-1 bg-gray-100 rounded-md">{value}</span>
                  </div>
                ))}
              </div>
              
              {/* Actions */}
              <div className="flex items-center space-x-4 mt-4">
                <button
                  onClick={handleSaveForLater}
                  className={`flex items-center text-sm transition-colors ${
                    isSaved 
                      ? 'text-red-600 hover:text-red-700' 
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Heart className={`w-4 h-4 mr-1 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save for later'}
                </button>
                
                <button
                  onClick={handleRemove}
                  disabled={isRemoving}
                  className="flex items-center text-sm text-red-600 hover:text-red-800 transition-colors disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  {isRemoving ? 'Removing...' : 'Remove'}
                </button>
              </div>
            </div>
            
            {/* Price */}
            <div className="text-right ml-4">
              <p className="text-xl font-bold text-gray-900">
                {formatPrice(itemTotal)}
              </p>
              <p className="text-sm text-gray-600">
                {formatPrice(item.price)} each
              </p>
            </div>
          </div>
          
          {/* Quantity Controls */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-1">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="p-2 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              
              <div className="px-4 py-2 bg-white rounded-md border min-w-16 text-center font-medium">
                {item.quantity}
              </div>
              
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={item.quantity >= 10}
                className="p-2 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            
            {/* Stock Status */}
            <div className="text-sm text-green-600 font-medium">
              ✓ In Stock
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;