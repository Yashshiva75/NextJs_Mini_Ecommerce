// context/CartContext.js
'use client'
import React, { createContext, useContext, useReducer } from 'react';
import { calculatePrice } from '../components/utils/priceCalculator';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingIndex = state.findIndex(
        item => item.id === action.payload.id && 
        JSON.stringify(item.selectedVariants) === JSON.stringify(action.payload.selectedVariants)
      );
      
      if (existingIndex > -1) {
        const newState = [...state];
        newState[existingIndex].quantity += action.payload.quantity;
        return newState;
      }
      
      return [...state, action.payload];
    
    case 'REMOVE_ITEM':
      return state.filter((_, index) => index !== action.payload);
    
    case 'UPDATE_QUANTITY':
      const updated = [...state];
      if (action.payload.quantity <= 0) {
        return updated.filter((_, index) => index !== action.payload.index);
      }
      updated[action.payload.index].quantity = action.payload.quantity;
      return updated;
    
    case 'CLEAR_CART':
      return [];
    
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  
  const addToCart = (product, selectedVariants, quantity = 1) => {
    const price = calculatePrice(product, selectedVariants);
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        image: product.image,
        price,
        selectedVariants,
        quantity
      }
    });
  };
  
  const removeFromCart = (index) => {
    dispatch({ type: 'REMOVE_ITEM', payload: index });
  };
  
  const updateQuantity = (index, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } });
  };
  
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };
  
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };
  
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  const getItemVariantString = (selectedVariants) => {
    return Object.entries(selectedVariants)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ');
  };
  
  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
      getItemVariantString
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};