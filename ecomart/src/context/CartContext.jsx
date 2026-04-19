import React, { createContext, useContext, useState } from 'react'
import { cartInitial, products } from '../data/products'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(cartInitial)
  const [wishlist, setWishlist] = useState([])
  const [notification, setNotification] = useState(null)

  const notify = (msg) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 2500)
  }

  const addToCart = (productId, variant = '') => {
    setCartItems(prev => {
      const exists = prev.find(i => i.productId === productId && i.variant === variant)
      if (exists) return prev.map(i => i.productId === productId && i.variant === variant ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { productId, qty: 1, variant }]
    })
    const p = products.find(p => p.id === productId)
    notify(`🛒 ${p?.name} added to cart`)
  }

  const removeFromCart = (productId, variant) => {
    setCartItems(prev => prev.filter(i => !(i.productId === productId && i.variant === variant)))
  }

  const updateQty = (productId, variant, delta) => {
    setCartItems(prev => prev.map(i => {
      if (i.productId === productId && i.variant === variant) {
        const newQty = i.qty + delta
        return newQty > 0 ? { ...i, qty: newQty } : null
      }
      return i
    }).filter(Boolean))
  }

  const toggleWishlist = (productId) => {
    setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId])
    const p = products.find(p => p.id === productId)
    const inWish = wishlist.includes(productId)
    notify(inWish ? `Removed from wishlist` : `♡ ${p?.name} wishlisted`)
  }

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0)

  const cartTotal = cartItems.reduce((sum, i) => {
    const p = products.find(p => p.id === i.productId)
    return sum + (p?.price || 0) * i.qty
  }, 0)

  return (
    <CartContext.Provider value={{ cartItems, wishlist, addToCart, removeFromCart, updateQty, toggleWishlist, cartCount, cartTotal, notification }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
