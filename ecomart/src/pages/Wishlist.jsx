import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const { wishlist } = useCart()
  const navigate = useNavigate()
  const wishlisted = products.filter(p => wishlist.includes(p.id))

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 1.5rem 3rem' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 400, color: 'var(--eco-800)', marginBottom: '1.5rem' }}>
        Wishlist <span style={{ fontFamily: 'var(--font-body)', fontSize: '16px', fontWeight: 400, color: 'var(--text-secondary)' }}>({wishlisted.length} items)</span>
      </h1>
      {wishlisted.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '64px', marginBottom: '1rem' }}>♡</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '22px', marginBottom: '8px' }}>Your wishlist is empty</h2>
          <p style={{ fontSize: '14px' }}>Save products you love and shop them later.</p>
          <button className="btn-primary" style={{ marginTop: '1.25rem' }} onClick={() => navigate('/shop')}>Browse Products</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
          {wishlisted.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
