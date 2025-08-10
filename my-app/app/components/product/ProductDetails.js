// components/product/ProductDetails.js
'use client'
import React, { useState, useEffect } from 'react';
import { Star, Plus, Minus, Check, ArrowLeft, Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import { calculatePrice, formatPrice, isVariantSelectionComplete } from '../../components/utils/priceCalculator';
import VariantSelector from './VariantSelector';
import { LoadingButton } from '../ui/LoadingSpinner';

const ProductDetails = ({ product }) => {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedVariants, setSelectedVariants] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  
  // Initialize selected variants with first option of each variant
  useEffect(() => {
    const initialVariants = {};
    product.variants.forEach(variant => {
      initialVariants[variant.type] = variant.options[0];
    });
    setSelectedVariants(initialVariants);
  }, [product]);
  
  const handleVariantChange = (variantType, option) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantType]: option
    }));
  };
  
  const handleAddToCart = async () => {
    if (!isVariantSelectionComplete(product, selectedVariants)) {
      alert('Please select all product options before adding to cart.');
      return;
    }
    
    setIsAddingToCart(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    addToCart(product, selectedVariants, quantity);
    setAddedToCart(true);
    setIsAddingToCart(false);
    
    // Reset success message after 3 seconds
    setTimeout(() => setAddedToCart(false), 3000);
  };
  
  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };
  
  const currentPrice = calculatePrice(product, selectedVariants);
  const priceDifference = currentPrice - product.basePrice;
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center text-blue-600 hover:text-blue-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 lg:h-[500px] object-cover rounded-xl shadow-lg"
            />
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={`absolute top-4 right-4 p-2 rounded-full shadow-lg transition-all ${
                isFavorited 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-600 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          {/* Additional product images could go here */}
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <img
                key={i}
                src={product.image}
                alt={`${product.name} view ${i}`}
                className="w-full h-24 object-cover rounded-lg opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
              />
            ))}
          </div>
        </div>
        
        {/* Product Information */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            
            {/* Rating and Reviews */}
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) 
                        ? 'fill-yellow-400 text-yellow-400' 
                        : 'text-gray-300'
                    }`} 
                  />
                ))}
              </div>
              <span className="ml-2 text-gray-600 font-medium">{product.rating}</span>
              <span className="ml-2 text-sm text-gray-500">
                ({product.reviewCount} reviews)
              </span>
            </div>
          </div>
          
          <p className="text-gray-700 text-lg leading-relaxed">
            {product.description}
          </p>
          
          {/* Pricing */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold text-gray-900">
                {formatPrice(currentPrice)}
              </span>
              {priceDifference > 0 && (
                <span className="text-lg text-gray-500 line-through">
                  {formatPrice(product.basePrice)}
                </span>
              )}
            </div>
            
            {priceDifference > 0 && (
              <p className="text-sm text-green-600 mt-1">
                Additional cost for selected options: {formatPrice(priceDifference)}
              </p>
            )}
          </div>
          
          {/* Variant Selection */}
          <div className="space-y-6">
            {product.variants.map(variant => (
              <VariantSelector
                key={variant.type}
                variant={variant}
                selectedValue={selectedVariants[variant.type]}
                onVariantChange={handleVariantChange}
              />
            ))}
          </div>
          
          {/* Quantity Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Quantity
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="p-2 rounded-lg border border-gray-300 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              
              <div className="px-6 py-2 border border-gray-300 rounded-lg bg-gray-50 font-medium min-w-16 text-center">
                {quantity}
              </div>
              
              <button
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
                className="p-2 rounded-lg border border-gray-300 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              
              <span className="text-sm text-gray-500 ml-4">
                Max 10 items per order
              </span>
            </div>
          </div>
          
          {/* Add to Cart Button */}
          <div className="space-y-3">
            <LoadingButton
              onClick={handleAddToCart}
              isLoading={isAddingToCart}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                addedToCart
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'btn-primary shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
              }`}
            >
              {addedToCart ? (
                <span className="flex items-center justify-center">
                  <Check className="w-6 h-6 mr-2" />
                  Added to Cart!
                </span>
              ) : (
                `Add to Cart - ${formatPrice(currentPrice * quantity)}`
              )}
            </LoadingButton>
            
            {!isVariantSelectionComplete(product, selectedVariants) && (
              <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-200">
                Please select all product options before adding to cart.
              </p>
            )}
          </div>
          
          {/* Product Features */}
          <div className="bg-blue-50 p-6 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-3">Key Features:</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center">
                <Check className="w-4 h-4 text-green-500 mr-2" />
                Premium quality materials
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-green-500 mr-2" />
                1-year warranty included
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-green-500 mr-2" />
                Free shipping on orders over $50
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-green-500 mr-2" />
                30-day return policy
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;