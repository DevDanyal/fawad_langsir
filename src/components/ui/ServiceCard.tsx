import Image from "next/image";
import { Check } from "lucide-react";
import type { Service } from "@/data/services";
import PriceTier from "./PriceTier";
import { getWhatsAppUrl } from "@/lib/utils";

interface Props {
  service: Service;
  reverse?: boolean;
}

export default function ServiceCard({ service, reverse }: Props) {
  return (
    <div
      className={`grid items-center gap-8 rounded-xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
        />
      </div>

      <div>
        <h3 className="font-display text-2xl font-bold text-text">
          {service.title}
        </h3>
        <PriceTier tier={service.priceTier} />
        <p className="mt-3 leading-relaxed text-text-muted">
          {service.description}
        </p>

        <ul className="mt-4 space-y-2">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-text-muted">
              <Check size={16} className="mt-0.5 shrink-0 text-secondary" />
              {f}
            </li>
          ))}
        </ul>

        <a
          href={getWhatsAppUrl(
            `Hi Fawad! Saya berminat dengan ${service.title}. Boleh dapatkan sebut harga?`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-primary-dark"
        >
          Order {service.title}
        </a>
      </div>
    </div>
  );
}
