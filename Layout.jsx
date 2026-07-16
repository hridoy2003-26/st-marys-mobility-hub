import { NavLink } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { useState } from 'react';

const nav = [
  ['/', 'Home'], ['/modes', 'Travel modes'], ['/planner', 'Journey planner'],
  ['/live', 'Live travel'], ['/sustainability', 'Sustainability'], ['/dashboard', 'My dashboard'],
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  return <>
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
  <div className="brand-mark">
    <MapPin size={24} />
  </div>

  <div className="brand-text">
    <strong>St Mary's</strong>
    <small>Urban Mobility Hub</small>
  </div>
</NavLink>

        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          {nav.map(([to, label]) => (
  <NavLink
    key={to}
    to={to}
    onClick={() => setOpen(false)}
    className={({ isActive }) =>
      isActive ? 'nav-link active' : 'nav-link'
    }
  >
    {label}
  </NavLink>
))}

        </nav>
      </div>
    </header>
    <main id="main-content">{children}</main>
    <footer><div className="container footer-grid"><div><strong>St Mary’s Urban Mobility Hub</strong><p>Helping people make clearer, greener everyday travel choices.</p></div><div><strong>Data note</strong><p>Live information is supplied by Transport for London when available. Always check official travel advice before leaving.</p></div></div></footer>
  </>;
}
