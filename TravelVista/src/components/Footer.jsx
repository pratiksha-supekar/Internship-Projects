import { Link } from 'react-router-dom'
import { Compass, Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <Link to="/" className="brand"><span className="brand-mark"><Compass size={21} /></span><span>Travel<span>Vista</span></span></Link>
        <p>Find your somewhere. Thoughtful trips for curious people and unforgettable stories.</p>
        <div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook /></a><a href="https://youtube.com" aria-label="YouTube"><Youtube /></a></div>
      </div>
      <div><h4>Explore</h4><Link to="/destinations">Destinations</Link><Link to="/packages">Travel packages</Link><Link to="/favorites">Saved places</Link></div>
      <div><h4>TravelVista</h4><Link to="/about">Our story</Link><Link to="/contact">Contact us</Link><Link to="/#why">Why TravelVista</Link></div>
      <div className="footer-note"><span className="eyebrow">YOUR NEXT CHAPTER</span><h3>The world is waiting.</h3><Link to="/destinations">Start exploring <ArrowUpRight size={16} /></Link></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 TravelVista. Made for the love of travel.</span><span>Explore more. Worry less.</span></div>
  </footer>
}