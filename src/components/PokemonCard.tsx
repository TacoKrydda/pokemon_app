import type { PokemonDetails } from "../types/pokemon";

interface PokemonCardProps {
  pokemon: PokemonDetails;
  onSelect: (pokemon: PokemonDetails) => void;
}

export function PokemonCard({ pokemon, onSelect }: PokemonCardProps) {
  const primaryType = pokemon.types[0]?.type.name || "normal";

  return (
    <article className={`pokemon-card type-${primaryType}`}>
      <header className="card-header">
        <span className="pokemon-id" aria-label={`Nummer ${pokemon.id}`}>
          #{String(pokemon.id).padStart(3, "0")}
        </span>
        <h2>
          <button
            type="button"
            className="card-trigger"
            onClick={() => onSelect(pokemon)}
            aria-label={`Visa detaljer för ${pokemon.name}`}
          >
            {pokemon.name}
          </button>
        </h2>
      </header>

      <figure className="pokemon-figure">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={`Officiell illustration av ${pokemon.name}`}
          loading="lazy"
        />
      </figure>

      <ul className="types" aria-label="Pokémon-typer">
        {pokemon.types.map((t) => (
          <li key={t.type.name} className="type-badge">
            {t.type.name}
          </li>
        ))}
      </ul>

      <dl className="stats">
        <div className="stat-item">
          <dt>Höjd</dt>
          <dd>{pokemon.height / 10} m</dd>
        </div>
        <div className="stat-item">
          <dt>Vikt</dt>
          <dd>{pokemon.weight / 10} kg</dd>
        </div>
      </dl>
    </article>
  );
}
