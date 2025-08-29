import React, { createContext, useContext, useState } from 'react'

// Import actual product images
import vetraBikeImg from '../assets/images/vetra-bike.png'
import p51AceImg from '../assets/images/p-51-ace.png'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([
    { 
      id: 1, 
      name: 'Vetra Bike', 
      price: 5399, 
      quantity: 1,
      image: vetraBikeImg,
      category: 'E-Bike'
    },
    { 
      id: 2, 
      name: 'P-51 ACE', 
      price: 4195, 
      quantity: 2,
      image: p51AceImg,
      category: 'Pit Bike'
    }
  ]) // Demo cart items with real images

  const [showCart, setShowCart] = useState(false)

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.name === product.name)
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.name === product.name 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      const newItem = {
        id: Date.now(), // Simple ID generation
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image || null,
        category: product.category || 'Unknown'
      }
      setCartItems([...cartItems, newItem])
    }
  }

  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId))
  }

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId)
    } else {
      setCartItems(cartItems.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ))
    }
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const clearCart = () => {
    setCartItems([])
  }

  const value = {
    cartItems,
    showCart,
    setShowCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getTotalPrice,
    clearCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}