import { Link, NavLink } from "react-router-dom";
import { Compass, Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'


const links = [
  ['Home', '/'], ['Destinations', '/destinations'], ['Packages', '/packages'],
  ['About', '/about'], ['Contact', '/contact'],
  ['Favorites', '/favorites']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Compass size={21} /></span>
          <span>Travel<span>Vista</span></span>
        </Link>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Link to="/destinations" className="nav-cta" onClick={() => setOpen(false)}>Explore trips <span>↗</span></Link>
          <Link to="/favorites">❤️ Favorites</Link>
        </nav>
      </div>
    </header>
  )
}