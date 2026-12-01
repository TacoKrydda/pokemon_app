import { useEffect, useRef } from "react";
import type { PokemonDetails } from "../types/pokemon";

interface PokemonModalProps {
  pokemon: PokemonDetails | null;
  onClose: () => void;
}

export function PokemonModal({ pokemon, onClose }: PokemonModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (pokemon) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.close();
    }
  }, [pokemon]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const primaryType = pokemon?.types[0]?.type.name || "normal";

  return (
    <dialog
      ref={dialogRef}
      className={`pokemon-modal type-${primaryType}`}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="modal-title"
    >
      {pokemon && (
        <div className="modal-content">
          <header className="modal-header">
            <div>
              <span className="pokemon-id">
                #{String(pokemon.id).padStart(3, "0")}
              </span>
              <h2 id="modal-title">{pokemon.name}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="close-btn"
              aria-label="Stäng detaljvy"
            >
              ✕
            </button>
          </header>

          <figure className="modal-figure">
            <img
              src={pokemon.sprites.other["official-artwork"].front_default}
              alt={`Officiell illustration av ${pokemon.name}`}
            />
          </figure>

          <section aria-label="Grundstatistik">
            <h3>Statistik</h3>
            <dl className="base-stats">
              {pokemon.stats.map((s) => (
                <div key={s.stat.name} className="stat-row">
                  <dt>{s.stat.name}</dt>
                  <dd className="stat-value">{s.base_stat}</dd>
                  <dd className="stat-bar">
                    <progress value={s.base_stat} max={255}>
                      {s.base_stat} av 255
                    </progress>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      )}
    </dialog>
  );
}
