import { Pokemon, PokemonsResponse } from '@/pokemons';
import PokemonCardDetail from '@/pokemons/components/PokemonDetailCard';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';

interface Props {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  const data: PokemonsResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=151s`
  ).then((res) => res.json());
  return data.results.map((pokemon) => ({
    name: pokemon.name,
  }));
}

const getPokemon = async (name: string): Promise<Pokemon> => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`, {
    next: { revalidate: 86400 },
  });

  if (res.status === 404) {
    // Only show Next 404 when PokeAPI says 404
    notFound();
  }

  if (!res.ok) {
    // Let Next show a 500 error instead of 404
    throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);
  }

  return res.json();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const pokemon = await getPokemon(name);
  return {
    title: `Pokemon - ${pokemon.name}`,
    description: `Detalle del pokemon ${pokemon.name}`,
  };
}

export default async function PokemonPage({ params }: Props) {
  const { name } = await params;
  const pokemon = await getPokemon(name);

  const hpStat =
    pokemon.stats.find((stat) => stat.stat.name === 'hp')?.base_stat ??
    pokemon.stats[0]?.base_stat ??
    0;

  const attackStat =
    pokemon.stats.find((stat) => stat.stat.name === 'attack')?.base_stat ??
    pokemon.stats[1]?.base_stat ??
    0;

  const primaryType = pokemon.types[0]?.type.name ?? 'normal';

  const weaknessMap: Record<string, string> = {
    fire: 'water',
    grass: 'fire',
    water: 'electric',
    electric: 'ground',
    ground: 'water',
    rock: 'water',
  };

  const resistanceMap: Record<string, string> = {
    fire: 'grass',
    grass: 'water',
    water: 'fire',
    electric: 'flying',
    flying: 'grass',
  };

  const weakness = weaknessMap[primaryType] ?? 'none';
  const resistance = resistanceMap[primaryType] ?? 'none';
  const retreatCost = Math.max(1, Math.round(pokemon.weight / 100));

  return (
    <>
      <div className="flex">
        <Link href="/dashboard/pokemons" className="m-4">
          <IoArrowBack size={30} className="hover:bg-amber-400" />
        </Link>
      </div>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-5xl  mb-6">
          Detalle del Pokemon <small>Dinámico</small>
        </h1>
        <PokemonCardDetail
          name={pokemon.name}
          hp={hpStat}
          image={
            pokemon.sprites.other?.['official-artwork']?.front_default ??
            pokemon.sprites.front_default
          }
          type={primaryType}
          attackName={pokemon.moves[0]?.move.name ?? 'Basic attack'}
          attackDescription={`Uno de los movimientos iniciales de ${pokemon.name}`}
          attackDamage={attackStat}
          weakness={weakness}
          resistance={resistance}
          retreatCost={retreatCost}
        />
      </div>
    </>
  );
}
