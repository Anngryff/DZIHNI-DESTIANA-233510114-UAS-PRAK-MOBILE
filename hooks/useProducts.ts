import { useCallback, useEffect, useMemo, useState } from "react";
import { getCategories, getProducts } from "../services/api";
import { CategoryOption, FetchStatus, Product } from "../types/product";

/**
 * Hook ini mengurus:
 * - Pengambilan seluruh produk dari API (dengan status loading/success/error)
 * - Pencarian berdasarkan kata kunci (di-debounce agar tidak lag saat mengetik)
 * - Filter berdasarkan kategori
 *
 * Filtering dilakukan di sisi client (useMemo) supaya perpindahan
 * kategori/pencarian terasa instan tanpa harus fetch ulang tiap ketikan.
 */
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [status, setStatus] = useState<FetchStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const loadProducts = useCallback(async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const [productList, categoryList] = await Promise.all([
        getProducts(100),
        getCategories(),
      ]);
      setProducts(productList);
      setCategories(categoryList);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Terjadi kesalahan tak terduga."
      );
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Debounce: tunggu 350ms setelah user berhenti mengetik
  // sebelum benar-benar memfilter, supaya tidak lag di setiap keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim().toLowerCase());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery =
        debouncedQuery.length === 0 ||
        p.title.toLowerCase().includes(debouncedQuery) ||
        p.category.toLowerCase().includes(debouncedQuery);
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [products, debouncedQuery, selectedCategory]);

  return {
    products: filteredProducts,
    categories,
    status,
    errorMessage,
    searchInput,
    setSearchInput,
    selectedCategory,
    setSelectedCategory,
    refresh: loadProducts,
  };
}
