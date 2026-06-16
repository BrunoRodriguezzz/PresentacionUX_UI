import { Search, X } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
}

export function SearchBar({ placeholder = "Buscar...", onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleClear = () => {
    setQuery("");
    onSearch?.("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  return (
    <div className="relative">
      <div className="absolute left-[16px] top-1/2 -translate-y-1/2 pointer-events-none">
        <Search className="w-[20px] h-[20px] text-muted-foreground" />
      </div>

      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full h-[48px] pl-[48px] pr-[48px] bg-secondary rounded-[12px] text-[15px] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
      />

      {query && (
        <button
          onClick={handleClear}
          className="absolute right-[12px] top-1/2 -translate-y-1/2 w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-muted transition-colors"
        >
          <X className="w-[18px] h-[18px] text-muted-foreground" />
        </button>
      )}
    </div>
  );
}
