import { products } from '../data/products'
import useShop from '../hooks/useShop'
import Button from '../components/common/Button'
import ProductCard from '../components/common/ProductCard'

export default function Wishlist() {
  const { wishlist, go } = useShop()
  const saved = products.filter((item) => wishlist.includes(item.id))
  return <main className="page-main wishlist-page"><div className="page-intro compact-intro"><span className="eyebrow">A LITTLE LIST OF LOVES</span><h1>Saved for <em>later.</em></h1><p>Good things you have your eye on.</p></div>{saved.length ? <div className="product-grid shop-product-grid">{saved.map((product) => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><span>♡</span><h2>Your saved list is waiting.</h2><p>Tap the little heart on anything you love to save it here.</p><Button onClick={() => go('/shop')}>Find something lovely <span>↗</span></Button></div>}</main>
}
