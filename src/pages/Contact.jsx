import { useState } from 'react'
import useShop from '../hooks/useShop'
import Icon from '../components/common/Icon'

export default function Contact() {
  const { setToast } = useShop()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const submit = (event) => {
    event.preventDefault()
    if (Object.values(form).some((value) => !value.trim())) return setToast('Please fill in every field')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setToast('Please enter a valid email address')
    setToast('Thanks for the note. We will be in touch soon.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  return <main className="page-main contact-page"><div className="page-intro"><span className="eyebrow">WE ARE ALL EARS</span><h1>Say hello, <em>anytime.</em></h1><p>Questions, kind words, or help with an order? We would love to hear from you.</p></div><div className="contact-layout"><form noValidate className="contact-form" onSubmit={submit}><div className="form-row"><label>Your name<input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="How should we call you?"/></label><label>Email address<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com"/></label></div><label>What is this about?<input value={form.subject} onChange={(event) => update('subject', event.target.value)} placeholder="An order, a question, a hello..."/></label><label>Your message<textarea rows="6" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Tell us a little more..."/></label><button className="button button-dark">Send your note <span>↗</span></button></form><aside className="contact-aside"><div className="contact-card"><span className="contact-icon"><Icon name="mail"/></span><h3>Write us a note.</h3><p>Our little team is here for you. We usually reply within one business day.</p><a href="mailto:hello@shopvibe.com">hello@shopvibe.com</a></div><div className="contact-card"><span className="contact-icon"><Icon name="pin"/></span><h3>From our studio.</h3><p>Thoughtfully selected and packed with care.</p><span>Portland, Oregon<br/>Monday–Friday · 9am–5pm</span></div><div className="contact-hours">Need a hand with an order? Include your order number and we will take a look.</div></aside></div></main>
}
