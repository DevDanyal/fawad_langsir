import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialHighlight() {
  const featured = testimonials.find((t) => t.featured) || testimonials[0];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Testimonial
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Apa Kata Pelanggan
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-border bg-surface p-8 text-center shadow-sm">
          <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full">
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="mt-4 flex items-center justify-center gap-1">
            {Array.from({ length: featured.rating }).map((_, i) => (
              <Star key={i} size={18} className="fill-secondary text-secondary" />
            ))}
          </div>
          <p className="mt-4 text-lg leading-relaxed italic text-text-muted">
            &ldquo;{featured.text}&rdquo;
          </p>
          <p className="mt-4 font-semibold text-text">{featured.name}</p>
          <p className="text-sm text-text-muted">{featured.location}</p>
        </div>
      </div>
    </section>
  );
}
