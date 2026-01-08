'use client';
import Image from 'next/image';
import { SimplePokemon } from '@/pokemons';
import { IoHeart } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { toggleFavorite } from '@/store/pokemons/pokemons';

interface Props {
  pokemon: SimplePokemon;
}

export default function PokemonCard({ pokemon }: Props) {
  const isFavorite = useSelector(
    (state: RootState) => !!state.pokemons.favorites[pokemon.id]
  );
  const dispatch = useDispatch();

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(pokemon));
  };

  return (
    <div className="w-137.5 rounded-[30px] shadow-2xl hover:shadow-xl transition duration-300 cursor-pointer">
      <div className="relative gold max-w-125 rounded-[30px] border-24 border-yellow-500 bg-[url('https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/f144fa15-4001-4f05-83d9-73ad837f6bc4/d4wcj31-53a8338d-c2b1-4a00-ad15-aaa314cb9f6b.png')] bg-cover mx-auto">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggleFavorite();
          }}
          className="absolute -top-4 -right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-md shadow-sm hover:scale-110 transition-all"
        >
          <IoHeart
            size={24}
            className={isFavorite ? 'text-red-500' : 'text-gray-400'}
          />
        </button>
        <div className="px-6 py-3">
          <div className="flex justify-between border-t-2 border-yellow-500">
            <p className="text-4xl font-bold capitalize">{pokemon.name}</p>
            <p className="text-red-600 text-4xl font-semibold">HP 80</p>
          </div>

          <div className="mt-4 flex justify-center">
            <div className="relative h-100 w-100">
              <Image
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
                alt={pokemon.name}
                fill
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <p className="bg-yellow-500 text-center italic font-semibold my-4 py-1">
            Pokémon #{pokemon.id}
          </p>

          <div className="border-t-2 border-black mt-4 pt-2">
            <p className="text-lg font-bold">Fire Blast</p>
            <p className="text-sm">
              Discard 1 Energy card attached to use this attack.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
