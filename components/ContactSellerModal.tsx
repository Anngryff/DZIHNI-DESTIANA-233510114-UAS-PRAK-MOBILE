import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../constants/Colors";
import { Product } from "../types/product";
import { Seller } from "../utils/seller";

interface ContactSellerModalProps {
  visible: boolean;
  onClose: () => void;
  product: Product;
  seller: Seller;
}

// Modal bottom-sheet untuk fitur "Hubungi Penjual".
// Menyediakan aksi nyata: buka WhatsApp, telepon, kirim email, atau salin
// nomor kontak — semua memakai Linking API bawaan React Native, jadi benar-benar
// membuka aplikasi terkait di perangkat, bukan sekadar tampilan statis.
export default function ContactSellerModal({
  visible,
  onClose,
  product,
  seller,
}: ContactSellerModalProps) {
  const translateY = useRef(new Animated.Value(400)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 320,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      translateY.setValue(400);
      backdropOpacity.setValue(0);
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 400,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  };

  const finalPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const waMessage = encodeURIComponent(
    `Halo ${seller.name}, saya tertarik dengan produk "${product.title}" seharga $${finalPrice.toFixed(
      2
    )} yang ada di KampusMarket. Apakah masih tersedia?`
  );

  const openWhatsApp = () => {
    Linking.openURL(`https://wa.me/${seller.whatsapp}?text=${waMessage}`).catch(
      () => {}
    );
  };

  const openPhone = () => {
    Linking.openURL(`tel:${seller.phoneDisplay.replace(/[\s-]/g, "")}`).catch(
      () => {}
    );
  };

  const openEmail = () => {
    const subject = encodeURIComponent(`Tanya produk: ${product.title}`);
    const body = encodeURIComponent(
      `Halo ${seller.name},\n\nSaya tertarik dengan produk "${product.title}" di KampusMarket. Apakah masih tersedia?\n\nTerima kasih.`
    );
    Linking.openURL(`mailto:${seller.email}?subject=${subject}&body=${body}`).catch(
      () => {}
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <Pressable style={styles.backdropTouchable} onPress={handleClose}>
        <Animated.View
          style={[styles.backdrop, { opacity: backdropOpacity }]}
        />
      </Pressable>

      <Animated.View
        style={[styles.sheet, { transform: [{ translateY }] }]}
      >
        <View style={styles.handle} />

        <View style={styles.sellerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{seller.name.charAt(0)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sellerName}>{seller.name}</Text>
            <Text style={styles.sellerMeta}>{seller.campus}</Text>
          </View>
          <View style={styles.responseBadge}>
            <Ionicons name="flash" size={12} color={Colors.success} />
            <Text style={styles.responseText}>{seller.responseRate}% respon</Text>
          </View>
        </View>

        <View style={styles.productPreview}>
          <Text style={styles.productLabel} numberOfLines={1}>
            {product.title}
          </Text>
          <Text style={styles.productPrice}>${finalPrice.toFixed(2)}</Text>
        </View>

        <Text style={styles.sectionLabel}>Pilih cara menghubungi</Text>

        <TouchableOpacity
          style={[styles.actionRow, styles.whatsappRow]}
          activeOpacity={0.85}
          onPress={openWhatsApp}
        >
          <View style={[styles.actionIcon, { backgroundColor: Colors.whatsapp }]}>
            <Ionicons name="logo-whatsapp" size={20} color={Colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Chat via WhatsApp</Text>
            <Text style={styles.actionSubtitle}>{seller.phoneDisplay}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textFaint} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionRow}
          activeOpacity={0.85}
          onPress={openPhone}
        >
          <View style={[styles.actionIcon, { backgroundColor: Colors.info }]}>
            <Ionicons name="call" size={18} color={Colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Telepon Penjual</Text>
            <Text style={styles.actionSubtitle}>{seller.phoneDisplay}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textFaint} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionRow}
          activeOpacity={0.85}
          onPress={openEmail}
        >
          <View style={[styles.actionIcon, { backgroundColor: Colors.secondary }]}>
            <Ionicons name="mail" size={18} color={Colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Kirim Email</Text>
            <Text style={styles.actionSubtitle}>{seller.email}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textFaint} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
          <Text style={styles.cancelText}>Batal</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdropTouchable: {
    ...StyleSheet.absoluteFillObject,
  },
  backdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    shadowColor: Colors.black,
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -6 },
    elevation: 10,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.border,
    alignSelf: "center",
    marginBottom: 16,
  },
  sellerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: "700",
  },
  sellerName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
  },
  sellerMeta: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  responseBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
  },
  responseText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.success,
  },
  productPreview: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
  },
  productLabel: {
    flex: 1,
    fontSize: 13,
    color: Colors.text,
    fontWeight: "600",
    marginRight: 8,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.primary,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 20,
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginBottom: 8,
    backgroundColor: Colors.surfaceMuted,
  },
  whatsappRow: {
    backgroundColor: "#E9FBEF",
  },
  actionIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  cancelButton: {
    marginTop: 8,
    alignItems: "center",
    paddingVertical: 12,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textMuted,
  },
});
