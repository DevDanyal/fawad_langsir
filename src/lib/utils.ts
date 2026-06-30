export const WA_NUMBER = "60139955362";

export function getWhatsAppUrl(message?: string) {
  const text = message
    ? encodeURIComponent(message)
    : encodeURIComponent(
        "Hi Fawad! Saya berminat dengan langsir. Boleh dapatkan sebut harga?"
      );
  return `https://wa.me/${WA_NUMBER}?text=${text}`;
}

export function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export const kelantanDistricts = [
  "Kota Bharu",
  "Pasir Mas",
  "Tumpat",
  "Pengkalan Chepa",
  "Kubang Kerian",
  "Bachok",
  "Pasir Puteh",
  "Machang",
  "Tanah Merah",
  "Kuala Krai",
];
