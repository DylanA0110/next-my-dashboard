import { PokemonGrid, PokemonsResponse, SimplePokemon } from '@/pokemons';

const getPokemons = async ({
  limit = 20,
  offset = 0,
}: {
  limit?: number;
  offset?: number;
}): Promise<SimplePokemon[]> => {
  const data: PokemonsResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  ).then((res) => res.json());
  const pokemons: SimplePokemon[] = data.results.map((pokemon) => ({
    id: Number(pokemon.url.split('/').at(-2)!),
    name: pokemon.name,
  }));
  return pokemons;
};

export default async function PokemonPage() {
  const pokemons = await getPokemons({ limit: 151, offset: 0 });
  return (
    <div className="flex flex-col">
      <span className="text-center text-5xl my-2">
        Listado de Pokemones <small className="text-blue-500">Estático</small>
      </span>

      <PokemonGrid pokemons={pokemons} />
    </div>
  );
}
