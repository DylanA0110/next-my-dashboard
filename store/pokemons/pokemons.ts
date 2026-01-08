import { SimplePokemon } from '@/pokemons';
import { createSlice } from '@reduxjs/toolkit';

interface PokemonState {
  favorites: { [key: string]: SimplePokemon };
}

const getInitialState = (): PokemonState => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');

  return favorites;
};
const initialState: PokemonState = {
  favorites: {},
};

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setFavorites: (
      state,
      action: { payload: { [key: string]: SimplePokemon } }
    ) => {
      state.favorites = action.payload;
    },
    toggleFavorite: (state, action: { payload: SimplePokemon }) => {
      const pokemon = action.payload;
      const { id } = pokemon;
      if (!!state.favorites[id]) {
        delete state.favorites[id];
        return;
      } else {
        state.favorites[id] = pokemon;
      }
      //TODO no se debe hacer en Redux
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    },
  },
});

export const { toggleFavorite, setFavorites } = pokemonSlice.actions;

export default pokemonSlice.reducer;
