import { useState } from 'react'
import { categories } from '../../data/categories'
import useShop from '../../hooks/useShop'
import Button from '../common/Button'
import Icon from '../common/Icon'

export default function Navbar() {
  const { go, setCategory, cartCount, wishlist, setToast, query, setQuery } = useShop()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = (path) => { go(path); setMobileOpen(false); setSearchOpen(false) }
  const submitSearch = (event) => { event.preventDefault(); navigate(`/shop?search=${encodeURIComponent(query)}`) }
  const nav = <>
    <a href="/" onClick={(event) => { event.preventDefault(); navigate('/') }}>Home</a><a href="/shop" onClick={(event) => { event.preventDefault(); navigate('/shop') }}>Shop</a>
    <div className="nav-dropdown"><button className="nav-link" onClick={() => navigate('/shop')}>Categories <span className="chevron">⌄</span></button><div className="dropdown-menu">{categories.map((item) => <button key={item.name} onClick={() => { setCategory(item.name); navigate('/shop') }}>{item.name}</button>)}</div></div>
    <a href="/about" onClick={(event) => { event.preventDefault(); navigate('/about') }}>Our Story</a><a href="/contact" onClick={(event) => { event.preventDefault(); navigate('/contact') }}>Contact</a>
  </>

  return <header className="header"><div className="header-inner">
    <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}><Icon name={mobileOpen ? 'close' : 'menu'} size={22}/></button>
    <a href="/" className="brand" onClick={(event) => { event.preventDefault(); navigate('/') }}><span className="brand-mark"><Icon name="bag" size={20}/></span><span>shop<span className="brand-vibe">vibe</span><small>STYLE, YOUR WAY</small></span></a>
    <nav className={mobileOpen ? 'main-nav is-open' : 'main-nav'}>{nav}</nav>
    <div className="header-actions"><button className="icon-button search-trigger" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Icon name="search"/></button><button className="icon-button account-trigger" aria-label="Account" onClick={() => setToast('Your ShopVibe account is coming soon')}><Icon name="user"/></button><button className="icon-button" aria-label="Wishlist" onClick={() => navigate('/wishlist')}><Icon name="heart"/><span className="tiny-count">{wishlist.length}</span></button><button className="icon-button cart-trigger" aria-label="Shopping bag" onClick={() => navigate('/cart')}><Icon name="bag"/><span className="count-badge">{cartCount}</span></button></div>
  </div>{searchOpen && <form className="search-panel" onSubmit={submitSearch}><Icon name="search"/><input autoFocus placeholder="Search the collection..." value={query} onChange={(event) => setQuery(event.target.value)}/><Button>Search</Button></form>}</header>
}
