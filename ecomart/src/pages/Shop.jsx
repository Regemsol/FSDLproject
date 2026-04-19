import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import styles from './Shop.module.css'

const ALL_CERTS = ['Organic', 'Fair Trade', 'Cruelty-free', 'Vegan', 'Plastic-free', 'BPA-free']
const ALL_CATS = ['Zero Waste', 'Organic Food', 'Natural Beauty', 'Home & Living', 'Sustainable Fashion']
const ALL_MATERIALS = ['Bamboo', 'Recycled', 'Natural fibre', 'Compostable']

export default function Shop() {
  const [searchParams] = useSearchParams()
  const initialQ = searchParams.get('q') || ''
  const initialCat = searchParams.get('category') || ''

  const [search, setSearch] = useState(initialQ)
  const [sort, setSort] = useState('eco')
  const [priceMax, setPriceMax] = useState(5000)
  const [selCerts, setSelCerts] = useState([])
  const [selCats, setSelCats] = useState(initialCat ? [initialCat] : [])
  const [ecoScores, setEcoScores] = useState(['A+', 'A'])

  const toggleArr = (arr, setArr, val) =>
    setArr(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])

  const filtered = useMemo(() => {
    let res = [...products]
    if (search) res = res.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    if (selCats.length) res = res.filter(p => selCats.includes(p.category))
    if (selCerts.length) res = res.filter(p => selCerts.every(c => p.certifications.includes(c)))
    if (ecoScores.length) res = res.filter(p => ecoScores.includes(p.ecoScore))
    res = res.filter(p => p.price <= priceMax)
    if (sort === 'price-asc') res.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') res.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') res.sort((a, b) => b.rating - a.rating)
    else if (sort === 'eco') res.sort((a, b) => (a.ecoScore > b.ecoScore ? 1 : -1))
    return res
  }, [search, selCats, selCerts, ecoScores, priceMax, sort])

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <a href="/">Home</a> › <span>Shop</span>
      </div>

      <div className={styles.layout}>
        {/* FILTER SIDEBAR */}
        <aside className={styles.sidebar}>
          <h2 className={styles.filterTitle}>Filters</h2>

          <div className={styles.filterSection}>
            <div className={styles.filterLabel}>Category</div>
            {ALL_CATS.map(c => (
              <label key={c} className={styles.checkLabel}>
                <input type="checkbox" checked={selCats.includes(c)} onChange={() => toggleArr(selCats, setSelCats, c)} />
                {c}
              </label>
            ))}
          </div>

          <div className={styles.filterSection}>
            <div className={styles.filterLabel}>Price range</div>
            <input type="range" min={100} max={5000} step={50} value={priceMax} onChange={e => setPriceMax(+e.target.value)} className={styles.range} />
            <div className={styles.priceHint}><span>₹100</span><span>₹{priceMax.toLocaleString()}</span></div>
          </div>

          <div className={styles.filterSection}>
            <div className={styles.filterLabel}>Eco rating</div>
            {['A+', 'A', 'B+', 'B'].map(s => (
              <label key={s} className={styles.checkLabel}>
                <input type="checkbox" checked={ecoScores.includes(s)} onChange={() => toggleArr(ecoScores, setEcoScores, s)} />
                <span className={styles.scoreTag}>{s}</span> {s === 'A+' ? 'Excellent' : s === 'A' ? 'Very Good' : s === 'B+' ? 'Good' : 'Fair'}
              </label>
            ))}
          </div>

          <div className={styles.filterSection}>
            <div className={styles.filterLabel}>Certifications</div>
            {ALL_CERTS.map(c => (
              <label key={c} className={styles.checkLabel}>
                <input type="checkbox" checked={selCerts.includes(c)} onChange={() => toggleArr(selCerts, setSelCerts, c)} />
                {c}
              </label>
            ))}
          </div>

          <button className="btn-primary" style={{ width: '100%', fontSize: '13px' }} onClick={() => { setSelCats([]); setSelCerts([]); setEcoScores(['A+', 'A']); setPriceMax(5000) }}>
            Clear filters
          </button>
        </aside>

        {/* MAIN */}
        <div>
          <div className={styles.sortBar}>
            <input
              className={styles.searchInput}
              placeholder="Search in results..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select value={sort} onChange={e => setSort(e.target.value)} className={styles.sortSelect}>
              <option value="eco">Sort: Eco rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Popularity</option>
            </select>
            <span className={styles.count}>{filtered.length} products</span>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🌿</div>
              <p>No products match your filters.</p>
              <button className="btn-outline" style={{ marginTop: '12px' }} onClick={() => { setSelCats([]); setSelCerts([]); setEcoScores(['A+', 'A', 'B+', 'B']); setPriceMax(5000); setSearch('') }}>
                Clear all filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
