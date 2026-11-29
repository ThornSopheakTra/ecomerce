import useShop from '../hooks/useShop'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import Wishlist from '../pages/Wishlist'
import About from '../pages/About'
import Contact from '../pages/Contact'

export default function AppRoutes() {
  const { route } = useShop()
  if (route === '/shop') return <Shop/>
  if (route.startsWith('/product/')) return <ProductDetails id={Number(route.split('/').pop())}/>
  if (route === '/cart') return <Cart/>
  if (route === '/wishlist') return <Wishlist/>
  if (route === '/about') return <About/>
  if (route === '/contact') return <Contact/>
  return <Home/>
}
