import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { orders } from '../data/products'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import styles from './Account.module.css'

const STATUS_CLASS = { Delivered: 'delivered', 'In transit': 'transit', Processing: 'processing' }

export default function Account() {
  const [tab, setTab] = useState('profile')
  const [loggedIn, setLoggedIn] = useState(false)
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { wishlist, toggleWishlist } = useCart()
  const navigate = useNavigate()

  if (!loggedIn) return (
    <div className={styles.authPage}>
      <div className={styles.authCard}>
        <div className={styles.authLogo}><span className={styles.leaf} />EcoMart</div>
        <h1 className={styles.authTitle}>{isLogin ? 'Welcome back' : 'Join EcoMart'}</h1>
        <p className={styles.authSub}>{isLogin ? 'Sign in to your account' : 'Start your sustainable journey'}</p>

        <div className={styles.authForm}>
          {!isLogin && (
            <div className={styles.authGroup}>
              <label>Full name</label>
              <input placeholder="Priya Mehta" />
            </div>
          )}
          <div className={styles.authGroup}>
            <label>Email</label>
            <input type="email" placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className={styles.authGroup}>
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button className="btn-primary" style={{ width: '100%', padding: '12px', fontSize: '15px' }} onClick={() => setLoggedIn(true)}>
            {isLogin ? 'Sign in' : 'Create account'}
          </button>
        </div>

        <p className={styles.authSwitch}>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={() => setIsLogin(!isLogin)}>{isLogin ? 'Sign up' : 'Sign in'}</button>
        </p>
      </div>
    </div>
  )

  const wishlisted = products.filter(p => wishlist.includes(p.id))

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <div className={styles.avatar}>PM</div>
          <div className={styles.userName}>Priya Mehta</div>
          <div className={styles.userMeta}>Member since Jan 2024</div>
          <div className={styles.verifiedBadge}>✓ EcoMart Verified</div>

          <nav className={styles.sideNav}>
            {[
              { key: 'profile', icon: '👤', label: 'Profile' },
              { key: 'orders', icon: '📦', label: 'Orders' },
              { key: 'wishlist', icon: '♡', label: 'Wishlist' },
              { key: 'impact', icon: '🌿', label: 'Eco Impact' },
              { key: 'ecobox', icon: '📦', label: 'EcoBox' },
              { key: 'vendor', icon: '🏪', label: 'My Vendor' },
              { key: 'settings', icon: '⚙️', label: 'Settings' },
            ].map(item => (
              <button key={item.key} className={`${styles.navItem} ${tab === item.key ? styles.navActive : ''}`} onClick={() => setTab(item.key)}>
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
            <button className={styles.navItem} style={{ color: 'var(--text-hint)', marginTop: '1rem' }} onClick={() => setLoggedIn(false)}>
              <span>←</span> Sign out
            </button>
          </nav>
        </aside>

        {/* MAIN */}
        <main className={styles.main}>

          {tab === 'profile' && (
            <div>
              <h2 className={styles.tabTitle}>Profile</h2>
              <div className={styles.profileGrid}>
                <div className={styles.formGroup}><label>Full name</label><input defaultValue="Priya Mehta" /></div>
                <div className={styles.formGroup}><label>Email</label><input defaultValue="priya@email.com" /></div>
                <div className={styles.formGroup}><label>Phone</label><input defaultValue="+91 98765 43210" /></div>
                <div className={styles.formGroup}><label>City</label><input defaultValue="Mumbai" /></div>
              </div>
              <button className="btn-primary" style={{ fontSize: '13px' }}>Save changes</button>
            </div>
          )}

          {tab === 'orders' && (
            <div>
              <h2 className={styles.tabTitle}>Order history</h2>
              <div className={styles.orderList}>
                {orders.map(o => (
                  <div key={o.id} className={styles.orderRow}>
                    <span className={styles.orderEmoji}>{o.emoji}</span>
                    <div className={styles.orderInfo}>
                      <div className={styles.orderId}>#{o.id}</div>
                      <div className={styles.orderName}>{o.name}</div>
                    </div>
                    <div className={styles.orderDate}>{o.date}</div>
                    <span className={`${styles.statusBadge} ${styles[STATUS_CLASS[o.status]]}`}>{o.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'wishlist' && (
            <div>
              <h2 className={styles.tabTitle}>Wishlist ({wishlisted.length})</h2>
              {wishlisted.length === 0 ? (
                <div className={styles.emptyTab}>
                  <div style={{ fontSize: '40px' }}>♡</div>
                  <p>No wishlisted items yet.</p>
                  <button className="btn-outline" style={{ marginTop: '12px' }} onClick={() => navigate('/shop')}>Browse Products</button>
                </div>
              ) : (
                <div className={styles.wishGrid}>
                  {wishlisted.map(p => (
                    <div key={p.id} className={styles.wishCard}>
                      <div className={styles.wishImg}>{p.emoji}</div>
                      <div className={styles.wishInfo}>
                        <div className={styles.wishName}>{p.name}</div>
                        <div className={styles.wishPrice}>₹{p.price.toLocaleString()}</div>
                        <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                          <button className="btn-primary" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={() => navigate(`/product/${p.id}`)}>View</button>
                          <button className="btn-ghost" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={() => toggleWishlist(p.id)}>Remove</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'impact' && (
            <div>
              <h2 className={styles.tabTitle}>Your eco impact</h2>
              <div className={styles.impactGrid}>
                <div className={styles.impactCard}><div className={styles.impactNum}>12.4</div><div className={styles.impactLabel}>kg CO₂ saved</div></div>
                <div className={styles.impactCard}><div className={styles.impactNum}>840g</div><div className={styles.impactLabel}>plastic avoided</div></div>
                <div className={styles.impactCard}><div className={styles.impactNum}>3</div><div className={styles.impactLabel}>trees planted</div></div>
                <div className={styles.impactCard}><div className={styles.impactNum}>18</div><div className={styles.impactLabel}>eco orders</div></div>
              </div>
              <div className={styles.impactNote}>
                🌍 You've offset the equivalent of <strong>driving 62km</strong> by choosing sustainable products. Keep it up!
              </div>
            </div>
          )}

          {tab === 'ecobox' && (
            <div>
              <h2 className={styles.tabTitle}>EcoBox subscription</h2>
              <div className={styles.ecoboxCard}>
                <div className={styles.ecoboxIcon}>📦</div>
                <div>
                  <div className={styles.ecoboxTitle}>Monthly EcoBox — Active</div>
                  <p className={styles.ecoboxSub}>Next delivery: <strong>May 1, 2026</strong> · 5–7 curated sustainable items</p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="btn-outline" style={{ fontSize: '13px' }}>Manage box</button>
                    <button className="btn-ghost" style={{ fontSize: '13px' }}>Skip month</button>
                    <button className="btn-ghost" style={{ fontSize: '13px', color: '#dc2626' }}>Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'vendor' && (
            <div>
              <h2 className={styles.tabTitle}>Vendor dashboard</h2>
              <div className={styles.vendorGrid}>
                <div className={styles.vendorStat}><div className={styles.vendorNum}>₹24,800</div><div className={styles.vendorLabel}>Total revenue</div></div>
                <div className={styles.vendorStat}><div className={styles.vendorNum}>143</div><div className={styles.vendorLabel}>Orders</div></div>
                <div className={styles.vendorStat}><div className={styles.vendorNum}>12</div><div className={styles.vendorLabel}>Products listed</div></div>
                <div className={styles.vendorStat}><div className={styles.vendorNum}>4.8 ★</div><div className={styles.vendorLabel}>Avg rating</div></div>
              </div>
              <button className="btn-primary" style={{ marginTop: '1rem', fontSize: '13px' }}>Add new product</button>
            </div>
          )}

          {tab === 'settings' && (
            <div>
              <h2 className={styles.tabTitle}>Settings</h2>
              <div className={styles.settingRow}><span>Email notifications</span><input type="checkbox" defaultChecked style={{ accentColor: 'var(--eco-400)' }} /></div>
              <div className={styles.settingRow}><span>Order updates via SMS</span><input type="checkbox" defaultChecked style={{ accentColor: 'var(--eco-400)' }} /></div>
              <div className={styles.settingRow}><span>Eco impact monthly report</span><input type="checkbox" defaultChecked style={{ accentColor: 'var(--eco-400)' }} /></div>
              <div className={styles.settingRow}><span>Newsletter & eco tips</span><input type="checkbox" style={{ accentColor: 'var(--eco-400)' }} /></div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
