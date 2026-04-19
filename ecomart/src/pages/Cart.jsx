import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import styles from './Cart.module.css'

export default function Cart() {
  const { cartItems, updateQty, removeFromCart, cartTotal } = useCart()
  const navigate = useNavigate()
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [promoMsg, setPromoMsg] = useState('')
  const [step, setStep] = useState('cart') // cart | checkout | review

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'SAVE10') {
      setDiscount(Math.round(cartTotal * 0.1))
      setPromoMsg('✓ Code applied — 10% off!')
    } else {
      setDiscount(0)
      setPromoMsg('Invalid promo code')
    }
  }

  const totalCo2 = cartItems.reduce((sum, item) => {
    const p = products.find(p => p.id === item.productId)
    return sum + (p?.co2Saved || 0) * item.qty
  }, 0)

  if (cartItems.length === 0) return (
    <div className={styles.empty}>
      <div style={{ fontSize: '64px', marginBottom: '1rem' }}>🛒</div>
      <h2>Your cart is empty</h2>
      <p>Add some eco-friendly products to get started.</p>
      <button className="btn-primary" style={{ marginTop: '1.25rem' }} onClick={() => navigate('/shop')}>Browse Products</button>
    </div>
  )

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        {step === 'cart' ? 'Shopping cart' : step === 'checkout' ? 'Checkout' : 'Review order'}
        <span className={styles.count}>({cartItems.reduce((s, i) => s + i.qty, 0)} items)</span>
      </h1>

      {/* STEPS */}
      <div className={styles.steps}>
        {['cart', 'checkout', 'review'].map((s, i) => (
          <React.Fragment key={s}>
            <div className={`${styles.step} ${step === s ? styles.stepActive : ''} ${['cart','checkout','review'].indexOf(step) > i ? styles.stepDone : ''}`}>
              <span className={styles.stepNum}>{['cart','checkout','review'].indexOf(step) > i ? '✓' : i + 1}</span>
              <span className={styles.stepLabel}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
            </div>
            {i < 2 && <div className={styles.stepLine} />}
          </React.Fragment>
        ))}
      </div>

      <div className={styles.layout}>
        <div>
          {/* CART ITEMS */}
          {step === 'cart' && (
            <div className={styles.items}>
              {cartItems.map(item => {
                const p = products.find(p => p.id === item.productId)
                if (!p) return null
                return (
                  <div key={`${item.productId}-${item.variant}`} className={styles.item}>
                    <div className={styles.itemImg}>{p.emoji}</div>
                    <div className={styles.itemInfo}>
                      <div className={styles.itemName}>{p.name}</div>
                      <div className={styles.itemMeta}>{p.brand} {item.variant && `· ${item.variant}`} · Eco {p.ecoScore}</div>
                      {p.plasticSaved && <div className={styles.ecoNote}>🌿 Saves {p.plasticSaved} plastic</div>}
                      <div className={styles.itemQty}>
                        <button className={styles.qtyBtn} onClick={() => updateQty(item.productId, item.variant, -1)}>−</button>
                        <span className={styles.qtyNum}>{item.qty}</span>
                        <button className={styles.qtyBtn} onClick={() => updateQty(item.productId, item.variant, 1)}>+</button>
                        <button className={styles.removeBtn} onClick={() => removeFromCart(item.productId, item.variant)}>Remove</button>
                      </div>
                    </div>
                    <div className={styles.itemPrice}>₹{(p.price * item.qty).toLocaleString()}</div>
                  </div>
                )
              })}
            </div>
          )}

          {/* CHECKOUT FORM */}
          {step === 'checkout' && (
            <div className={styles.form}>
              <h2 className={styles.formSection}>Delivery address</h2>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>Full name</label>
                  <input placeholder="Priya Mehta" />
                </div>
                <div className={styles.formGroup}>
                  <label>Phone number</label>
                  <input placeholder="+91 98765 43210" />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Email address</label>
                <input type="email" placeholder="priya@email.com" />
              </div>
              <div className={styles.formGroup}>
                <label>Street address</label>
                <input placeholder="House/Flat no., Street, Area" />
              </div>
              <div className={styles.formGrid3}>
                <div className={styles.formGroup}>
                  <label>City</label>
                  <input placeholder="Mumbai" />
                </div>
                <div className={styles.formGroup}>
                  <label>State</label>
                  <input placeholder="Maharashtra" />
                </div>
                <div className={styles.formGroup}>
                  <label>PIN code</label>
                  <input placeholder="400001" />
                </div>
              </div>

              <h2 className={styles.formSection} style={{ marginTop: '1.5rem' }}>Payment</h2>
              <div className={styles.payOptions}>
                {['UPI / GPay', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'].map(opt => (
                  <label key={opt} className={styles.payOption}>
                    <input type="radio" name="payment" defaultChecked={opt === 'UPI / GPay'} />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* REVIEW */}
          {step === 'review' && (
            <div className={styles.review}>
              <h2 className={styles.formSection}>Order confirmation</h2>
              {cartItems.map(item => {
                const p = products.find(p => p.id === item.productId)
                if (!p) return null
                return (
                  <div key={item.productId} className={styles.reviewRow}>
                    <span>{p.emoji}</span>
                    <span className={styles.reviewName}>{p.name} × {item.qty}</span>
                    <span className={styles.reviewPrice}>₹{(p.price * item.qty).toLocaleString()}</span>
                  </div>
                )
              })}
              <div className={styles.reviewNote}>
                <strong>Delivery address:</strong> 12 Green Lane, Mumbai 400001<br />
                <strong>Payment:</strong> UPI / GPay<br />
                <strong>Estimated delivery:</strong> 3–5 business days
              </div>
            </div>
          )}
        </div>

        {/* ORDER SUMMARY */}
        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order summary</h2>
          <div className={styles.summaryRow}><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
          <div className={styles.summaryRow}><span>Shipping</span><span style={{ color: 'var(--eco-600)' }}>Free</span></div>
          {discount > 0 && <div className={styles.summaryRow}><span>Discount</span><span style={{ color: 'var(--eco-600)' }}>−₹{discount.toLocaleString()}</span></div>}
          <div className={`${styles.summaryRow} ${styles.total}`}><span>Total</span><span>₹{(cartTotal - discount).toLocaleString()}</span></div>

          <div className={styles.ecoBox}>
            🌿 This order saves approx. <strong>{totalCo2.toFixed(2)} kg CO₂</strong> vs conventional alternatives.
          </div>

          <div className={styles.promoRow}>
            <input
              className={styles.promoInput}
              placeholder="Promo code (try SAVE10)"
              value={promoCode}
              onChange={e => setPromoCode(e.target.value)}
            />
            <button className="btn-ghost" onClick={applyPromo}>Apply</button>
          </div>
          {promoMsg && <div className={styles.promoMsg} style={{ color: discount > 0 ? 'var(--eco-600)' : '#dc2626' }}>{promoMsg}</div>}

          {step === 'cart' && (
            <button className={styles.checkoutBtn} onClick={() => setStep('checkout')}>
              Proceed to checkout →
            </button>
          )}
          {step === 'checkout' && (
            <button className={styles.checkoutBtn} onClick={() => setStep('review')}>
              Review order →
            </button>
          )}
          {step === 'review' && (
            <button className={styles.checkoutBtn} onClick={() => { alert('Order placed! 🌿 Thank you for shopping sustainably.'); navigate('/account') }}>
              Place eco-friendly order ✓
            </button>
          )}
          {step !== 'cart' && (
            <button className="btn-ghost" style={{ width: '100%', marginTop: '8px' }} onClick={() => setStep(step === 'review' ? 'checkout' : 'cart')}>
              ← Back
            </button>
          )}
          <div className={styles.trustRow}>🔒 Secure checkout · ✓ Easy 30-day returns</div>
        </div>
      </div>
    </div>
  )
}
