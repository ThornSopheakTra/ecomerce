export default function SectionHeading({ kicker, title, subtitle, action, onAction }) {
  return <div className="section-title"><div><span className="eyebrow">{kicker}</span><h2>{title}</h2><p>{subtitle}</p></div>{action && <button className="section-action" onClick={onAction}>{action}<span>↗</span></button>}</div>
}
