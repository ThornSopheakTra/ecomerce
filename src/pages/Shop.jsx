import { useMemo } from 'react'
import { categories } from '../data/categories'
import { products } from '../data/products'
import useShop from '../hooks/useShop'
import Icon from '../components/common/Icon'
import ProductCard from '../components/common/ProductCard'

export default function Shop() {
  const { go, category, setCategory, sort, setSort, query, setQuery } = useShop()
  const filtered = useMemo(() => products.filter((product) => (category === 'All' || product.category === category) && product.name.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : a.id - b.id), [category, query, sort])
  return <main className="page-main shop-page"><div className="page-intro"><span className="eyebrow">THE SHOP</span><h1>Good things, <em>right this way.</em></h1><p>Thoughtful finds for everyday living. Take a look around.</p><div className="breadcrumbs"><button onClick={() => go('/')}>Home</button><span>/</span> Shop</div></div><div className="shop-toolbar"><div className="filter-pills">{['All', ...categories.map((item) => item.name)].map((item) => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="shop-controls"><label className="shop-search"><Icon name="search" size={17}/><input placeholder="Find something..." value={query} onChange={(event) => setQuery(event.target.value)}/></label><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div><p className="result-count">Showing {filtered.length} lovely {filtered.length === 1 ? 'thing' : 'things'}</p>{filtered.length ? <div className="product-grid shop-product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><span>⌕</span><h2>No pieces found</h2><p>Try a different search or browse all the good things.</p><button className="button button-dark" onClick={() => { setCategory('All'); setQuery('') }}>Show everything</button></div>}</main>
}
