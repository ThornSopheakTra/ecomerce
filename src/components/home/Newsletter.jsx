import { useState } from 'react'
import useShop from '../../hooks/useShop'
import Button from '../common/Button'
import Icon from '../common/Icon'

export default function Newsletter() {
  const { setToast } = useShop()
  const [email, setEmail] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!email.trim()) return setToast('Please enter your email address')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setToast('Please enter a valid email address')
    setToast('You are on the list. See you in your inbox!')
    setEmail('')
  }
  return <section className="newsletter"><div className="newsletter-mark">✳</div><div className="newsletter-copy"><span>GOOD THINGS, OCCASIONALLY</span><h2>A little joy in your inbox.</h2><p>New arrivals, thoughtful notes, and first dibs on the good stuff.</p></div><form noValidate onSubmit={submit}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)}/><Button>Count me in <Icon name="arrow" size={16}/></Button><small>No spam. Just the good stuff.</small></form></section>
}
