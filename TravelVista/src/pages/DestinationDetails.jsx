
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Heart,
  MapPin,
  Star,
  Wallet,
  Plane,
  Compass
} from 'lucide-react'

import destinationsData from '../data/destinations.json'
import useLocalData from '../hooks/useLocalData'
import { useFavorites } from '../context/FavoritesContext'
import NotFound from './NotFound'

import './DestinationDetails.css'

function DetailSection({ title, children, icon: Icon }) {
  return (
    <section className="destination-detail-section">
      <div className="destination-detail-heading">
        {Icon && <Icon size={19} />}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

export default function DestinationDetails() {
  const { id } = useParams()

  const {
    data: destinations,
    loading,
    error
  } = useLocalData(destinationsData)

  const { favorites, toggleFavorite } = useFavorites()

  if (loading) {
    return (
      <div className="empty-state section container">
        <h3>Loading destination details...</h3>
      </div>
    )
  }

  if (error) {
    return (
      <div className="empty-state section container">
        <h3>Unable to load destination.</h3>
        <p>{error}</p>
      </div>
    )
  }

  const place = destinations.find(item => item.id === id)

  if (!place) return <NotFound />

  const saved = favorites.includes(place.id)

  return (
    <main className="details-page">

      <div
        className="details-cover"
        style={{
          backgroundImage: `linear-gradient(0deg,rgba(9,28,27,.72),rgba(9,28,27,.08)),url(${place.image})`
        }}
      >
        <div className="container details-cover-content">

          <Link to="/destinations" className="back-link">
            <ArrowLeft size={16} /> All destinations
          </Link>

          <span className="eyebrow">{place.tag}</span>
          <h1>{place.name}</h1>

          <div className="detail-meta">
            <span><MapPin size={15} /> {place.country}</span>
            <span><Star size={15} fill="currentColor" /> {place.rating} guest rating</span>
            <span><CalendarDays size={15} /> {place.days} days suggested</span>
          </div>

        </div>
      </div>

      <div className="container destination-detail-layout">

        <div className="destination-detail-main">

          <section className="details-description">
            <span className="eyebrow">A PLACE TO GET LOST IN</span>
            <h2>
              Make room for<br />
              <em>something memorable.</em>
            </h2>
            <p>{place.description}</p>
          </section>

          <DetailSection title="Places worth visiting" icon={Compass}>
            {place.attractions?.length ? (
              <ul className="attraction-list">
                {place.attractions.map(attraction => (
                  <li key={attraction}>{attraction}</li>
                ))}
              </ul>
            ) : (
              <p className="detail-muted">
                Attraction information will be added soon.
              </p>
            )}
          </DetailSection>

          <DetailSection title="Best time to visit" icon={CalendarDays}>
            {place.bestTime ? (
              <p className="detail-copy">{place.bestTime}</p>
            ) : (
              <p className="detail-muted">
                Seasonal information will be added soon.
              </p>
            )}
          </DetailSection>

          <DetailSection title="Travel information" icon={Plane}>
            {place.travelInfo ? (
              <p className="detail-copy">{place.travelInfo}</p>
            ) : (
              <p className="detail-muted">
                Travel information will be added soon.
              </p>
            )}
          </DetailSection>

        </div>

        <aside className="booking-card destination-booking-card">

          <span className="eyebrow">PLAN YOUR ESCAPE</span>

          <span className="price-large">
            ${place.price.toLocaleString()} <small>/ person</small>
          </span>

          <span className="muted">
            Suggested starting price · {place.days} days
          </span>

          <div className="estimated-budget">
            <Wallet size={17} />
            <div>
              <strong>Estimated budget</strong>
              <span>{place.budget || 'Budget details coming soon'}</span>
            </div>
          </div>

          <button
            className="btn btn-dark full-btn"
            onClick={() => toggleFavorite(place.id)}
          >
            <Heart
              size={17}
              fill={saved ? 'currentColor' : 'none'}
            />
            {saved ? 'Saved to favourites' : 'Save this destination'}
          </button>

          <Link className="text-link" to="/contact">
            Ask us about this trip <ArrowUpRight size={16} />
          </Link>

        </aside>
      </div>
    </main>
  )
}
