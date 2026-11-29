import { ShopProvider } from './context/ShopContext'
import useShop from './hooks/useShop'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Toast from './components/common/Toast'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function Storefront() {
  const { toast } = useShop()
  return <div className="site-shell"><AnnouncementBar/><Navbar/><AppRoutes/><Footer/><Toast message={toast}/></div>
}

export default function App() {
  return <ShopProvider><Storefront/></ShopProvider>
}
