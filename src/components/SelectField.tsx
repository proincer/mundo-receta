type Option = {
  value: string; // Valor interno
  label: string; // Texto que ve el usuario
};

type Props = {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
};

// Desplegable reutilizable: sirve para los filtros y para el orden
export default function SelectField({ label, value, options, onChange }: Props) {
  return (
    <label className="campo">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}