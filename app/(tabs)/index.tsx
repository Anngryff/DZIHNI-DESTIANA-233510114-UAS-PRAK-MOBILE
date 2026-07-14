import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Animated,
  FlatList,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import CategoryFilter from "../../components/CategoryFilter";
import EmptyState from "../../components/EmptyState";
import ProductCard from "../../components/ProductCard";
import ProductGridSkeleton from "../../components/ProductGridSkeleton";
import SearchBar from "../../components/SearchBar";
import Colors from "../../constants/Colors";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";
import { useProducts } from "../../hooks/useProducts";
import { Product } from "../../types/product";
import { useFadeInUp } from "../../utils/animations";

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const {
    products,
    categories,
    status,
    errorMessage,
    searchInput,
    setSearchInput,
    selectedCategory,
    setSelectedCategory,
    refresh,
  } = useProducts();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const headerEntrance = useFadeInUp(0);

  const renderContent = () => {
    // Ketentuan #7: status pengambilan data harus jelas -> loading / success / error.
    if (status === "loading") {
      return (
        <ScrollView showsVerticalScrollIndicator={false}>
          <ProductGridSkeleton count={6} />
        </ScrollView>
      );
    }

    if (status === "error") {
      return (
        <EmptyState
          icon="cloud-offline-outline"
          title="Gagal memuat produk"
          description={errorMessage || "Periksa koneksi internet Anda."}
          actionLabel="Coba Lagi"
          onAction={refresh}
        />
      );
    }

    if (products.length === 0) {
      return (
        <EmptyState
          icon="search-outline"
          title="Produk tidak ditemukan"
          description="Coba ubah kata kunci atau kategori pencarian."
        />
      );
    }

    return (
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={refresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        renderItem={({ item, index }: { item: Product; index: number }) => (
          <ProductCard
            product={item}
            index={index}
            onPress={() => router.push(`/product/${item.id}`)}
            isWishlisted={isWishlisted(item.id)}
            onToggleWishlist={() => toggleWishlist(item)}
          />
        )}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Animated.View style={[styles.header, headerEntrance]}>
        <View style={styles.heroBanner}>
          <View style={styles.heroCircleA} />
          <View style={styles.heroCircleB} />

          <View style={styles.heroTopRow}>
            <View>
              <Text style={styles.heroGreeting}>
                Halo{user?.firstName ? `, ${user.firstName}` : ""} 👋
              </Text>
              <Text style={styles.title}>Katalog Produk</Text>
            </View>
            <View style={styles.heroBadge}>
              <Ionicons name="school" size={16} color={Colors.white} />
            </View>
          </View>

          <Text style={styles.subtitle}>
            Temukan barang bekas berkualitas dari sesama mahasiswa
          </Text>
        </View>

        <View style={styles.searchWrapper}>
          <SearchBar value={searchInput} onChangeText={setSearchInput} />
        </View>

        {status === "success" && categories.length > 0 && (
          <View style={styles.filterWrapper}>
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </View>
        )}
      </Animated.View>

      <View style={styles.body}>{renderContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  heroBanner: {
    backgroundColor: Colors.primary,
    borderRadius: 22,
    padding: 18,
    overflow: "hidden",
  },
  heroCircleA: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.08)",
    top: -40,
    right: -20,
  },
  heroCircleB: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.08)",
    bottom: -30,
    left: 40,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  heroGreeting: {
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    fontWeight: "600",
  },
  heroBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.white,
    marginTop: 2,
  },
  subtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    marginTop: 8,
  },
  searchWrapper: {
    marginTop: 14,
  },
  filterWrapper: {
    marginTop: 12,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: "space-between",
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 100,
  },
});
