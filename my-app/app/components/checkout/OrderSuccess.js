// components/checkout/OrderSuccess.js
'use client'
import React, { useEffect, useState } from 'react';
import { CheckCircle, Package, Truck, Mail, Download, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const OrderSuccess = () => {
  const router = useRouter();
  const [orderNumber, setOrderNumber] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState('');
  
  useEffect(() => {
    // Generate order number and estimated delivery
    const generateOrderNumber = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let result = 'TS-';
      for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    };
    
    const getEstimatedDelivery = () => {
      const date = new Date();
      date.setDate(date.getDate() + 5); // Add 5 business days
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    };
    
    setOrderNumber(generateOrderNumber());
    setEstimatedDelivery(getEstimatedDelivery());
  }, []);
  
  const handleContinueShopping = () => {
    router.push('/');
  };
  
  const handleTrackOrder = () => {
    // In a real app, this would redirect to order tracking
    alert(`Track your order ${orderNumber} - this would redirect to order tracking in a real app.`);
  };
  
  const handleDownloadReceipt = () => {
    // In a real app, this would download the receipt
    alert('Receipt download would start here in a real app.');
  };
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        {/* Success Icon */}
        <div className="w-24 h-24 mx-auto mb-8 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        
        {/* Main Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Order Confirmed! 🎉
        </h1>
        
        <p className="text-xl text-gray-600 mb-2">
          Thank you for your purchase!
        </p>
        
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Your order has been successfully placed and is being processed. 
          You will receive an email confirmation shortly with your order details and tracking information.
        </p>
        
        {/* Order Details Card */}
        <div className="bg-white rounded-xl shadow-sm border p-8 mb-8 text-left max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Order Number</h3>
              <p className="text-2xl font-mono font-bold text-blue-600">{orderNumber}</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Estimated Delivery</h3>
              <p className="text-lg text-gray-800">{estimatedDelivery}</p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">What happens next?</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                  <Mail className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Order Confirmation Email</p>
                  <p className="text-sm text-gray-600">You'll receive a confirmation email within the next few minutes</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                  <Package className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Order Processing</p>
                  <p className="text-sm text-gray-600">We'll prepare your items for shipment within 1-2 business days</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                  <Truck className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Shipped & Delivered</p>
                  <p className="text-sm text-gray-600">Your order will be shipped and delivered within 3-5 business days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <button
            onClick={handleTrackOrder}
            className="btn-primary flex items-center justify-center"
          >
            <Package className="w-5 h-5 mr-2" />
            Track Your Order
          </button>
          
          <button
            onClick={handleDownloadReceipt}
            className="btn-secondary flex items-center justify-center"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Receipt
          </button>
        </div>
        
        <div className="mt-8">
          <button
            onClick={handleContinueShopping}
            className="text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center mx-auto transition-colors"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
        
        {/* Additional Information */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Secure Payment</h3>
            <p className="text-sm text-gray-600">
              Your payment was processed securely with 256-bit SSL encryption
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <Package className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Quality Guarantee</h3>
            <p className="text-sm text-gray-600">
              All products come with our 30-day satisfaction guarantee
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Customer Support</h3>
            <p className="text-sm text-gray-600">
              Need help? Contact our support team 24/7 at support@techstore.com
            </p>
          </div>
        </div>
        
        {/* Social Sharing */}
        <div className="mt-12 p-6 bg-gray-50 rounded-xl border max-w-2xl mx-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Love your purchase?</h3>
          <p className="text-gray-600 mb-4">
            Share your experience with friends and family, or leave us a review!
          </p>
          <div className="flex justify-center space-x-4">
            <button className="btn-secondary text-sm">
              Leave a Review
            </button>
            <button className="btn-secondary text-sm">
              Share with Friends
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;