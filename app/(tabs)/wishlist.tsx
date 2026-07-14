import { useRouter } from "expo-router";
import React from "react";
import {
  Animated,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import EmptyState from "../../components/EmptyState";
import ProductCard from "../../components/ProductCard";
import Colors from "../../constants/Colors";
import { useWishlist } from "../../context/WishlistContext";
import { Product } from "../../types/product";
import { useFadeInUp } from "../../utils/animations";

export default function WishlistScreen() {
  const router = useRouter();
  const { items, isWishlisted, toggleWishlist } = useWishlist();
  const entrance = useFadeInUp(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Animated.View style={[styles.header, entrance]}>
        <Text style={styles.title}>Wishlist Saya</Text>
        <Text style={styles.subtitle}>
          {items.length > 0
            ? `${items.length} produk tersimpan`
            : "Belum ada produk yang disimpan"}
        </Text>
      </Animated.View>

      {items.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Wishlist masih kosong"
          description="Tap ikon hati pada produk untuk menyimpannya di sini."
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
      )}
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
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 4,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 100,
  },
});
