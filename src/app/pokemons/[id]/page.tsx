import Image from "next/image";
import Link from "next/link";
import { getPokemonById } from "@/app/lib/pokemons";

interface Props {
  params: {
    id: string;
  };
}

export default async function PokemonDetailPage({ params }: Readonly<Props>) {
  const { id } = await params;
  const pokemon = await getPokemonById(id);

  const image =
    pokemon.sprites.other["official-artwork"].front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="mb-6 inline-block text-sm text-gray-600">
          ← Volver a pokémons
        </Link>

        <section className="grid gap-8 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2">
          <div className="relative h-80 w-full">
            <Image
              src={image}
              alt={pokemon.name}
              fill
              className="object-contain"
            />
          </div>

          <div>
            <h1 className="mb-2 text-3xl font-bold capitalize text-gray-900">
              {pokemon.name}
            </h1>

            <p className="mb-4 text-sm text-gray-500">#{pokemon.id}</p>

            <div className="mb-4 flex flex-wrap gap-2">
              {pokemon.types.map((type) => (
                <span
                  key={type.type.name}
                  className="rounded-full bg-blue-100 px-3 py-1 text-sm capitalize text-blue-700"
                >
                  {type.type.name}
                </span>
              ))}
            </div>

            <div className="mb-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-gray-100 p-3">
                <p className="text-xs text-gray-600">Altura</p>
                <p className="text-lg font-semibold text-gray-900">
                  {(pokemon.height / 10).toFixed(1)} m
                </p>
              </div>

              <div className="rounded-lg bg-gray-100 p-3">
                <p className="text-xs text-gray-600">Peso</p>
                <p className="text-lg font-semibold text-gray-900">
                  {(pokemon.weight / 10).toFixed(1)} kg
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="mb-3 font-semibold text-gray-900">Habilidades</h3>
              <ul className="space-y-2">
                {pokemon.abilities.map((ability) => (
                  <li
                    key={ability.ability.name}
                    className="text-sm capitalize text-gray-700"
                  >
                    • {ability.ability.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-semibold text-gray-900">Estadísticas</h3>
              <div className="space-y-2">
                {pokemon.stats.map((stat) => (
                  <div key={stat.stat.name}>
                    <div className="flex items-center justify-between">
                      <p className="text-sm capitalize text-gray-700">
                        {stat.stat.name}
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {stat.base_stat}
                      </p>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{
                          width: `${Math.min((stat.base_stat / 255) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
