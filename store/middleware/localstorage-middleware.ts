import { Action, Dispatch, MiddlewareAPI } from '@reduxjs/toolkit';
import { RootState } from '..';

export const localStorageMiddleware = (state: MiddlewareAPI) => {
  return (next: Dispatch) => (action: Action) => {
    next(action);
    if (action.type === 'pokemon/toggleFavorite') {
      const { pokemons } = state.getState() as RootState;
      localStorage.setItem('favorites', JSON.stringify(pokemons));
      return;
    }
  };
};
