import { Pokemon, PokemonListItem } from "../types/pokemon";

const API_URL = "https://pokeapi.co/api/v2";

export async function getPokemons(limit = 20, offset = 0): Promise<PokemonListItem[]> {
  const res = await fetch(
    `${API_URL}/pokemon?limit=${limit}&offset=${offset}`,
    { cache: "force-cache" }
  );

  if (!res.ok) {
    throw new Error("Error al obtener pokémons");
  }

  const data = await res.json();

  const pokemonList = data.results.map((pokemon: { name: string; url: string }) => {
    const id = pokemon.url.split("/").filter(Boolean).pop();
    return {
      name: pokemon.name,
      url: pokemon.url,
      id: parseInt(id as string),
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });

  return pokemonList;
}

export async function getPokemonById(id: string): Promise<Pokemon> {
  const res = await fetch(`${API_URL}/pokemon/${id}`, {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error("Error al obtener el pokémon");
  }

  return res.json();
}
