import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";

interface LoadingProps {
  message?: string;
}

// Indikator loading reusable — dipakai saat status fetch = "loading"
// untuk konteks layar penuh (mis. splash awal, detail produk).
export default function Loading({ message = "Memuat data..." }: LoadingProps) {
  return (
    <View style={styles.container}>
      <View style={styles.spinnerWrapper}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    gap: 14,
    backgroundColor: Colors.background,
  },
  spinnerWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: "500",
  },
});
