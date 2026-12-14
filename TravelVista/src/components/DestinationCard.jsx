import { Link } from 'react-router-dom'
import {
  Heart,
  MapPin,
  Star,
  ArrowUpRight,
  Clock3
} from 'lucide-react'

import { useFavorites } from '../context/FavoritesContext'

import '../css/Cards.css';
export default function DestinationCard({ destination }) {
  const { favorites, toggleFavorite } = useFavorites()

  if (!destination) return null

  const saved = favorites.includes(destination.id)

  const price = Number(destination.price || 0).toLocaleString()

  return (
    <article className="destination-card">

      {/* DESTINATION IMAGE */}
      <div className="destination-image">
        <Link
          to={`/destinations/${destination.id}`}
          className="destination-image-link"
          aria-label={`Explore ${destination.name}`}
        >
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            loading="lazy"
          />
        </Link>

        {destination.tag && (
          <span className="image-tag">
            {destination.tag}
          </span>
        )}

        <button
          type="button"
          className={`heart-btn ${saved ? 'saved' : ''}`}
          onClick={() => toggleFavorite(destination.id)}
          aria-label={
            saved
              ? `Remove ${destination.name} from favourites`
              : `Save ${destination.name} to favourites`
          }
          aria-pressed={saved}
        >
          <Heart
            size={18}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>

        <div className="destination-image-bottom">
          <span>
            <MapPin size={13} />
            {destination.country}
          </span>

          <span className="destination-rating">
            <Star size={14} fill="currentColor" />
            {destination.rating || 'New'}
          </span>
        </div>
      </div>

      {/* DESTINATION INFORMATION */}
      <div className="destination-info">

        <div className="destination-card-topline">
          <span className="destination-region">
            {destination.region || 'Explore'}
          </span>

          <span className="destination-duration">
            <Clock3 size={13} />
            {destination.days || 'Flexible'} {destination.days ? 'days' : ''}
          </span>
        </div>

        <h3>
          <Link to={`/destinations/${destination.id}`}>
            {destination.name}
          </Link>
        </h3>

        <p className="destination-description">
          {destination.description
            ? destination.description
            : `Discover the beauty and experiences of ${destination.name}.`}
        </p>

        <div className="card-bottom">
          <div className="destination-price">
            <small>Starting from</small>
            <span>
              <strong>${price}</strong>
              <small> / person</small>
            </span>
          </div>

          <Link
            className="view-details-link"
            to={`/destinations/${destination.id}`}
            aria-label={`View details for ${destination.name}`}
          >
            Explore
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </article>
  )
}