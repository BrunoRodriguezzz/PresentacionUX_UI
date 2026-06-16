interface FilterChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  count?: number;
}

export function FilterChip({ label, isActive, onClick, count }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={`h-[40px] px-[16px] rounded-[12px] whitespace-nowrap text-[14px] font-medium flex items-center gap-[8px] transition-all active:scale-95 ${
        isActive
          ? "bg-primary text-white shadow-sm"
          : "bg-secondary text-foreground hover:bg-muted"
      }`}
    >
      {label}
      {count !== undefined && (
        <span
          className={`min-w-[24px] h-[24px] px-[6px] rounded-full flex items-center justify-center text-[12px] font-semibold ${
            isActive ? "bg-white text-primary" : "bg-primary text-white"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}
