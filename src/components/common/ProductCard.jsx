import useShop from '../../hooks/useShop'
import { photo } from '../../utils/photo'
import Icon from './Icon'

export default function ProductCard({ product }) {
  const { go, wishlist, toggleWishlist, addToCart } = useShop()
  const openProduct = () => go(`/product/${product.id}`)
  return <article className="product-card"><div className="product-image-wrap" onClick={openProduct} role="button" tabIndex="0" onKeyDown={(event) => event.key === 'Enter' && openProduct()}><img src={photo(product.image, 700)} alt={product.name}/><span className="product-tag">{product.tag}</span><button className={`wish-button ${wishlist.includes(product.id) ? 'is-saved' : ''}`} aria-label="Toggle wishlist" onClick={(event) => { event.stopPropagation(); toggleWishlist(product.id) }}><Icon name="heart" size={18} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}/></button><button className="quick-add" onClick={(event) => { event.stopPropagation(); addToCart(product.id) }}>Add to bag <Icon name="plus" size={14}/></button></div><div className="product-info"><div className="product-rating"><span>★</span> {product.rating} <small>({product.reviews})</small></div><button className="product-name" onClick={openProduct}>{product.name}</button><div className="price-row"><b>${product.price.toFixed(2)}</b><del>${product.oldPrice.toFixed(2)}</del></div></div></article>
}
