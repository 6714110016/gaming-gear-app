import React, { createContext, useState } from 'react';

export const FavoritesContext = createContext({
  ids: [],
  addFavorite: (id) => {},
  removeFavorite: (id) => {},
});

export function FavoritesContextProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);

  function addFavorite(id) {
    setFavoriteIds((current) => [...current, id]);
  }

  function removeFavorite(id) {
    setFavoriteIds((current) => current.filter((prodId) => prodId !== id));
  }

  return (
    <FavoritesContext.Provider value={{ ids: favoriteIds, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}