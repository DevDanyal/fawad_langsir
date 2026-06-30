import type { RoomCategory } from "@/data/portfolio";

interface Props {
  categories: { value: RoomCategory; label: string }[];
  selected: RoomCategory | "all";
  onSelect: (cat: RoomCategory | "all") => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <button
        onClick={() => onSelect("all")}
        className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          selected === "all"
            ? "bg-primary text-cream"
            : "bg-surface text-text-muted hover:text-primary border border-border"
        }`}
      >
        Semua
      </button>
      {categories.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onSelect(cat.value)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            selected === cat.value
              ? "bg-primary text-cream"
              : "bg-surface text-text-muted hover:text-primary border border-border"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
