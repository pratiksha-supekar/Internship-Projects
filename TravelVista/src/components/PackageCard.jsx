
import React from "react";
import "./PackageCard.css";

function PackageCard({ packageItem, onViewDetails }) {
  return (
    <div className="package-card">
      <div className="package-image-wrapper">
        <img
          src={packageItem.image}
          alt={packageItem.name}
          className="package-image"
        />

        {packageItem.badge && (
          <span className="package-badge">
            {packageItem.badge}
          </span>
        )}
      </div>

      <div className="package-content">
        <p className="package-location">{packageItem.place}</p>

        <h3>{packageItem.name}</h3>

        <p className="package-duration">
          ◷ {packageItem.days}
        </p>

        <div className="package-includes">
          {packageItem.includes.map((item, index) => (
            <span key={index}>✓ {item}</span>
          ))}
        </div>

        <div className="package-card-footer">
          <div>
            <small>Starting from</small>
            <strong>
              ₹{Number(packageItem.price).toLocaleString("en-IN")}
            </strong>
          </div>

          <button
            className="package-details-btn"
            onClick={() => onViewDetails(packageItem)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default PackageCard;
