interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <search className="search-container">
      <label htmlFor="pokemon-search" className="sr-only">
        Sök Pokémon efter namn
      </label>
      <input
        id="pokemon-search"
        type="search"
        placeholder="Sök Pokémon (t.ex. pikachu)..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input"
      />
    </search>
  );
}
