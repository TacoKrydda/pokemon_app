import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type {
  PaginatedPokemonResult,
  PokemonDetails,
  PokemonListItem,
  PokemonListResponse,
} from "../types/pokemon";

const fetchDetailsList = async (
  items: PokemonListItem[],
): Promise<PokemonDetails[]> => {
  const promises = items.map(async (item) => {
    const res = await fetch(item.url);
    if (!res.ok) throw new Error(`Kunde inte hämta data för ${item.name}`);
    return res.json() as Promise<PokemonDetails>;
  });

  return Promise.all(promises);
};

const fetchAllPokemonNames = async (): Promise<PokemonListItem[]> => {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10000");
  if (!response.ok) throw new Error("Kunde inte hämta sökindex");
  const data: PokemonListResponse = await response.json();
  return data.results;
};

export function usePokemons(page: number, limit = 24, search = "") {
  const trimmedSearch = search.trim().toLowerCase();

  const { data: allNames } = useQuery({
    queryKey: ["all-pokemon-names"],
    queryFn: fetchAllPokemonNames,
    enabled: trimmedSearch.length > 0,
    staleTime: Infinity,
  });

  return useQuery<PaginatedPokemonResult>({
    queryKey: ["pokemons", page, limit, trimmedSearch],
    queryFn: async () => {
      const offset = (page - 1) * limit;

      if (trimmedSearch.length > 0) {
        const list = allNames ?? (await fetchAllPokemonNames());
        const matched = list.filter((p) =>
          p.name.toLowerCase().includes(trimmedSearch),
        );
        const pageSlice = matched.slice(offset, offset + limit);
        const pokemons = await fetchDetailsList(pageSlice);

        return {
          pokemons,
          totalCount: matched.length,
        };
      }

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
      );
      if (!response.ok) throw new Error("Kunde inte hämta Pokémon-listan");

      const data: PokemonListResponse = await response.json();
      const pokemons = await fetchDetailsList(data.results);

      return {
        pokemons,
        totalCount: data.count,
      };
    },
    placeholderData: keepPreviousData,
  });
}
