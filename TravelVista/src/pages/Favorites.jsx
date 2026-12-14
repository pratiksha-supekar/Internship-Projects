
import React from "react";
import { destinations } from "../data/destinations";
import { useFavorites } from "../context/FavoritesContext";
import DestinationCard from "../components/DestinationCard";
import "../css/Favorites.css";

const Favorites = () => {

    const { favorites } = useFavorites();

    const favoriteDestinations = destinations.filter(
        (destination) => favorites.includes(destination.id)
    );

    return (
        <div className="favorites-page">

            <h1>My Favorite Destinations ❤️</h1>

            <p className="favorites-subtitle">
                Your saved travel destinations
            </p>

            {favoriteDestinations.length === 0 ? (

                <div className="empty-favorites">
                    <h2>❤️ No Favorites Yet!</h2>

                    <p>
                        You haven't added any destinations
                        to your favorites.
                    </p>

                    <a href="/destinations">
                        Explore Destinations
                    </a>
                </div>

            ) : (

                <div className="favorites-grid">

                    {favoriteDestinations.map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}

                </div>

            )}

        </div>
    );
};

export default Favorites;
