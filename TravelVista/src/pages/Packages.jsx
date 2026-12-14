
import React, { useMemo, useState } from "react";
import packagesData from "../data/packages.json";
import PackageCard from "../components/PackageCard";
import "./Packages.css";

function Packages() {
  const [priceFilter, setPriceFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const filteredPackages = useMemo(() => {
    let result = [...packagesData];

    // Price filtering in INR
    result = result.filter((item) => {
      const price = Number(item.price);

      if (priceFilter === "under30000") return price < 30000;

      if (priceFilter === "30000to60000") {
        return price >= 30000 && price <= 60000;
      }

      if (priceFilter === "60000to100000") {
        return price > 60000 && price <= 100000;
      }

      if (priceFilter === "above100000") {
        return price > 100000;
      }

      return true;
    });

    // Duration filtering
    result = result.filter((item) => {
      const days = parseInt(item.days, 10);

      if (durationFilter === "short") return days <= 3;
      if (durationFilter === "medium") return days >= 4 && days <= 6;
      if (durationFilter === "long") return days >= 7;

      return true;
    });

    // Price sorting
    if (sortOrder === "lowToHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [priceFilter, durationFilter, sortOrder]);

  const resetFilters = () => {
    setPriceFilter("all");
    setDurationFilter("all");
    setSortOrder("default");
    setSelectedPackage(null);
  };

  const formatINR = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

  return (
    <main className="packages-page">

      <section className="packages-hero">
        <div>
          <p className="packages-eyebrow">TRAVELVISTA EXPERIENCES</p>
          <h1>Find Your Perfect Tour Package</h1>
          <p>
            Explore handpicked trips, compare prices and plan
            your next memorable holiday.
          </p>
        </div>
      </section>

      <section className="packages-section">

        <div className="packages-heading">
          <div>
            <p className="packages-eyebrow">EXPLORE OUR TOURS</p>
            <h2>Popular Tour Packages</h2>
            <p>Choose a trip that matches your budget and schedule.</p>
          </div>

          <span className="package-count">
            {filteredPackages.length} packages
          </span>
        </div>

        <div className="package-filters">

          <div className="filter-control">
            <label>Price Range (INR)</label>
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              <option value="all">All Prices</option>
              <option value="under30000">Below ₹30,000</option>
              <option value="30000to60000">₹30,000 – ₹60,000</option>
              <option value="60000to100000">₹60,001 – ₹1,00,000</option>
              <option value="above100000">Above ₹1,00,000</option>
            </select>
          </div>

          <div className="filter-control">
            <label>Trip Duration</label>
            <select
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
            >
              <option value="all">Any Duration</option>
              <option value="short">Up to 3 Days</option>
              <option value="medium">4–6 Days</option>
              <option value="long">7 Days or More</option>
            </select>
          </div>

          <div className="filter-control">
            <label>Sort By Price</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="lowToHigh">Low to High</option>
              <option value="highToLow">High to Low</option>
            </select>
          </div>

          <button
            className="reset-filters-btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>

        </div>

        {filteredPackages.length > 0 ? (
          <div className="packages-grid">
            {filteredPackages.map((item) => (
              <PackageCard
                key={item.id}
                packageItem={item}
                onViewDetails={setSelectedPackage}
              />
            ))}
          </div>
        ) : (
          <div className="no-packages">
            <h3>No Packages Found</h3>
            <p>Try changing your filters.</p>
            <button onClick={resetFilters}>Clear Filters</button>
          </div>
        )}

        {selectedPackage && (
          <section className="package-detail-section">

            <button
              className="close-details-btn"
              onClick={() => setSelectedPackage(null)}
            >
              ✕ Close
            </button>

            <div className="package-detail-content">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.name}
              />

              <div>
                <p className="packages-eyebrow">PACKAGE DETAILS</p>

                <h2>{selectedPackage.name}</h2>

                <p>{selectedPackage.place}</p>

                <p>
                  <strong>Duration:</strong> {selectedPackage.days}
                </p>

                <p>
                  <strong>Package Price:</strong>{" "}
                  {formatINR(selectedPackage.price)}
                </p>

                <h3>What's Included</h3>

                <ul>
                  {selectedPackage.includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

      </section>
    </main>
  );
}

export default Packages;
