import { useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import useLocalStorage from '../hooks/useLocalStorage'
import ShopContext from './shop-context'

export function ShopProvider({ children }) {
  const [route, setRoute] = useState(window.location.pathname)
  const [cart, setCart] = useLocalStorage('shopvibe-cart', [])
  const [wishlist, setWishlist] = useLocalStorage('shopvibe-wishlist', [])
  const [toast, setToast] = useState('')
  const [query, setQuery] = useState(new URLSearchParams(window.location.search).get('search') || '')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])

  useEffect(() => {
    const onPop = () => { setRoute(window.location.pathname); setQuery(new URLSearchParams(window.location.search).get('search') || '') }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const go = (path) => {
    window.history.pushState({}, '', path)
    setRoute(window.location.pathname)
    setQuery(new URLSearchParams(window.location.search).get('search') || '')
    window.scrollTo(0, 0)
  }
  const addToCart = (id, quantity = 1) => {
    setCart((items) => {
      const found = items.find((item) => item.id === id)
      return found ? items.map((item) => item.id === id ? { ...item, quantity: item.quantity + quantity } : item) : [...items, { id, quantity }]
    })
    const product = products.find((item) => item.id === id)
    setToast(`${product?.name || 'Item'} added to your bag`)
  }
  const changeQty = (id, amount) => setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0))
  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id))
  const toggleWishlist = (id) => {
    const exists = wishlist.includes(id)
    setWishlist((items) => exists ? items.filter((item) => item !== id) : [...items, id])
    setToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist')
  }

  const value = { route, go, cart, cartCount, addToCart, changeQty, removeFromCart, wishlist, toggleWishlist, toast, setToast, query, setQuery, category, setCategory, sort, setSort }
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
