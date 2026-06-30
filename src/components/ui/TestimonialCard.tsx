import { Star } from "lucide-react";

interface Props {
  testimonial: {
    id: string;
    name: string;
    location?: string;
    rating: number;
    text: string;
    date?: string;
  };
}

export default function TestimonialCard({ testimonial }: Props) {
  const { name, location, rating, text } = testimonial;

  return (
    <div className="rounded-xl border border-border bg-surface p-6 transition-all hover:shadow-md">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-cream">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-text">{name}</p>
          {location && <p className="text-sm text-text-muted">{location}</p>}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-secondary text-secondary" />
        ))}
      </div>

      <p className="mt-3 leading-relaxed text-text-muted">&ldquo;{text}&rdquo;</p>
    </div>
  );
}
