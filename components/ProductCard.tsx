import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../constants/Colors";
import { Product } from "../types/product";
import { useBounce, useFadeInUp, usePressScale } from "../utils/animations";

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  isWishlisted?: boolean;
  onToggleWishlist?: () => void;
  index?: number;
}

// Kartu produk reusable dipakai di Home dan Wishlist.
// Lebar diatur persentase (flexbox) supaya otomatis menyesuaikan
// di berbagai ukuran layar HP, tanpa nilai piksel tetap.
// Dilengkapi animasi masuk (fade + slide) dan animasi press supaya
// terasa lebih premium.
export default function ProductCard({
  product,
  onPress,
  isWishlisted,
  onToggleWishlist,
  index = 0,
}: ProductCardProps) {
  const finalPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const entrance = useFadeInUp(Math.min(index, 8) * 45);
  const { scale, onPressIn, onPressOut } = usePressScale(0.97);
  const { scale: heartScale, bounce } = useBounce();

  const handleToggleWishlist = () => {
    bounce();
    onToggleWishlist?.();
  };

  return (
    <Animated.View
      style={[
        entrance,
        { transform: [...entrance.transform, { scale }] },
      ]}
    >
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.92}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: product.thumbnail }}
            style={styles.image}
            resizeMode="cover"
          />

          {product.discountPercentage > 0 && (
            <View style={styles.discountRibbon}>
              <Text style={styles.discountRibbonText}>
                -{Math.round(product.discountPercentage)}%
              </Text>
            </View>
          )}

          {product.stock === 0 && (
            <View style={styles.stockOverlay}>
              <Text style={styles.stockOverlayText}>Stok Habis</Text>
            </View>
          )}

          {onToggleWishlist && (
            <TouchableOpacity
              style={styles.wishlistButton}
              onPress={handleToggleWishlist}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                <Ionicons
                  name={isWishlisted ? "heart" : "heart-outline"}
                  size={18}
                  color={isWishlisted ? Colors.danger : Colors.textMuted}
                />
              </Animated.View>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.info}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title} numberOfLines={2}>
            {product.title}
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${finalPrice.toFixed(2)}</Text>
            {product.discountPercentage > 0 && (
              <Text style={styles.oldPrice}>${product.price.toFixed(2)}</Text>
            )}
          </View>

          <View style={styles.ratingRow}>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={11} color={Colors.secondary} />
              <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
            </View>
            <Text style={styles.stockText}>
              {product.stock > 0 ? `Stok ${product.stock}` : "Habis"}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexBasis: "48%",
    flexGrow: 1,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.black,
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: Colors.surfaceMuted,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  discountRibbon: {
    position: "absolute",
    top: 10,
    left: 0,
    backgroundColor: Colors.danger,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  discountRibbonText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: "800",
  },
  stockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15,23,42,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  stockOverlayText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: "700",
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  wishlistButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 7,
    shadowColor: Colors.black,
    shadowOpacity: 0.15,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  info: {
    padding: 11,
  },
  category: {
    fontSize: 10,
    color: Colors.primary,
    textTransform: "capitalize",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text,
    minHeight: 34,
    marginTop: 3,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 6,
    flexWrap: "wrap",
  },
  price: {
    fontSize: 15,
    fontWeight: "800",
    color: Colors.primary,
  },
  oldPrice: {
    fontSize: 11,
    color: Colors.textFaint,
    textDecorationLine: "line-through",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    justifyContent: "space-between",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: Colors.secondarySoft,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.text,
  },
  stockText: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: "600",
  },
});
