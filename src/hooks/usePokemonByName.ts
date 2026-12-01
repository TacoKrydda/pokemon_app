import { useQuery } from "@tanstack/react-query";
import type { PokemonDetails } from "../types/pokemon";

const fetchPokemonByName = async (name: string): Promise<PokemonDetails> => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`,
  );
  if (!response.ok) {
    throw new Error(`Kunde inte hitta Pokémon "${name}"`);
  }
  return response.json() as Promise<PokemonDetails>;
};

export function usePokemonByName(name: string | null) {
  return useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemonByName(name!),
    enabled: Boolean(name),
  });
}
