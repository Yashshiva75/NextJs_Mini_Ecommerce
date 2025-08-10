// utils/priceCalculator.js

// Calculate price based on product and selected variants
export const calculatePrice = (product, selectedVariants) => {
  let price = product.basePrice;
  
  product.variants.forEach(variant => {
    const selectedOption = selectedVariants[variant.type];
    if (variant.priceModifier && variant.priceModifier[selectedOption]) {
      price += variant.priceModifier[selectedOption];
    }
  });
  
  return price;
};

// Format currency for display
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

// Format price for display (simpler version)
export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};

// Calculate discount percentage
export const calculateDiscount = (originalPrice, discountedPrice) => {
  const discount = ((originalPrice - discountedPrice) / originalPrice) * 100;
  return Math.round(discount);
};

// Generate variant display string
export const getVariantDisplayString = (selectedVariants) => {
  return Object.entries(selectedVariants)
    .map(([key, value]) => `${key}: ${value}`)
    .join(', ');
};

// Validate variant selection
export const isVariantSelectionComplete = (product, selectedVariants) => {
  return product.variants.every(variant => 
    selectedVariants[variant.type] && 
    variant.options.includes(selectedVariants[variant.type])
  );
};