import { PokemonGrid } from "@/components/PokemonGrid";
import { getPokemons } from "@/app/lib/pokemons";

export default async function HomePage() {
  const pokemons = await getPokemons(20);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <PokemonGrid pokemons={pokemons} />
      </div>
    </main>
  );
}
