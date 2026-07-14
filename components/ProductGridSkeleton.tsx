import React from "react";
import { Animated, StyleSheet, View } from "react-native";
import Colors from "../constants/Colors";
import { usePulse } from "../utils/animations";

// Skeleton kartu produk — dipakai saat status = "loading" supaya pengguna
// melihat "bentuk" konten yang akan muncul (mirip Shopee/Tokopedia),
// jauh lebih profesional dibanding spinner polos di tengah layar kosong.
function SkeletonCard() {
  const opacity = usePulse(0.45, 1, 850);
  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <View style={styles.image} />
      <View style={styles.line} />
      <View style={[styles.line, { width: "60%" }]} />
      <View style={[styles.line, { width: "40%", marginTop: 8 }]} />
    </Animated.View>
  );
}

export default function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <View style={styles.grid}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingTop: 12,
  },
  card: {
    flexBasis: "48%",
    backgroundColor: Colors.surface,
    borderRadius: 18,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 0,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: Colors.surfaceMuted,
  },
  line: {
    height: 10,
    borderRadius: 6,
    backgroundColor: Colors.surfaceMuted,
    marginHorizontal: 11,
    marginTop: 12,
    width: "80%",
  },
});
