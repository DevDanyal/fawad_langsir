interface Props {
  tier: 1 | 2 | 3;
}

const labels = {
  1: { text: "Berpatutan", tooltip: "RM 50 – RM 150" },
  2: { text: "Standard", tooltip: "RM 150 – RM 350" },
  3: { text: "Premium", tooltip: "RM 350+" },
};

export default function PriceTier({ tier }: Props) {
  const info = labels[tier];
  return (
    <span
      className="mt-1 inline-flex items-center gap-1 text-sm text-text-muted"
      title={info.tooltip}
    >
      <span className="tracking-wider">{"💰".repeat(tier)}</span>
      <span className="text-xs">{info.text}</span>
    </span>
  );
}
