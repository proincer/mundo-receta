type Props = {
  value: string;
  onChange: (text: string) => void; // Función que recibe el texto nuevo
};

// Campo de búsqueda. No guarda el texto: avisa a su padre de cada cambio
export default function SearchBar({ value, onChange }: Props) {
  return (
    <label className="campo campo-busqueda">
      Buscar receta
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Por ejemplo: chicken"
      />
    </label>
  );
}