"use client";

import { useState } from "react";
import type { RoomCategory } from "@/data/portfolio";
import { portfolioItems, categories } from "@/data/portfolio";
import CategoryFilter from "@/components/portfolio/CategoryFilter";
import GalleryGrid from "@/components/portfolio/GalleryGrid";

export default function PortfolioPage() {
  const [selected, setSelected] = useState<RoomCategory | "all">("all");

  const filtered =
    selected === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selected);

  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Portfolio
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Hasil Kerja Fawad
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-text-muted">
            Lihat koleksi langsir yang telah Fawad siapkan untuk pelanggan di
            seluruh Kelantan.
          </p>
        </div>

        <div className="mt-10">
          <CategoryFilter
            categories={categories}
            selected={selected}
            onSelect={setSelected}
          />
        </div>

        <div className="mt-10">
          <GalleryGrid items={filtered} />
        </div>
      </div>
    </div>
  );
}
