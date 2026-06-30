import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-primary text-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-secondary">
              Fawad<span className="text-cream">LangsiR</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/80">
              Perkhidmatan langsir profesional di seluruh Kelantan. Kualiti
              terjamin, harga berpatutan.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
              Pautan
            </h4>
            <nav className="flex flex-col gap-2 text-sm text-cream/80">
              <Link href="/portfolio" className="hover:text-secondary transition-colors">Portfolio</Link>
              <Link href="/services" className="hover:text-secondary transition-colors">Perkhidmatan</Link>
              <Link href="/testimonials" className="hover:text-secondary transition-colors">Testimonial</Link>
              <Link href="/contact" className="hover:text-secondary transition-colors">Hubungi</Link>
            </nav>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
              Kawasan Perkhidmatan
            </h4>
            <p className="text-sm leading-relaxed text-cream/80">
              Kota Bharu, Pasir Mas, Tumpat, Pengkalan Chepa, Kubang Kerian,
              Bachok, Pasir Puteh, Machang, Tanah Merah, Kuala Krai
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-cream/20 pt-6 text-center text-xs text-cream/60">
          &copy; {new Date().getFullYear()} FawadLangsiR. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
