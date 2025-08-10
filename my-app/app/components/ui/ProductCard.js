// components/ui/ProductCard.js
import React from 'react';
import { Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '../utils/priceCalculator';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative overflow-hidden">
          <Image 
  src={product.image} 
  alt={product.name} 
  width={400} 
  height={400} 
  className="w-full h-48 object-cover"
/>
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />
        </div>
      </Link>
      
      <div className="p-6">
        <Link href={`/products/${product.id}`} className="block">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="ml-1 text-sm text-gray-600">{product.rating}</span>
            <span className="ml-1 text-xs text-gray-500">
              ({product.reviewCount} reviews)
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(product.basePrice)}
            </span>
            {product.variants.some(variant => variant.priceModifier) && (
              <span className="text-xs text-gray-500">Starting price</span>
            )}
          </div>
          
          <Link 
            href={`/products/${product.id}`}
            className="btn-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;