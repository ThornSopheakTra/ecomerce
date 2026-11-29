import useShop from '../hooks/useShop'
import Benefits from '../components/home/Benefits'
import { photo } from '../utils/photo'

export default function About() {
  const { go } = useShop()
  return <main className="page-main about-page"><section className="about-hero"><div><span className="eyebrow">A LITTLE ABOUT US</span><h1>Style should feel <em>like you.</em></h1><p>ShopVibe began with a simple idea: getting dressed can be joyful, easy, and entirely your own.</p><button className="button button-dark" onClick={() => go('/shop')}>Find your favorites <span>↗</span></button></div><img src={photo('photo-1529139574466-a303027c1d8b', 1100)} alt="ShopVibe's considered everyday style"/></section><section className="about-story"><div className="story-mark">✳</div><div><span className="eyebrow">WHY WE DO THIS</span><h2>Less noise. More pieces that feel right.</h2><p>We curate clothes and everyday things that make sense for real life. Good fabrics, easy shapes, small details that feel special. Each piece earns its place, so finding something you love feels simple.</p><p>We are a small team with a big soft spot for personal style, thoughtful design, and the little rituals that make a day feel good.</p><button className="text-link" onClick={() => go('/contact')}>Say hello <span>↗</span></button></div></section><Benefits/></main>
}
