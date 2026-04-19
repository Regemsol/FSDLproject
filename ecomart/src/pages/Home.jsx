import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories, impactMetrics, blogPosts } from '../data/products'
import styles from './Home.module.css'

export default function Home() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All Products')
  const featured = products.slice(0, 4)

  return (
    <div className={styles.page}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>🌿 100% Sustainable Marketplace</div>
          <h1 className={styles.heroTitle}>Shop Smarter.<br />Live Greener.</h1>
          <p className={styles.heroSubtitle}>
            Discover certified eco-friendly products that are good for you and the planet.
            Every purchase tracked for real environmental impact.
          </p>
          <div className={styles.heroBtns}>
            <button className="btn-primary" onClick={() => navigate('/shop')}>Shop Now</button>
            <button className="btn-outline" onClick={() => navigate('/blog')}>Our Mission</button>
          </div>
        </div>
        <div className={styles.heroVisual}>🌱</div>
      </section>

      {/* IMPACT METRICS */}
      <div className={styles.metrics}>
        {impactMetrics.map(m => (
          <div key={m.label} className={styles.metricCard}>
            <div className={styles.metricEmoji}>{m.emoji}</div>
            <div className={styles.metricVal}>{m.value}</div>
            <div className={styles.metricLabel}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Browse by category</h2>
          <button className={styles.seeAll} onClick={() => navigate('/shop')}>See all →</button>
        </div>
        <div className={styles.cats}>
          {categories.map(c => (
            <button
              key={c.label}
              className={`${styles.catChip} ${activeCategory === c.label ? styles.active : ''}`}
              onClick={() => { setActiveCategory(c.label); navigate(c.label === 'All Products' ? '/shop' : `/shop?category=${encodeURIComponent(c.label)}`) }}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* FEATURED PRODUCTS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured products</h2>
          <button className={styles.seeAll} onClick={() => navigate('/shop')}>View all →</button>
        </div>
        <div className={styles.productGrid}>
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* PROMO BANNER */}
      <div className={styles.promoBanner}>
        <div className={styles.bannerText}>
          <h3>EcoBox Monthly Subscription</h3>
          <p>Get a curated box of sustainable essentials delivered every month. Save 20% vs buying individually.</p>
          <button className="btn-primary" style={{ marginTop: '12px', fontSize: '13px' }}>
            Subscribe — ₹999/mo
          </button>
        </div>
        <div className={styles.bannerIcon}>📦</div>
      </div>

      {/* BLOG */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>From the blog</h2>
          <button className={styles.seeAll}>Read more →</button>
        </div>
        <div className={styles.blogGrid}>
          {blogPosts.map(post => (
            <div key={post.title} className={styles.blogCard}>
              <div className={styles.blogImg}>{post.emoji}</div>
              <div className={styles.blogInfo}>
                <div className={styles.blogCat}>{post.category}</div>
                <div className={styles.blogTitle}>{post.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
