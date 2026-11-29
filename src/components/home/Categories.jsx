import { categories } from '../../data/categories'
import useShop from '../../hooks/useShop'
import { photo } from '../../utils/photo'
import SectionHeading from '../common/SectionHeading'

export default function Categories() {
  const { go, setCategory } = useShop()
  return <section className="section categories-section"><SectionHeading kicker="A GOOD PLACE TO START" title="Find your kind of thing." subtitle="A few of our favorite corners of the shop." action="Browse all" onAction={() => { setCategory('All'); go('/shop') }}/><div className="category-grid">{categories.map((item, index) => <button className={`category-card category-${index + 1}`} key={item.name} onClick={() => { setCategory(item.name); go('/shop') }}><img src={photo(item.image, 660)} alt=""/><span className="category-overlay"/><span className="category-text"><small>{item.subtitle}</small><strong>{item.name}</strong></span><span className="category-arrow">↗</span></button>)}</div></section>
}
