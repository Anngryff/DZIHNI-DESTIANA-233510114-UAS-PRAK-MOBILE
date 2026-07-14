import { CategoryOption, Product, ProductsResponse } from "../types/product";

const BASE_URL = "https://dummyjson.com";

// Wrapper fetch dengan timeout, supaya request yang menggantung tidak
// membuat UI macet selamanya (ketentuan #7: gagal harus ditangani rapi).
async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Gagal memuat data (status ${response.status})`);
    }
    return response;
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("Koneksi terlalu lama, periksa jaringan internet Anda.");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getProducts(limit = 100): Promise<Product[]> {
  const res = await fetchWithTimeout(`${BASE_URL}/products?limit=${limit}`);
  const data: ProductsResponse = await res.json();
  return data.products;
}

export async function getProductById(id: number | string): Promise<Product> {
  const res = await fetchWithTimeout(`${BASE_URL}/products/${id}`);
  const data: Product = await res.json();
  return data;
}

export async function searchProducts(query: string): Promise<Product[]> {
  const res = await fetchWithTimeout(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
  );
  const data: ProductsResponse = await res.json();
  return data.products;
}

export async function getCategories(): Promise<CategoryOption[]> {
  const res = await fetchWithTimeout(`${BASE_URL}/products/categories`);
  const data = await res.json();
  // DummyJSON mengembalikan array of { slug, name, url }
  return (data as any[]).map((c) => ({ slug: c.slug, name: c.name }));
}

// Simulasi login memakai endpoint auth DummyJSON.
// Gunakan user bawaan DummyJSON, misalnya username: "emilys", password: "emilyspass"
export async function loginRequest(username: string, password: string) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!res.ok) {
    throw new Error("Username atau password salah.");
  }
  return res.json();
}
