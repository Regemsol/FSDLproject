import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`)
  }

  const isActive = (path) => location.pathname === path ? styles.active : ''

  return (
    <header className={styles.header}>
      <div className={styles.nav}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoLeaf} />
          EcoMart
        </Link>

        <form className={styles.searchForm} onSubmit={handleSearch}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            className={styles.searchInput}
            placeholder="Search sustainable products..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </form>

        <nav className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/shop" className={isActive('/shop')}>Shop</Link>
          <Link to="/blog" className={isActive('/blog')}>Blog</Link>
          <Link to="/vendors" className={isActive('/vendors')}>Vendors</Link>
        </nav>

        <div className={styles.actions}>
          <Link to="/wishlist" className={styles.iconBtn} title="Wishlist">♡</Link>
          <Link to="/cart" className={styles.iconBtn} title="Cart" style={{ position: 'relative' }}>
            🛒
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
          <Link to="/account" className={styles.accountBtn}>My Account</Link>
          <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
