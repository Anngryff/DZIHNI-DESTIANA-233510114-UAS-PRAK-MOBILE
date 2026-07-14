// Tipe data produk, mengikuti bentuk response dari DummyJSON API.
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CategoryOption {
  slug: string;
  name: string;
}

// Status pengambilan data — dipakai supaya UI selalu jelas:
// sedang memuat, berhasil, atau gagal.
export type FetchStatus = "idle" | "loading" | "success" | "error";
