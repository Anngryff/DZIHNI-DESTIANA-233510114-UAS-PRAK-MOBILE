import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  Animated,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Button from "../../components/Button";
import ContactSellerModal from "../../components/ContactSellerModal";
import EmptyState from "../../components/EmptyState";
import Loading from "../../components/Loading";
import Colors from "../../constants/Colors";
import { useWishlist } from "../../context/WishlistContext";
import { getProductById } from "../../services/api";
import { FetchStatus, Product } from "../../types/product";
import { useBounce, useFadeInUp } from "../../utils/animations";
import { getSellerForProduct } from "../../utils/seller";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<FetchStatus>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [contactVisible, setContactVisible] = useState(false);

  const { scale: heartScale, bounce } = useBounce();
  const entrance = useFadeInUp(0);

  const load = async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const data = await getProductById(id);
      setProduct(data);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal memuat detail produk."
      );
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const seller = useMemo(() => (product ? getSellerForProduct(product) : null), [
    product,
  ]);

  if (status === "loading") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <TopBar onBack={() => router.back()} title="Detail Produk" />
        <Loading message="Memuat detail produk..." />
      </SafeAreaView>
    );
  }

  if (status === "error" || !product || !seller) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <TopBar onBack={() => router.back()} title="Detail Produk" />
        <EmptyState
          icon="cloud-offline-outline"
          title="Gagal memuat produk"
          description={errorMessage}
          actionLabel="Coba Lagi"
          onAction={load}
        />
      </SafeAreaView>
    );
  }

  const finalPrice =
    product.price - (product.price * product.discountPercentage) / 100;
  const wishlisted = isWishlisted(product.id);

  const handleToggleWishlist = () => {
    bounce();
    toggleWishlist(product);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopBar onBack={() => router.back()} title="Detail Produk" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View style={entrance}>
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: product.thumbnail }}
              style={styles.mainImage}
              resizeMode="cover"
            />
            {product.discountPercentage > 0 && (
              <View style={styles.discountRibbon}>
                <Text style={styles.discountRibbonText}>
                  -{Math.round(product.discountPercentage)}% OFF
                </Text>
              </View>
            )}
          </View>

          {product.images.length > 1 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.thumbRow}
              contentContainerStyle={{ gap: 8 }}
            >
              {product.images.map((img, idx) => (
                <Image key={idx} source={{ uri: img }} style={styles.thumb} />
              ))}
            </ScrollView>
          )}

          <View style={styles.content}>
            <View style={styles.titleRow}>
              <View style={styles.categoryBadge}>
                <Text style={styles.category}>{product.category}</Text>
              </View>
              <TouchableOpacity
                onPress={handleToggleWishlist}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                style={styles.heartButton}
              >
                <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                  <Ionicons
                    name={wishlisted ? "heart" : "heart-outline"}
                    size={22}
                    color={wishlisted ? Colors.danger : Colors.textMuted}
                  />
                </Animated.View>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>{product.title}</Text>

            <View style={styles.priceRow}>
              <Text style={styles.price}>${finalPrice.toFixed(2)}</Text>
              {product.discountPercentage > 0 && (
                <>
                  <Text style={styles.oldPrice}>
                    ${product.price.toFixed(2)}
                  </Text>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>
                      -{Math.round(product.discountPercentage)}%
                    </Text>
                  </View>
                </>
              )}
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Ionicons name="star" size={16} color={Colors.secondary} />
                <Text style={styles.metaText}>{product.rating.toFixed(1)} rating</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="cube-outline" size={16} color={Colors.textMuted} />
                <Text style={styles.metaText}>
                  {product.stock > 0 ? `${product.stock} stok tersedia` : "Stok habis"}
                </Text>
              </View>
            </View>

            {!!product.brand && (
              <Text style={styles.brand}>Brand: {product.brand}</Text>
            )}

            <View style={styles.sellerCard}>
              <View style={styles.sellerAvatar}>
                <Text style={styles.sellerAvatarText}>
                  {seller.name.charAt(0)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sellerName}>{seller.name}</Text>
                <Text style={styles.sellerCampus}>{seller.campus}</Text>
              </View>
              <View style={styles.sellerResponseBadge}>
                <Ionicons name="flash" size={11} color={Colors.success} />
                <Text style={styles.sellerResponseText}>
                  {seller.responseRate}%
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Deskripsi</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
        </Animated.View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={product.stock > 0 ? "Hubungi Penjual" : "Stok Habis"}
          disabled={product.stock === 0}
          icon={
            product.stock > 0 ? (
              <Ionicons name="chatbubble-ellipses" size={18} color={Colors.white} />
            ) : undefined
          }
          onPress={() => setContactVisible(true)}
        />
      </View>

      <ContactSellerModal
        visible={contactVisible}
        onClose={() => setContactVisible(false)}
        product={product}
        seller={seller}
      />
    </SafeAreaView>
  );
}

function TopBar({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity
        onPress={onBack}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        style={styles.topBarButton}
      >
        <Ionicons name="arrow-back" size={20} color={Colors.text} />
      </TouchableOpacity>
      <Text style={styles.topBarTitle}>{title}</Text>
      <View style={{ width: 34 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  topBarButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: Colors.surfaceMuted,
  },
  mainImage: {
    width: "100%",
    height: "100%",
  },
  discountRibbon: {
    position: "absolute",
    top: 16,
    left: 0,
    backgroundColor: Colors.danger,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  discountRibbonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: "800",
  },
  thumbRow: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  content: {
    padding: 16,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categoryBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  category: {
    fontSize: 12,
    color: Colors.primary,
    textTransform: "capitalize",
    fontWeight: "700",
  },
  heartButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 21,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 12,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
    flexWrap: "wrap",
  },
  price: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.primary,
  },
  oldPrice: {
    fontSize: 14,
    color: Colors.textFaint,
    textDecorationLine: "line-through",
  },
  discountBadge: {
    backgroundColor: Colors.danger,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  discountText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    gap: 16,
    marginTop: 14,
    flexWrap: "wrap",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  brand: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 10,
  },
  sellerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 16,
    padding: 14,
    marginTop: 18,
  },
  sellerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  sellerAvatarText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  sellerName: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
  },
  sellerCampus: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  sellerResponseBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
  },
  sellerResponseText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.success,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
    marginTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 21,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
});
