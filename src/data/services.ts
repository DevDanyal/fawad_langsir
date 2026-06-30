export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  priceTier: 1 | 2 | 3;
  features: string[];
}

const imageFiles = [
  "37b6a5b1-75db-4e4e-9709-43b4e9f265dc.jpg",
  "6ca18968-5fc6-4588-8bdf-b371f689ef67.jpg",
  "94699e8f-48d5-4ef2-9c63-7a035b5c1a0b.jpg",
  "a145de32-bb9d-4675-adc7-66139d612f92.jpg",
  "a6de936f-cb02-4ad4-a67d-3d997ae75e0e.jpg",
  "aeec7e82-0414-4bde-bf7f-334b6071d43b.jpg",
  "images.jpg",
];

export const services: Service[] = [
  {
    id: "roman",
    title: "Roman Blind",
    description:
      "LangsiR lipatan kemas yang memberi nampak moden dan elegan. sesuai untuk ruang tamu dan bilik tidur.",
    image: `/images/portfolio/${imageFiles[0]}`,
    priceTier: 2,
    features: [
      "Pelbagai warna dan corak",
      "Kain tebal untuk privasi",
      "Mudah dijaga dan dibersihkan",
      "Ukuran custom mengikut tingkap",
    ],
  },
  {
    id: "roller",
    title: "Roller Blind",
    description:
      "LangsiR praktikal yang ringkas dan berfungsi. sesuai untuk pejabat dan bilik tidur.",
    image: `/images/portfolio/${imageFiles[1]}`,
    priceTier: 1,
    features: [
      "Kain blackout tersedia",
      "Ringan dan mudah digunakan",
      "Reka bentuk minimalis",
      "Pilihan kain biasa atau blackout",
    ],
  },
  {
    id: "jepun",
    title: "LangsiR Jepun",
    description:
      "LangsiR gaya Jepun dengan panel lebar yang nampak bersih dan moden. sesuai untuk bilik tidur dan ruang tamu.",
    image: `/images/portfolio/${imageFiles[2]}`,
    priceTier: 2,
    features: [
      "Panel kain lebar",
      "Nampak lapang dan bersih",
      "Sesuai untuk tingkap besar",
      "Pelbagai jenis kain",
    ],
  },
  {
    id: "venetian",
    title: "Venetian Blind",
    description:
      "LangsiR aluminium atau kayu yang tahan lasak. sesuai untuk dapur dan pejabat.",
    image: `/images/portfolio/${imageFiles[3]}`,
    priceTier: 1,
    features: [
      "Tahan lasak dan tahan lama",
      "Mudah dikawal cahaya",
      "Pilihan aluminium atau kayu",
      "Sesuai untuk kawasan lembap",
    ],
  },
  {
    id: "custom",
    title: "LangsiR Custom",
    description:
      "LangsiR khas mengikut reka bentuk dan ukuran anda. apa saja idea, Fawad boleh buat.",
    image: `/images/portfolio/${imageFiles[4]}`,
    priceTier: 3,
    features: [
      "Reka bentuk eksklusif",
      "Kain import pilihan",
      "Ukuran khas",
      "Konsultasi percuma",
    ],
  },
];
