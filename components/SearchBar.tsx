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
        mx-auto
        mb-8
        block
        w-full
        max-w-md
        p-3
        border
        border-gray-700
        rounded-lg
        shadow-sm
        bg-gray-900
        text-white
        placeholder:text-gray-300
        focus:border-white
        focus:outline-none
        focus:ring-2
        focus:ring-white/30
      "
    />
  );
}
