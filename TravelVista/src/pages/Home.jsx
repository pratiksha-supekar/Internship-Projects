import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Search,
  MapPin,
  ShieldCheck,
  Wallet,
  Plane,
  Compass,
  CalendarDays,
  Star
} from 'lucide-react'

import DestinationCard from '../components/DestinationCard'
import destinations from '../data/destinations.json'
import useLocalData from '../hooks/useLocalData'

import '../css/Home.css'

export default function Home() {
  const { data: places, loading, error } = useLocalData(destinations)
  const [search, setSearch] = useState('')

  const featuredPlaces = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return places
      .filter(place => {
        if (!searchText) return true

        return `${place.name} ${place.country} ${place.region} ${place.tag}`
          .toLowerCase()
          .includes(searchText)
      })
      .slice(0, 6)
  }, [places, search])

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <img
          className="home-hero-image"
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=85"
          alt="Beautiful mountain lake surrounded by nature"
        />

        <div className="home-hero-overlay" />

        <div className="container home-hero-content">
          <span className="home-hero-label">
            <Compass size={15} />
            YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Discover the world.
            <br />
            <em>Collect beautiful moments.</em>
          </h1>

          <p>
            Find inspiring destinations, explore new cultures and
            make your next holiday one to remember.
          </p>

          <div className="home-hero-actions">
            <Link to="/destinations" className="home-primary-btn">
              Explore destinations
              <ArrowRight size={17} />
            </Link>

            <Link to="/about" className="home-secondary-btn">
              Discover TravelVista
            </Link>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-avatars">
              <span>✈</span>
              <span>🌍</span>
              <span>♥</span>
            </div>

            <div>
              <strong>Travel starts with inspiration</strong>
              <small>Explore places worth remembering</small>
            </div>
          </div>
        </div>

        <div className="hero-bottom-note">
          <span>01</span>
          <div />
          <span>EXPLORE MORE</span>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="home-search-wrapper">
        <div className="container">
          <div className="home-search-card">
            <div className="home-search-heading">
              <span className="eyebrow">FIND YOUR NEXT ESCAPE</span>
              <h2>Where do you want to go?</h2>
            </div>

            <div className="home-search-input">
              <Search size={20} />

              <input
                type="text"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search destinations, countries or experiences..."
                aria-label="Search destinations"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="clear-search-btn"
                >
                  Clear
                </button>
              )}

              <Link
                to="/destinations"
                className="home-search-button"
              >
                Explore
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="search-suggestions">
              <span>Popular:</span>
              {['Bali', 'Manali', 'Goa', 'Kashmir'].map(place => (
                <button
                  type="button"
                  key={place}
                  onClick={() => setSearch(place)}
                >
                  {place}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS SECTION */}
      <section className="home-destinations section container">
        <div className="home-section-heading">
          <div>
            <span className="eyebrow">EXPLORE THE EXTRAORDINARY</span>
            <h2>
              Places that make
              <br />
              <em>you feel alive.</em>
            </h2>
            <p>
              From peaceful beaches to beautiful mountains,
              find a destination that matches your travel mood.
            </p>
          </div>

          <Link to="/destinations" className="home-view-all">
            View all destinations
            <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <p className="data-message">Loading destinations...</p>
        ) : error ? (
          <p className="data-message">{error}</p>
        ) : featuredPlaces.length > 0 ? (
          <>
            <div className="destination-grid home-destination-grid">
              {featuredPlaces.map(place => (
                <DestinationCard
                  key={place.id}
                  destination={place}
                />
              ))}
            </div>

            {search && (
              <p className="home-search-result">
                Showing results for <strong>"{search}"</strong>
              </p>
            )}
          </>
        ) : (
          <div className="empty-state">
            <h3>No destinations found.</h3>
            <p>Try searching for another place.</p>

            <button
              className="btn btn-dark"
              onClick={() => setSearch('')}
            >
              Clear search
            </button>
          </div>
        )}
      </section>

      {/* WHY TRAVELVISTA */}
      <section className="home-benefits">
        <div className="container">
          <div className="home-benefits-heading">
            <span className="eyebrow">THE TRAVELVISTA EXPERIENCE</span>
            <h2>
              A little inspiration.
              <br />
              <em>A lot of possibilities.</em>
            </h2>
          </div>

          <div className="home-benefits-grid">
            <article className="home-benefit">
              <span className="benefit-icon">
                <MapPin size={23} />
              </span>
              <h3>Discover destinations</h3>
              <p>
                Explore interesting places and discover
                experiences around the world.
              </p>
            </article>

            <article className="home-benefit">
              <span className="benefit-icon">
                <Wallet size={23} />
              </span>
              <h3>Explore your budget</h3>
              <p>
                Compare starting prices and find travel
                ideas that suit your budget.
              </p>
            </article>

            <article className="home-benefit">
              <span className="benefit-icon">
                <ShieldCheck size={23} />
              </span>
              <h3>Plan with confidence</h3>
              <p>
                Find useful destination information
                to help prepare for your journey.
              </p>
            </article>

            <article className="home-benefit">
              <span className="benefit-icon">
                <CalendarDays size={23} />
              </span>
              <h3>Save your favourites</h3>
              <p>
                Keep your favourite destinations together
                and revisit them whenever you like.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FEATURED TRAVEL BANNER */}
      <section className="home-feature-section container">
        <div className="home-feature-image">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
            alt="Beautiful mountain range"
            loading="lazy"
          />

          <div className="feature-image-label">
            <Plane size={16} />
            YOUR NEXT ADVENTURE
          </div>
        </div>

        <div className="home-feature-content">
          <span className="eyebrow">MAKE IT A JOURNEY TO REMEMBER</span>

          <h2>
            Your next great
            <br />
            adventure is
            <br />
            <em>waiting for you.</em>
          </h2>

          <p>
            Not sure where to begin? Explore our sample travel
            packages and find inspiration for your next getaway.
          </p>

          <Link to="/packages" className="home-primary-btn">
            Explore travel packages
            <ArrowRight size={17} />
          </Link>

          <div className="feature-rating">
            <Star size={17} fill="currentColor" />
            <span>Find a place you'll love exploring</span>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta">
        <div className="container home-cta-content">
          <span className="eyebrow">THE WORLD IS WAITING</span>

          <h2>
            Don't just dream about it.
            <br />
            <em>Go explore it.</em>
          </h2>

          <p>
            Your next favourite destination could be just
            one discovery away.
          </p>

          <Link to="/destinations" className="home-cta-button">
            Start exploring
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  )
}