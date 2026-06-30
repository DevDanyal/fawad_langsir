import { services } from "@/data/services";
import ServiceCard from "@/components/ui/ServiceCard";
import BeforeAfter from "@/components/ui/BeforeAfter";

export default function ServicesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Perkhidmatan
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Apa Yang Fawad Tawarkan
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-text-muted">
            Dari Roman Blind hingga langsir custom, Fawad menyediakan pelbagai
            jenis langsir untuk rumah dan pejabat anda.
          </p>
        </div>

        <div className="mt-16 space-y-10">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} reverse={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
            Sebelum & Selepas
            </h2>
            <p className="mt-2 text-text-muted">
              Lihat perbezaan sebelum dan selepas dipasang langsir oleh Fawad.
            </p>
          </div>
          <div className="mt-8">
            <BeforeAfter
              beforeSrc="/images/before-after-before.jpg"
              afterSrc="/images/before-after-after.jpg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
