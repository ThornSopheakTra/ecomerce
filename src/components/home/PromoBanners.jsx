import useShop from '../../hooks/useShop'
import { photo } from '../../utils/photo'
import Button from '../common/Button'
import Icon from '../common/Icon'

export default function PromoBanners() {
  const { go } = useShop()
  return <section className="promo-section"><div className="promo promo-dark"><div className="promo-content"><span>THE SUN IS OUT</span><h2>Summer looks<br/>good on you.</h2><p>Up to 70% off your warm-weather favorites.</p><Button variant="light" onClick={() => go('/shop')}>Shop the sale <Icon name="arrow" size={16}/></Button></div><img src={photo('photo-1515886657613-9f3515b0c78f', 780)} alt="Summer fashion look"/></div><div className="promo promo-cream"><div className="promo-content"><span>JUST LANDED</span><h2>New season.<br/>New favorites.</h2><p>Fresh finds, made to fit your everyday.</p><Button variant="outline" onClick={() => go('/shop')}>Meet the new arrivals <Icon name="arrow" size={16}/></Button></div><img src={photo('photo-1584917865442-de89df76afd3', 700)} alt="New season leather bag"/></div></section>
}
