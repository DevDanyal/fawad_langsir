export interface Testimonial {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  text: string;
  featured?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Siti Aisyah",
    location: "Kota Bharu",
    image: "/images/testimonials/placeholder-1.svg",
    rating: 5,
    text: "Fawad buat langsir rumah saya. Kerja sangat kemas dan cepat. Saya puas hati!",
    featured: true,
  },
  {
    id: "2",
    name: "Ahmad Rizal",
    location: "Pasir Mas",
    image: "/images/testimonials/placeholder-2.svg",
    rating: 5,
    text: "Harga berpatutan dan kualiti terbaik. Sudah recommend kat kawan-kawan.",
    featured: false,
  },
  {
    id: "3",
    name: "Nurul Fatihah",
    location: "Tumpat",
    image: "/images/testimonials/placeholder-3.svg",
    rating: 5,
    text: "Langsir roman blind untuk bilik tidur. Cantik sangat! Terima kasih Fawad.",
    featured: false,
  },
  {
    id: "4",
    name: "Mohd Faiz",
    location: "Pengkalan Chepa",
    image: "/images/testimonials/placeholder-4.svg",
    rating: 4,
    text: "Kerja bagus. Sampai tepat pada masa. Akan order lagi untuk pejabat.",
    featured: false,
  },
];
