export type RoomCategory = "ruang-tamu" | "bilik-tidur" | "pejabat" | "dapur" | "lain";

export interface PortfolioItem {
  id: string;
  title: string;
  category: RoomCategory;
  categoryLabel: string;
  image: string;
  fabricType?: string;
  room?: string;
  priceTier: 1 | 2 | 3;
  date?: string;
}

export const categories: { value: RoomCategory; label: string }[] = [
  { value: "ruang-tamu", label: "Ruang Tamu" },
  { value: "bilik-tidur", label: "Bilik Tidur" },
  { value: "pejabat", label: "Pejabat" },
  { value: "dapur", label: "Dapur" },
  { value: "lain", label: "Lain-lain" },
];

const imageFiles = [
  "a6de936f-cb02-4ad4-a67d-3d997ae75e0e.jpg",
  "6ca18968-5fc6-4588-8bdf-b371f689ef67.jpg",
  "94699e8f-48d5-4ef2-9c63-7a035b5c1a0b.jpg",
  "a145de32-bb9d-4675-adc7-66139d612f92.jpg",
  "37b6a5b1-75db-4e4e-9709-43b4e9f265dc.jpg",
  "aeec7e82-0414-4bde-bf7f-334b6071d43b.jpg",
  "images.jpg",
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Roman Blind Ruang Tamu",
    category: "ruang-tamu",
    categoryLabel: "Ruang Tamu",
    image: `/images/portfolio/${imageFiles[0]}`,
    fabricType: "Kain Tebal",
    room: "Ruang Tamu",
    priceTier: 2,
    date: "Jun 2026",
  },
  {
    id: "2",
    title: "Langsir Jepun Minimalis",
    category: "bilik-tidur",
    categoryLabel: "Bilik Tidur",
    image: `/images/portfolio/${imageFiles[1]}`,
    fabricType: "Linen",
    room: "Bilik Tidur",
    priceTier: 2,
    date: "Mei 2026",
  },
  {
    id: "3",
    title: "Roller Blind Pejabat",
    category: "pejabat",
    categoryLabel: "Pejabat",
    image: `/images/portfolio/${imageFiles[2]}`,
    fabricType: "Blackout",
    room: "Pejabat",
    priceTier: 1,
    date: "Mei 2026",
  },
  {
    id: "4",
    title: "Langsir Venetian Dapur",
    category: "dapur",
    categoryLabel: "Dapur",
    image: `/images/portfolio/${imageFiles[3]}`,
    fabricType: "Aluminum",
    room: "Dapur",
    priceTier: 1,
    date: "April 2026",
  },
  {
    id: "5",
    title: "Langsir Mewah Ruang Tamu",
    category: "ruang-tamu",
    categoryLabel: "Ruang Tamu",
    image: `/images/portfolio/${imageFiles[4]}`,
    fabricType: "Velvet",
    room: "Ruang Tamu",
    priceTier: 3,
    date: "April 2026",
  },
  {
    id: "6",
    title: "Roman Blind Bilik Tidur",
    category: "bilik-tidur",
    categoryLabel: "Bilik Tidur",
    image: `/images/portfolio/${imageFiles[5]}`,
    fabricType: "Kain Tebal",
    room: "Bilik Tidur",
    priceTier: 2,
    date: "Mac 2026",
  },
  {
    id: "7",
    title: "Langsir Pejabat Eksekutif",
    category: "pejabat",
    categoryLabel: "Pejabat",
    image: `/images/portfolio/${imageFiles[6]}`,
    fabricType: "Blackout",
    room: "Pejabat",
    priceTier: 2,
    date: "Mac 2026",
  },
  {
    id: "8",
    title: "Langsir Raya Khas",
    category: "ruang-tamu",
    categoryLabel: "Ruang Tamu",
    image: `/images/portfolio/${imageFiles[0]}`,
    fabricType: "Songket Inspirasi",
    room: "Ruang Tamu",
    priceTier: 3,
    date: "Februari 2026",
  },
];
