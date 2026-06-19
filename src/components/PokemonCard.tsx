import Image from "next/image";
import Link from "next/link";
import { PokemonListItem } from "@/app/types/pokemon";

interface Props {
  pokemon: PokemonListItem;
}

export function PokemonCard({ pokemon }: Props) {
  return (
    <Link
      href={`/pokemons/${pokemon.id}`}
      className="rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="relative mb-4 h-48 w-full">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          fill
          className="object-contain"
        />
      </div>

      <h2 className="text-center text-base font-semibold capitalize text-gray-900">
        {pokemon.name}
      </h2>

      <p className="text-center text-sm text-gray-500">#{pokemon.id}</p>
    </Link>
  );
}
