interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Buscar filme..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        w-full
        p-3
        mb-6
        border
        rounded-lg
        shadow-sm
      "
    />
  );
}