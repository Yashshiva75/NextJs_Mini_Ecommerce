// components/cart/CartSummary.js
'use client'
import React, { useState } from 'react';
import { ShoppingBag, Truck, Shield, Gift } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../components/utils/priceCalculator';
import { useRouter } from 'next/navigation';

const CartSummary = () => {
  const { cart, getTotalPrice, getTotalItems } = useCart();
  const router = useRouter();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  
  const subtotal = getTotalPrice();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax - discount;
  
  const handleApplyPromo = () => {
    const validCodes = {
      'SAVE10': 10,
      'WELCOME20': 20,
      'STUDENT15': 15
    };
    
    if (validCodes[promoCode.toUpperCase()]) {
      setDiscount(validCodes[promoCode.toUpperCase()]);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code');
    }
  };
  
  const handleCheckout = () => {
    router.push('/checkout');
  };
  
  if (cart.length === 0) {
    return null;
  }
  
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-8">
      <div className="flex items-center mb-4">
        <ShoppingBag className="w-5 h-5 text-blue-600 mr-2" />
        <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
      </div>
      
      {/* Items Count */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>
      
      {/* Promo Code */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Promo Code
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="Enter code"
            disabled={promoApplied}
            className="flex-1 input-field text-sm disabled:bg-gray-100"
          />
          <button
            onClick={handleApplyPromo}
            disabled={!promoCode || promoApplied}
            className="btn-secondary text-sm disabled:opacity-50"
          >
            Apply
          </button>
        </div>
        
        {promoApplied && (
          <p className="text-sm text-green-600 mt-2">
            ✓ Promo code applied! You saved {formatPrice(discount)}
          </p>
        )}
        
        {/* Available Promo Codes Hint */}
        {!promoApplied && (
          <div className="mt-2 text-xs text-gray-500">
            Try: SAVE10, WELCOME20, or STUDENT15
          </div>
        )}
      </div>
      
      {/* Order Breakdown */}
      <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span className="flex items-center">
            <Truck className="w-4 h-4 mr-1" />
            Shipping
          </span>
          <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
            {shipping === 0 ? 'FREE' : formatPrice(shipping)}
          </span>
        </div>
        
        {subtotal < 50 && (
          <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
            💡 Add {formatPrice(50 - subtotal)} more for free shipping!
          </p>
        )}
        
        <div className="flex justify-between text-gray-600">
          <span>Tax (8%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
      </div>
      
      {/* Total */}
      <div className="flex justify-between items-center text-xl font-bold text-gray-900 mb-6">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
      
      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        className="w-full btn-primary text-lg py-4 mb-4 shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
      >
        Proceed to Checkout
      </button>
      
      {/* Trust Badges */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
          <Shield className="w-6 h-6 text-green-600 mb-1" />
          <span className="text-xs text-gray-600 font-medium">Secure Checkout</span>
        </div>
        
        <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
          <Gift className="w-6 h-6 text-blue-600 mb-1" />
          <span className="text-xs text-gray-600 font-medium">Free Returns</span>
        </div>
      </div>
      
      {/* Estimated Delivery */}
      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center text-sm text-blue-800">
          <Truck className="w-4 h-4 mr-2" />
          <span className="font-medium">Estimated delivery: 3-5 business days</span>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;