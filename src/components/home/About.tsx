import Image from "next/image";

export default function About() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/hero.jpg"
              alt="Fawad - Langsir Profesional Kelantan"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
              Tentang Fawad
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold leading-tight text-text sm:text-4xl">
              LangsiR Berkualiti
              <br />
              <span className="text-primary">Untuk Anda</span>
            </h2>
            <p className="mt-4 leading-relaxed text-text-muted">
              Fawad adalah tukang langsir profesional yang berpengalaman di
              Kelantan. Dengan kemahiran dan dedikasi, Fawad menyediakan
              perkhidmatan langsir yang berkualiti tinggi untuk pelanggan di
              seluruh Kelantan.
            </p>
            <p className="mt-3 leading-relaxed text-text-muted">
              Dari Roman Blind hingga Langsir Jepun, setiap tempahan dijahit
              dengan teliti menggunakan bahan berkualiti. Fawad percaya setiap
              rumah layak mendapat langsir yang cantik dan tahan lama.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="rounded-lg bg-cream p-4">
                <p className="font-display text-2xl font-bold text-primary">
                  1000+
                </p>
                <p className="text-xs text-text-muted">Projek Siap</p>
              </div>
              <div className="rounded-lg bg-cream p-4">
                <p className="font-display text-2xl font-bold text-primary">
                  11+
                </p>
                <p className="text-xs text-text-muted">Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
