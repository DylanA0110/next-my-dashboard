import { PokemonCard, SimplePokemon } from '@/pokemons';

import Link from 'next/link';

interface Props {
  pokemons: SimplePokemon[];
}

export function PokemonGrid({ pokemons }: Props) {
  return (
    <div className="flex flex-wrap gap-10 items-center justify-center">
      {pokemons.map((pokemon) => (
        <Link key={pokemon.id} href={`/dashboard/pokemon/${pokemon.name}`}>
          <PokemonCard pokemon={pokemon} />
        </Link>
      ))}
    </div>
  );
}
