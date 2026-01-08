'use client';
import { Provider } from 'react-redux';
import { store } from './index';
import { useEffect } from 'react';
import { setFavorites } from './pokemons/pokemons';

interface Props {
  children: React.ReactNode;
}

const Providers = ({ children }: Props) => {
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');
    store.dispatch(setFavorites(favorites));
  }, []);
  return <Provider store={store}>{children}</Provider>;
};

export default Providers;
