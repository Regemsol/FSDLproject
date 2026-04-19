import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, wishlist } = useCart()
  const inWishlist = wishlist.includes(product.id)

  return (
    <div className={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
      <div className={styles.imageWrap}>
        <span className={styles.emoji}>{product.emoji}</span>
        <span className={`${styles.ecoScore} ${styles[`score${product.ecoScore.replace('+', 'Plus')}`]}`}>
          {product.ecoScore}
        </span>
        <button
          className={`${styles.wishBtn} ${inWishlist ? styles.wishlisted : ''}`}
          onClick={e => { e.stopPropagation(); toggleWishlist(product.id) }}
          aria-label="Wishlist"
        >
          {inWishlist ? '♥' : '♡'}
        </button>
      </div>
      <div className={styles.info}>
        <div className={styles.name}>{product.name}</div>
        <div className={styles.brand}>{product.brand}</div>
        <div className={styles.certs}>
          {product.certifications.map(c => <span key={c} className={styles.cert}>{c}</span>)}
        </div>
        <div className={styles.footer}>
          <div className={styles.priceWrap}>
            <span className={styles.price}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            className={styles.addBtn}
            onClick={e => { e.stopPropagation(); addToCart(product.id) }}
            aria-label="Add to cart"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}
