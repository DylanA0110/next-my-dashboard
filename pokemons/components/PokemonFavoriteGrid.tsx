'use client';
import { useSelector } from 'react-redux';
import { PokemonGrid } from './PokemonGrid';
import { RootState } from '@/store';
import { IoHeartOutline } from 'react-icons/io5';
import { createSelector } from '@reduxjs/toolkit';

const selectFavoritePokemons = createSelector(
  (state: RootState) => state.pokemons.favorites,
  (favorites) => Object.values(favorites)
);

const PokemonFavoriteGrid = () => {
  const favoritePokemons = useSelector(selectFavoritePokemons);

  return (
    <>
      {favoritePokemons.length === 0 && <NoFavorites />}
      <PokemonGrid pokemons={favoritePokemons} />
    </>
  );
};

export default PokemonFavoriteGrid;

export const NoFavorites = () => {
  return (
    <div className="flex flex-col h-[50vh] justify-center items-center">
      <IoHeartOutline size={100} className="text-red-500" />
      <span>No hay pokemones favoritos agregados.</span>
    </div>
  );
};
