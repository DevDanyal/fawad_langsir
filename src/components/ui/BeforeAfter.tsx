"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface Props {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel = "Sebelum",
  afterLabel = "Selepas",
}: Props) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePosition = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = clientX - rect.left;
      const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setPosition(pct);
    },
    []
  );

  const onMouseDown = () => (dragging.current = true);
  const onMouseUp = () => (dragging.current = false);

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    updatePosition(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-[4/3] max-w-2xl select-none overflow-hidden rounded-lg"
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseUp}
      onTouchStart={onMouseDown}
      onTouchEnd={onMouseUp}
      onTouchMove={onTouchMove}
      role="slider"
      aria-label="Before after comparison"
      aria-valuenow={position}
    >
      <div className="absolute inset-0">
        <Image
          src={beforeSrc}
          alt={beforeLabel}
          fill
          className="object-cover"
          draggable={false}
        />
        <div className="absolute left-3 top-3 rounded bg-black/60 px-2 py-1 text-xs font-medium text-white">
          {beforeLabel}
        </div>
      </div>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <Image
          src={afterSrc}
          alt={afterLabel}
          fill
          className="object-cover"
          draggable={false}
          style={{ objectPosition: `${position - 100}% 0` }}
        />
        <div className="absolute right-3 top-3 rounded bg-primary/80 px-2 py-1 text-xs font-medium text-white">
          {afterLabel}
        </div>
      </div>

      <div
        className="absolute top-0 bottom-0 w-1 cursor-ew-resize bg-white shadow-md"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-text">
            <path
              d="M8 5L3 12L8 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 5L21 12L16 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
