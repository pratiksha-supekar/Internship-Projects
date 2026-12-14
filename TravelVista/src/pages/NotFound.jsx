import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

export default function NotFound() {
  return <main className="not-found"><span className="not-found-number">404</span><span className="eyebrow">A LITTLE OFF THE MAP</span><h1>Looks like this<br /><em>isn't the way.</em></h1><p>The page you're looking for may have wandered somewhere else.</p><Link className="btn btn-dark" to="/"><ArrowLeft size={17}/> Back to home</Link><span className="not-found-compass"><Compass size={100}/></span></main>
}