import Icon from '../common/Icon'

const benefits = [
  { icon: 'truck', title: 'Shipping on us', text: 'Complimentary over $50' },
  { icon: 'shield', title: 'Easy, safe checkout', text: 'Your details stay protected' },
  { icon: 'refresh', title: '30 days to decide', text: 'Simple and easy returns' },
  { icon: 'help', title: 'Here when you need us', text: 'Real people, around the clock' },
]

export default function Benefits() {
  return <section className="benefits">{benefits.map((item) => <div className="benefit" key={item.title}><span className="benefit-icon"><Icon name={item.icon} size={21}/></span><span><b>{item.title}</b><small>{item.text}</small></span></div>)}</section>
}
