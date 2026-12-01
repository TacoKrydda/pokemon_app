import { useEffect, useState } from "react";
import type { PokemonDetails } from "./types/pokemon";
import { usePokemons } from "./hooks/usePokemons";
import { usePokemonByName } from "./hooks/usePokemonByName";
import { SearchBar } from "./components/SearchBar";
import { PokemonCard } from "./components/PokemonCard";
import { PokemonModal } from "./components/PokemonModal";
import { Pagination } from "./components/Pagination";
import "./styles/main.scss";

const LIMIT = 12;

function getUrlState() {
  const params = new URLSearchParams(window.location.search);
  const pageParam = Number(params.get("page"));
  const page = pageParam > 0 && Number.isInteger(pageParam) ? pageParam : 1;
  const search = params.get("search") ?? "";
  const selectedName = params.get("pokemon");

  return { page, search, selectedName };
}

export default function PokemonApp() {
  const initial = getUrlState();
  const [page, setPage] = useState<number>(initial.page);
  const [search, setSearch] = useState<string>(initial.search);
  const [selectedName, setSelectedName] = useState<string | null>(
    initial.selectedName,
  );

  const { data, isLoading, isError, error, isFetching } = usePokemons(
    page,
    LIMIT,
    search,
  );

  const pokemons = data?.pokemons ?? [];
  const totalCount = data?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / LIMIT);

  const pokemonFromPage = pokemons.find((p) => p.name === selectedName) ?? null;

  const { data: fetchedPokemon } = usePokemonByName(
    pokemonFromPage ? null : selectedName,
  );

  const activePokemon: PokemonDetails | null =
    pokemonFromPage ?? fetchedPokemon ?? null;

  useEffect(() => {
    const handlePopState = () => {
      const state = getUrlState();
      setPage(state.page);
      setSearch(state.search);
      setSelectedName(state.selectedName);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const updateUrl = (
    updates: { page?: number; search?: string; pokemon?: string | null },
    replace = false,
  ) => {
    const url = new URL(window.location.href);

    if (updates.page !== undefined) {
      if (updates.page === 1) url.searchParams.delete("page");
      else url.searchParams.set("page", String(updates.page));
    }

    if (updates.search !== undefined) {
      if (!updates.search) url.searchParams.delete("search");
      else url.searchParams.set("search", updates.search);
    }

    if (updates.pokemon !== undefined) {
      if (!updates.pokemon) url.searchParams.delete("pokemon");
      else url.searchParams.set("pokemon", updates.pokemon);
    }

    if (replace) {
      window.history.replaceState({}, "", url);
    } else {
      window.history.pushState({}, "", url);
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    updateUrl({ page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
    setPage(1);
    updateUrl({ search: newSearch, page: 1 }, true);
  };

  const handleSelectPokemon = (pokemon: PokemonDetails) => {
    setSelectedName(pokemon.name);
    updateUrl({ pokemon: pokemon.name });
  };

  const handleCloseModal = () => {
    setSelectedName(null);
    updateUrl({ pokemon: null });
  };

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="app-wrapper">
      <header className="site-header">
        <h1>Pokémon Explorer</h1>
        <SearchBar value={search} onChange={handleSearchChange} />
      </header>

      <main>
        {isLoading && (
          <p className="status-msg" role="status" aria-live="polite">
            Laddar Pokémon...
          </p>
        )}

        {isError && (
          <p className="status-msg error" role="alert">
            {error instanceof Error ? error.message : "Ett okänt fel uppstod"}
          </p>
        )}

        {!isLoading && !error && (
          <section aria-label="Pokémon-lista" aria-busy={isFetching}>
            {filteredPokemons.length === 0 ? (
              <p className="status-msg" role="status">
                Inga Pokémon på denna sida matchade "{search}".
              </p>
            ) : (
              <ul className={`pokemon-grid ${isFetching ? "is-fetching" : ""}`}>
                {filteredPokemons.map((pokemon) => (
                  <li key={pokemon.id}>
                    <PokemonCard
                      pokemon={pokemon}
                      onSelect={handleSelectPokemon}
                    />
                  </li>
                ))}
              </ul>
            )}

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                isFetching={isFetching}
              />
            )}
          </section>
        )}
      </main>

      <PokemonModal pokemon={activePokemon} onClose={handleCloseModal} />

      <footer className="site-footer">
        <p>
          Data hämtad från{" "}
          <a href="https://pokeapi.co" target="_blank" rel="noreferrer">
            PokéAPI
          </a>
        </p>
      </footer>
    </div>
  );
}
