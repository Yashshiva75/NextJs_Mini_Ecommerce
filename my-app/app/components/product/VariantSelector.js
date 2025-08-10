// components/product/VariantSelector.js
import React from 'react';
import { formatPrice } from '../../components/utils/priceCalculator';

const VariantSelector = ({ variant, selectedValue, onVariantChange, className = '' }) => {
  const handleSelection = (option) => {
    onVariantChange(variant.type, option);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <label className="block text-sm font-medium text-gray-900">
        {variant.name}
      </label>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {variant.options.map(option => {
          const isSelected = selectedValue === option;
          const hasModifier = variant.priceModifier && variant.priceModifier[option];
          
          return (
            <button
              key={option}
              onClick={() => handleSelection(option)}
              className={`
                relative px-4 py-3 rounded-lg border font-medium text-sm transition-all duration-200
                ${isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg' 
                  : 'bg-white text-gray-900 border-gray-300 hover:border-gray-400 hover:shadow-md'
                }
                ${hasModifier ? 'pr-8' : ''}
              `}
            >
              <span className="block">{option}</span>
              {hasModifier && (
                <span className={`
                  absolute top-1 right-1 text-xs px-1 py-0.5 rounded
                  ${isSelected ? 'bg-blue-500 text-white' : 'bg-green-100 text-green-800'}
                `}>
                  +{formatPrice(variant.priceModifier[option])}
                </span>
              )}
            </button>
          );
        })}
      </div>
      
      {/* Show price impact */}
      {variant.priceModifier && selectedValue && variant.priceModifier[selectedValue] && (
        <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            <span className="font-medium">Price adjustment:</span> 
            {` +${formatPrice(variant.priceModifier[selectedValue])}`}
          </p>
        </div>
      )}
    </div>
  );
};

export default VariantSelector;