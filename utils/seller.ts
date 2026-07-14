import { Product } from "../types/product";

// DummyJSON tidak menyediakan data penjual sungguhan, jadi kita menurunkan
// data kontak penjual secara *deterministik* dari produk (id, brand, kategori)
// supaya setiap produk konsisten menampilkan "penjual" yang sama setiap kali
// dibuka — bukan acak setiap render.

export interface Seller {
  name: string;
  campus: string;
  whatsapp: string; // format internasional tanpa "+" untuk wa.me
  phoneDisplay: string;
  email: string;
  responseRate: number; // %
  joinedYear: number;
}

const FIRST_NAMES = [
  "Aditya",
  "Bunga",
  "Citra",
  "Dimas",
  "Eka",
  "Farhan",
  "Gita",
  "Hendra",
  "Intan",
  "Joko",
  "Kirana",
  "Lutfi",
  "Maya",
  "Nabila",
  "Oscar",
  "Putri",
  "Rizky",
  "Sari",
  "Taufik",
  "Vina",
];

const CAMPUSES = [
  "Universitas Indonesia",
  "Institut Teknologi Bandung",
  "Universitas Gadjah Mada",
  "Universitas Airlangga",
  "Institut Pertanian Bogor",
  "Universitas Padjadjaran",
  "Universitas Diponegoro",
  "Universitas Brawijaya",
];

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getSellerForProduct(product: Product): Seller {
  const seed = hashString(`${product.id}-${product.brand ?? product.category}`);

  const firstName = FIRST_NAMES[seed % FIRST_NAMES.length];
  const lastInitial = String.fromCharCode(65 + (seed % 26));
  const campus = CAMPUSES[(seed >> 3) % CAMPUSES.length];

  // Nomor dibuat agar terlihat seperti nomor Indonesia yang valid secara format.
  const localNumber = String(6281200000000 + (seed % 89999999)).slice(0, 12);

  const username = `${firstName.toLowerCase()}${(seed % 99) + 1}`;

  return {
    name: `${firstName} ${lastInitial}.`,
    campus,
    whatsapp: localNumber,
    phoneDisplay: `+${localNumber.slice(0, 2)} ${localNumber.slice(
      2,
      5
    )}-${localNumber.slice(5, 9)}-${localNumber.slice(9)}`,
    email: `${username}@kampusmarket.id`,
    responseRate: 85 + (seed % 15),
    joinedYear: 2021 + (seed % 4),
  };
}
