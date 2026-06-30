"use client";

import { useState } from "react";
import Image from "next/image";
import type { PortfolioItem } from "@/data/portfolio";
import Lightbox from "@/components/ui/Lightbox";

interface Props {
  items: PortfolioItem[];
}

export default function GalleryGrid({ items }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-text-muted">Tiada portfolio untuk kategori ini.</p>
      </div>
    );
  }

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setLightboxIndex(index)}
            className="group relative mb-4 w-full overflow-hidden rounded-lg text-left"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform group-hover:translate-y-0">
              <p className="font-display text-lg font-semibold text-white">
                {item.title}
              </p>
              <p className="text-sm text-white/80">{item.fabricType}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={items}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev === 0 ? items.length - 1 : prev! - 1
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev === items.length - 1 ? 0 : prev! + 1
            )
          }
        />
      )}
    </>
  );
}
