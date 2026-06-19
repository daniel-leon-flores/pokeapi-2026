"use client";

import { PokemonCard } from "./PokemonCard";
import { PokemonListItem } from "@/app/types/pokemon";

interface Props {
  pokemons: PokemonListItem[];
}

export function PokemonGrid({ pokemons }: Props) {
  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pokémons</h1>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </section>
  );
}
