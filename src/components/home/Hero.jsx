import useShop from '../../hooks/useShop'
import { photo } from '../../utils/photo'
import Button from '../common/Button'
import Icon from '../common/Icon'

export default function Hero() {
  const { go } = useShop()
  return <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE GOOD STYLE EDIT</div><h1>Feel good.<br/><em>Look like you.</em></h1><p>Considered pieces for wherever your day takes you. Find your new favorites, and make them your own.</p><div className="hero-buttons"><Button onClick={() => go('/shop')}>Shop the collection <Icon name="arrow" size={17}/></Button><button className="text-link" onClick={() => go('/about')}>A little about us <span>↗</span></button></div><div className="happy-customers"><div className="avatar-stack"><span className="avatar av1">M</span><span className="avatar av2">J</span><span className="avatar av3">A</span><span className="avatar av4">+</span></div><div><div className="mini-stars">★★★★★</div><small>Loved by 10,000+ happy customers</small></div></div><span className="hero-scribble">A little more<br/>you, every day <span>↘</span></span></div>
    <div className="hero-visual"><div className="hero-photo"><img src={photo('photo-1539109136881-3be0616acf4b', 1200)} alt="Model wearing a relaxed summer outfit"/><div className="photo-label"><span>THE SUMMER EDIT</span><b>Made for golden hours</b></div></div><div className="sun-stamp">STYLE<br/><span>WITH</span><br/>FEELING</div><span className="hero-sparkle">✳</span><div className="floating-card"><span className="float-dot"/>Your next<br/><b>favorite thing.</b></div></div>
  </section>
}
