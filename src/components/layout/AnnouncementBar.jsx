import useShop from '../../hooks/useShop'
import Icon from '../common/Icon'

export default function AnnouncementBar() {
  const { go } = useShop()
  return <div className="announcement"><span>Complimentary shipping on orders over $50</span><span className="announce-divider">·</span><span>THE SUMMER EDIT <b>UP TO 70% OFF</b></span><button onClick={() => go('/shop')}>Shop the sale <Icon name="arrow" size={14}/></button></div>
}
