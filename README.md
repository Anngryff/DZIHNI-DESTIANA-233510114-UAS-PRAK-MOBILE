# KampusMarket 🎓

Aplikasi MVP marketplace jual-beli barang bekas mahasiswa, dibuat dengan
**React Native + Expo Router (TypeScript)** untuk UAS Praktikum Pemrograman
Mobile.

## Cara Menjalankan

```bash
npm install
npx expo start
```

Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk
Android emulator / `i` untuk iOS simulator.

## Akun Demo

Login memakai API simulasi dari [DummyJSON](https://dummyjson.com/docs/auth):

- **Username:** `emilys`
- **Password:** `emilyspass`

Atau buat akun baru lewat halaman **Daftar** (disimpan secara lokal di
perangkat menggunakan AsyncStorage, karena DummyJSON tidak menyediakan
endpoint registrasi sungguhan).

## Ketentuan Wajib yang Diimplementasikan

| # | Aspek | Implementasi |
|---|-------|---------------|
| 1 | **Layout (Flexbox)** | 3 halaman utama: Login (`app/(auth)/login.tsx`), Katalog Produk (`app/(tabs)/index.tsx`), Detail Produk (`app/product/[id].tsx`). Semua layout memakai Flexbox (`flexBasis`, `flexWrap`, `flexGrow`) agar otomatis menyesuaikan ukuran layar. |
| 2 | **Komponen** | 7 komponen reusable di `components/`: `Button`, `Input`, `ProductCard`, `SearchBar`, `CategoryFilter`, `Loading`, `EmptyState`. |
| 3 | **Lists** | `FlatList` 2 kolom untuk daftar produk di Home & Wishlist (`app/(tabs)/index.tsx`, `app/(tabs)/wishlist.tsx`). |
| 4 | **State & Hooks** | `hooks/useProducts.ts` — pencarian dengan **debounce 350ms** + filter kategori dengan `useMemo`, supaya UI tetap responsif meski data banyak. |
| 5 | **Form** | Halaman Login & Register (`app/(auth)/`) dengan validasi lengkap: nama tidak boleh kosong, format email (regex), panjang password minimal 6 karakter, konfirmasi password. |
| 6 | **Navigasi** | Bottom tab (`app/(tabs)/_layout.tsx`): Home, Wishlist, Profil. Proteksi rute di `app/_layout.tsx` (`RouteGuard`) — pengguna wajib login sebelum mengakses tab manapun atau detail produk. |
| 7 | **API** | `services/api.ts` mengambil data dari **DummyJSON** (`/products`, `/products/search`, `/products/categories`, `/auth/login`). Status `loading` / `success` / `error` ditangani eksplisit di setiap halaman menggunakan komponen `Loading` dan `EmptyState`, dengan timeout & try-catch agar aplikasi tidak crash saat gagal fetch. |

## Struktur Proyek

```
KampusMarket/
├── app/
│   ├── (auth)/        # login.tsx, register.tsx
│   ├── (tabs)/         # index.tsx, wishlist.tsx, profile.tsx
│   ├── product/[id].tsx
│   ├── _layout.tsx     # RouteGuard + Providers
│   └── +not-found.tsx
├── components/         # 7 komponen reusable
├── services/api.ts     # Networking layer ke DummyJSON
├── hooks/useProducts.ts
├── context/             # AuthContext, WishlistContext
├── types/product.ts
└── constants/Colors.ts
```

## Sumber Data

API publik [DummyJSON](https://dummyjson.com/products) — tidak memerlukan
backend sendiri.
