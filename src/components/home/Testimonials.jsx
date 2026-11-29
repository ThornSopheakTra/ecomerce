import { useState } from 'react'
import SectionHeading from '../common/SectionHeading'

const reviews = [
  { name: 'Maya Thompson', quote: 'The quality is even better than I expected. My new favorite place to find pieces I actually wear every week.', initials: 'MT', color: 'sage' },
  { name: 'Jordan Lee', quote: 'Everything arrived beautifully packed, and the fit was spot on. Shopping here feels personal in the best way.', initials: 'JL', color: 'peach' },
  { name: 'Amara Williams', quote: 'Thoughtful styles, lovely fabric, and a really simple return process. I have already placed my second order.', initials: 'AW', color: 'blue' },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  return <section className="section testimonial-section"><SectionHeading kicker="KIND WORDS, REAL PEOPLE" title="The feeling is mutual." subtitle="A few notes from our very happy customers."/><div className="testimonial-grid">{reviews.map((review, index) => <article className={`testimonial-card ${index === active ? 'testimonial-active' : ''}`} key={review.name}><div className="stars">★★★★★</div><p>“{review.quote}”</p><div className="reviewer"><span className={`review-avatar ${review.color}`}>{review.initials}</span><span><b>{review.name}</b><small>Verified customer</small></span><span className="verified">✓</span></div></article>)}</div><div className="carousel-controls"><button aria-label="Previous review" onClick={() => setActive((active + 2) % 3)}>←</button><span>{active + 1} <i>/</i> 3</span><button aria-label="Next review" onClick={() => setActive((active + 1) % 3)}>→</button></div></section>
}
