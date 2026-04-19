import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <div className={styles.brand}>
              <span className={styles.leaf} />
              EcoMart
            </div>
            <p className={styles.tagline}>Sustainable shopping for a greener planet. Every purchase makes a difference.</p>
          </div>
          <div className={styles.col}>
            <h4>EcoMart</h4>
            <Link to="/about">About us</Link>
            <Link to="/mission">Our mission</Link>
            <Link to="/vendors">Vendor program</Link>
            <Link to="/press">Press</Link>
          </div>
          <div className={styles.col}>
            <h4>Shop</h4>
            <Link to="/shop">All products</Link>
            <Link to="/shop?sort=newest">New arrivals</Link>
            <Link to="/shop?sort=popular">Best sellers</Link>
            <Link to="/ecobox">EcoBox</Link>
          </div>
          <div className={styles.col}>
            <h4>Support</h4>
            <Link to="/help">Help centre</Link>
            <Link to="/returns">Returns</Link>
            <Link to="/shipping">Shipping info</Link>
            <Link to="/contact">Contact us</Link>
          </div>
          <div className={styles.col}>
            <h4>Legal</h4>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of service</Link>
            <Link to="/cookies">Cookie policy</Link>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 EcoMart. All rights reserved.</span>
          <span>Made with 🌿 for the planet</span>
        </div>
      </div>
    </footer>
  )
}
