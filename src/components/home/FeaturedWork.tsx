import Image from "next/image";
import Link from "next/link";
import { portfolioItems } from "@/data/portfolio";
import { getWhatsAppUrl } from "@/lib/utils";

const featured = portfolioItems.slice(0, 4);

export default function FeaturedWork() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Portfolio
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Hasil Kerja Terkini
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-text-muted">
            Lihat sendiri kualiti kerja Fawad melalui projek-projek terkini.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, i) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-lg ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[280px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform group-hover:translate-y-0">
                <p className="font-display text-lg font-semibold text-white">
                  {item.title}
                </p>
                <p className="text-sm text-white/80">{item.fabricType}</p>
                <a
                  href={getWhatsAppUrl(
                    `Hi Fawad! Saya berminat dengan ${item.title}. Boleh dapatkan sebut harga?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-secondary underline underline-offset-2"
                >
                  Order Sekarang
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-cream"
          >
            Lihat Semua Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
