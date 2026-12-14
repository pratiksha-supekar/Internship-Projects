import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass, Heart, Leaf, Map } from 'lucide-react'
import PageHero from '../components/PageHero'

export default function About() {
  return <>
    <PageHero eyebrow="A LITTLE ABOUT US" title={<>Travel is more<br /><em>than getting there.</em></>} description="We're here for the feeling of discovering somewhere new — and everything that comes with it." image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"/>
    <section className="container story-section"><div className="story-image"><img src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85" alt="Wild landscape and open mountain valley"/></div><div className="story-copy"><span className="eyebrow">WHY WE STARTED</span><h2>For the love of<br /><em>being somewhere.</em></h2><p>TravelVista began with a simple thought: planning a trip should feel like the beginning of an adventure, not a second job.</p><p>We bring inspiring destinations and considered trip ideas together, helping curious travellers spend less time figuring it all out and more time enjoying the journey.</p><Link className="btn btn-dark" to="/destinations">Find your somewhere <ArrowUpRight size={17}/></Link></div></section>
    <section className="values-section"><div className="container"><span className="eyebrow">WHAT WE BELIEVE</span><h2>Good journeys start<br /><em>with good intentions.</em></h2><div className="values-grid"><div><Compass/><h3>Stay curious</h3><p>There's always another street, view or story waiting to be found.</p></div><div><Heart/><h3>Make it meaningful</h3><p>The best memories come from moments that feel personal.</p></div><div><Leaf/><h3>Travel thoughtfully</h3><p>Respect the places you visit and the people who make them special.</p></div><div><Map/><h3>Enjoy the journey</h3><p>Leave room for detours, discoveries and the unexpected.</p></div></div></div></section>
  </>
}