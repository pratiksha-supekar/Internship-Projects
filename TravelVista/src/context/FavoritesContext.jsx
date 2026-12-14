
import React, { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {

    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem("favorites");
        return savedFavorites ? JSON.parse(savedFavorites) : [];
    });

    const toggleFavorite = (id) => {
        setFavorites((previousFavorites) => {
            const updatedFavorites = previousFavorites.includes(id)
                ? previousFavorites.filter((item) => item !== id)
                : [...previousFavorites, id];

            localStorage.setItem(
                "favorites",
                JSON.stringify(updatedFavorites)
            );

            return updatedFavorites;
        });
    };

    const isFavorite = (id) => favorites.includes(id);

    return (
        <FavoritesContext.Provider
            value={{ favorites, toggleFavorite, isFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
