import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import styles from './ProductDetail.module.css'

const SCORE_COLOR = { 'A+': '#5a9e2f', 'A': '#3a6e1a', 'B+': '#b45309', 'B': '#92400e' }

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, wishlist } = useCart()
  const product = products.find(p => p.id === Number(id))

  const [selectedVariants, setSelectedVariants] = useState({})
  const [activeThumb, setActiveThumb] = useState(0)

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>
      <div style={{ fontSize: '48px' }}>🌿</div>
      <p style={{ marginTop: '1rem' }}>Product not found.</p>
      <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/shop')}>Back to Shop</button>
    </div>
  )

  const inWishlist = wishlist.includes(product.id)
  const discount = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0

  const thumbEmojis = [product.emoji, '📦', '🌿', '✨']
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4)

  const handleAddToCart = () => {
    const variant = Object.values(selectedVariants).join(' / ')
    addToCart(product.id, variant)
  }

  return (
    <div className={styles.page}>
      {/* BREADCRUMB */}
      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/')}>Home</span> ›
        <span onClick={() => navigate('/shop')}>Shop</span> ›
        <span>{product.name}</span>
      </div>

      <div className={styles.layout}>
        {/* GALLERY */}
        <div className={styles.gallery}>
          <div className={styles.mainImg}>
            <span>{thumbEmojis[activeThumb]}</span>
          </div>
          <div className={styles.thumbRow}>
            {thumbEmojis.map((e, i) => (
              <button
                key={i}
                className={`${styles.thumb} ${activeThumb === i ? styles.activeThumb : ''}`}
                onClick={() => setActiveThumb(i)}
              >
                {e}
              </button>
            ))}
          </div>

          {/* REVIEWS */}
          <div className={styles.reviewsSection}>
            <div className={styles.reviewsHeader}>
              <span className={styles.stars}>{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
              <strong>{product.rating}</strong>
              <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>({product.reviews} reviews)</span>
            </div>
            {product.reviewsList.map((r, i) => (
              <div key={i} className={styles.reviewCard}>
                <div className={styles.reviewStars}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                <div className={styles.reviewAuthor}>{r.name}</div>
                <p className={styles.reviewText}>"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* INFO */}
        <div className={styles.info}>
          {/* BADGES */}
          <div className={styles.badges}>
            {product.certifications.map(c => (
              <span key={c} className={styles.badge}>{c}</span>
            ))}
          </div>

          <h1 className={styles.name}>{product.name}</h1>
          <div className={styles.brand}>by {product.brand} · <span className={styles.verified}>✓ Verified Vendor</span></div>

          {/* PRICE */}
          <div className={styles.priceRow}>
            <span className={styles.price}>₹{product.price.toLocaleString()}</span>
            {discount > 0 && <>
              <span className={styles.oldPrice}>₹{product.originalPrice.toLocaleString()}</span>
              <span className={styles.discountBadge}>{discount}% off</span>
            </>}
          </div>

          {/* STOCK */}
          <div className={styles.stock}>
            <span className={styles.inStock}>● In stock</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>— {product.stock} units left</span>
          </div>

          {/* VARIANTS */}
          {product.variants && Object.entries(product.variants).map(([key, vals]) => (
            <div key={key} className={styles.variantGroup}>
              <div className={styles.variantLabel}>{key}</div>
              <div className={styles.variantBtns}>
                {vals.map(v => (
                  <button
                    key={v}
                    className={`${styles.variantBtn} ${selectedVariants[key] === v ? styles.variantActive : ''}`}
                    onClick={() => setSelectedVariants(prev => ({ ...prev, [key]: v }))}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* ACTIONS */}
          <div className={styles.actions}>
            <button className={styles.addBtn} onClick={handleAddToCart}>Add to cart</button>
            <button
              className={`${styles.wishBtn} ${inWishlist ? styles.wishlisted : ''}`}
              onClick={() => toggleWishlist(product.id)}
            >
              {inWishlist ? '♥' : '♡'}
            </button>
          </div>

          {/* ECO PANEL */}
          <div className={styles.ecoPanel}>
            <div className={styles.ecoPanelTitle}>🌍 Sustainability profile</div>
            <div className={styles.ecoRows}>
              <div className={styles.ecoRow}>
                <span>Eco score</span>
                <span style={{ color: SCORE_COLOR[product.ecoScore], fontWeight: 500 }}>{product.ecoScore} — {product.ecoScore === 'A+' ? 'Excellent' : product.ecoScore === 'A' ? 'Very Good' : 'Good'}</span>
              </div>
              <div className={styles.ecoRow}><span>Packaging</span><span>{product.packaging}</span></div>
              <div className={styles.ecoRow}><span>Material</span><span>{product.material}</span></div>
              <div className={styles.ecoRow}><span>Replaces</span><span>{product.replaces}</span></div>
              <div className={styles.ecoRow}><span>Carbon footprint</span><span>{product.co2Saved} kg CO₂e</span></div>
              <div className={styles.ecoRow}><span>Ships from</span><span>{product.shipsFrom}</span></div>
            </div>
            <div className={styles.impactPill}>🌿 Saves {product.plasticSaved} plastic per purchase</div>
          </div>

          {/* DESCRIPTION */}
          <p className={styles.description}>{product.description}</p>
        </div>
      </div>

      {/* RELATED */}
      {related.length > 0 && (
        <div className={styles.related}>
          <h2 className={styles.relatedTitle}>You might also like</h2>
          <div className={styles.relatedGrid}>
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  )
}
