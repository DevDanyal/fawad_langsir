import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

export default function ServicesSnapshot() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Perkhidmatan
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Apa Yang Fawad Tawarkan
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s) => (
            <Link
              key={s.id}
              href="/services"
              className="group rounded-lg border border-border bg-cream p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative mx-auto mb-4 aspect-square w-20 overflow-hidden rounded-full">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-display text-lg font-semibold text-text">
                {s.title}
              </h3>
              <p className="mt-1 text-xs text-text-muted">
                {"💰".repeat(s.priceTier)}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-primary-dark"
          >
            Lihat Detail Perkhidmatan <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
