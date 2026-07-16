export function PageHeader({ eyebrow, title, children }) {
  return <section className="page-header"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{children}</p></div></section>;
}
export function Metric({ label, value, note }) { return <div className="metric"><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div>; }
export function Empty({ children }) { return <div className="empty-state">{children}</div>; }
