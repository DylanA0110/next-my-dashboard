import Image from 'next/image';

type PokemonCardDetailProps = {
  name: string;
  hp: number;
  image: string;
  type: string;
  stage?: string;
  attackName: string;
  attackDescription: string;
  attackDamage: number;
  weakness: string;
  resistance: string;
  retreatCost: number;
};

export default function PokemonCardDetail({
  name,
  hp,
  image,
  type,
  stage = 'Stage 2',
  attackName,
  attackDescription,
  attackDamage,
  weakness,
  resistance,
  retreatCost,
}: PokemonCardDetailProps) {
  return (
    <div className="w-72 sm:w-80 rounded-xl overflow-hidden bg-linear-to-br from-orange-400 via-amber-500 to-rose-500 p-3">
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-lg font-bold text-white">{name}</h2>
        <div className="flex items-center gap-1 text-white font-bold">
          <span>HP</span>
          <span>{hp}</span>
        </div>
      </div>

      {/* Image */}
      <div className="relative aspect-square mb-3 rounded-lg overflow-hidden bg-linear-to-br from-orange-200 to-rose-200">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-4"
          loading="eager"
          priority
        />
      </div>

      {/* Info */}
      <div className="bg-white rounded-lg p-3 space-y-3">
        {/* Type */}
        <div className="flex items-center gap-2">
          <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
            {type}
          </span>
          <span className="text-xs text-neutral-600">{stage}</span>
        </div>

        {/* Attack */}
        <div className="flex items-start gap-2">
          <div>
            <h3 className="font-bold text-sm">{attackName}</h3>
            <p className="text-xs text-neutral-600">{attackDescription}</p>
          </div>
          <span className="font-bold ml-auto">{attackDamage}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs pt-2 border-t border-neutral-200">
          <div>
            <span className="text-neutral-600">Weakness</span>
            <span className="ml-1 bg-blue-500 text-white px-2 py-0.5 rounded-full">
              {weakness}
            </span>
          </div>
          <div>
            <span className="text-neutral-600">Resistance</span>
            <span className="ml-1 bg-neutral-200 px-2 py-0.5 rounded-full">
              {resistance}
            </span>
          </div>
          <div>
            <span className="text-neutral-600">Retreat</span>
            <span className="ml-1 bg-neutral-800 text-white px-2 py-0.5 rounded-full">
              {retreatCost}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-3 text-[10px] text-white/80 text-center italic">
        © Pokémon
      </p>
    </div>
  );
}
