import { products } from '../../data/products'
import useShop from '../../hooks/useShop'
import ProductCard from '../common/ProductCard'
import SectionHeading from '../common/SectionHeading'

export default function BestSellers() {
  const { go } = useShop()
  return <section className="section best-section"><SectionHeading kicker="THE PIECES YOU LOVE" title="Good things, well loved." subtitle="The styles our community keeps coming back for." action="Shop all pieces" onAction={() => go('/shop')}/><div className="product-grid home-product-grid">{products.slice(0, 5).map((product) => <ProductCard key={product.id} product={product}/>)}</div></section>
}
