
import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'

import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import destinationsData from '../data/destinations.json'
import useLocalData from '../hooks/useLocalData'

export default function Destinations() {
  const { data: destinations, loading, error } =
    useLocalData(destinationsData)

  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')

  const regions = [
    'All',
    ...new Set(destinations.map(item => item.region))
  ]

  const filtered = useMemo(() => {
    return destinations.filter(item =>
      (region === 'All' || item.region === region) &&
      `${item.name} ${item.country} ${item.tag}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [destinations, search, region])

  return (
    <>
      <PageHero
        eyebrow="THE WORLD IS YOURS"
        title={<>Find your next<br /><em>favourite place.</em></>}
        description="A little inspiration for wherever your curiosity is taking you."
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=85"
      />

      <section className="section container">

        <div className="listing-toolbar">
          <div>
            <span className="eyebrow">EXPLORE OUR COLLECTION</span>
            <h2>Places to <em>go.</em></h2>
          </div>

          <div className="filters">
            <label className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search a place..."
              />
            </label>

            <label className="select-box">
              <SlidersHorizontal size={16} />
              <select
                value={region}
                onChange={e => setRegion(e.target.value)}
              >
                {regions.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {loading && (
          <div className="empty-state">
            <h3>Loading destinations...</h3>
            <p>Please wait while we load travel information.</p>
          </div>
        )}

        {error && (
          <div className="empty-state">
            <h3>Unable to load destinations.</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="destination-grid">
            {filtered.map(item => (
              <DestinationCard
                key={item.id}
                destination={item}
              />
            ))}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <h3>No places found just yet.</h3>
            <p>Try another search or choose a different region.</p>

            <button
              className="btn btn-dark"
              onClick={() => {
                setSearch('')
                setRegion('All')
              }}
            >
              Clear filters
            </button>
          </div>
        )}

      </section>
    </>
  )
}
