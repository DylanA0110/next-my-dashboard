import { PokemonGridFavorites } from '@/pokemons';
import { Metadata } from 'next';
import { IoHeartOutline } from 'react-icons/io5';

const metadata: Metadata = {
  title: 'Pokemones favoritos',
  description: 'Listado de pokemones favoritos',
};

export default async function PokemonFavoritosPage() {
  return (
    <div className="flex flex-col">
      <span className="text-center text-5xl my-2">
        Listado de Pokemones Favoritos
      </span>

      <PokemonGridFavorites />
    </div>
  );
}
