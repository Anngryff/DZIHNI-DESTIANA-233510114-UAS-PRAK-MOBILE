import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Animated,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Button from "../../components/Button";
import EditProfileModal from "../../components/EditProfileModal";
import Colors from "../../constants/Colors";
import { TAB_BAR_HEIGHT, TAB_BAR_GAP } from "../../constants/layout";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import { useFadeInUp } from "../../utils/animations";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, updateProfile, deleteAccount } = useAuth();
  const { items } = useWishlist();
  const [editVisible, setEditVisible] = useState(false);
  const entrance = useFadeInUp(0);
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    Alert.alert("Keluar Akun", "Yakin ingin keluar dari akun ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Keluar",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/login");
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Hapus Akun",
      "Tindakan ini akan menghapus profil dan wishlist Anda secara permanen dari perangkat ini. Anda yakin?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus Permanen",
          style: "destructive",
          onPress: async () => {
            await deleteAccount();
            router.replace("/(auth)/login");
          },
        },
      ]
    );
  };

  const handleSaveProfile = async (value: {
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    image?: string;
  }) => {
    const ok = await updateProfile(value);
    if (!ok) {
      Alert.alert("Gagal", "Terjadi kesalahan saat menyimpan profil.");
    }
    return ok;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: TAB_BAR_HEIGHT + insets.bottom + TAB_BAR_GAP + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={entrance}>
          {/* Header */}
          <View style={styles.headerBanner}>
            <View style={styles.headerBannerCircleA} />
            <View style={styles.headerBannerCircleB} />
            <Text style={styles.title}>Profil Saya</Text>
            <Text style={styles.headerSubtitle}>
              Kelola informasi akun KampusMarket kamu
            </Text>
          </View>

          {/* Profile card */}
          <View style={styles.profileCard}>
            {user?.image ? (
              <Image source={{ uri: user.image }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="person" size={34} color={Colors.white} />
              </View>
            )}

            <Text style={styles.name}>
              {user?.firstName} {user?.lastName}
            </Text>
            <Text style={styles.email}>{user?.email}</Text>

            <View style={styles.usernamePill}>
              <Ionicons name="at" size={13} color={Colors.primary} />
              <Text style={styles.usernameText}>{user?.username}</Text>
            </View>

            <TouchableOpacity
              style={styles.editButton}
              activeOpacity={0.85}
              onPress={() => setEditVisible(true)}
            >
              <Ionicons name="create-outline" size={16} color={Colors.primary} />
              <Text style={styles.editButtonText}>Edit Profil</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={[styles.statIconWrap, { backgroundColor: Colors.dangerSoft }]}>
                <Ionicons name="heart" size={18} color={Colors.danger} />
              </View>
              <Text style={styles.statValue}>{items.length}</Text>
              <Text style={styles.statLabel}>Wishlist</Text>
            </View>

            <View style={styles.statCard}>
              <View style={[styles.statIconWrap, { backgroundColor: Colors.successSoft }]}>
                <Ionicons name="shield-checkmark" size={18} color={Colors.success} />
              </View>
              <Text style={styles.statValue}>Aktif</Text>
              <Text style={styles.statLabel}>Status Akun</Text>
            </View>
          </View>

          {/* Account settings */}
          <Text style={styles.menuSectionTitle}>Pengaturan Akun</Text>
          <View style={styles.menuSection}>
            <MenuRow
              icon="person-circle-outline"
              label="Ubah Username & Profil"
              tint={Colors.primary}
              tintSoft={Colors.primarySoft}
              onPress={() => setEditVisible(true)}
            />
            <MenuRow
              icon="heart-outline"
              label="Produk Wishlist Saya"
              tint={Colors.danger}
              tintSoft={Colors.dangerSoft}
              onPress={() => router.push("/(tabs)/wishlist")}
            />
            <MenuRow
              icon="information-circle-outline"
              label="KampusMarket v1.0.0"
              sublabel="UAS Praktikum Pemrograman Mobile"
              tint={Colors.textMuted}
              tintSoft={Colors.background}
              hideChevron
            />
            <MenuRow
              icon="trash-outline"
              label="Hapus Profil"
              tint={Colors.danger}
              tintSoft={Colors.dangerSoft}
              danger
              last
              onPress={handleDeleteAccount}
            />
          </View>

          <Button
            title="Keluar"
            variant="danger"
            onPress={handleLogout}
            style={styles.logoutButton}
          />
        </Animated.View>
      </ScrollView>

      {user && (
        <EditProfileModal
          visible={editVisible}
          onClose={() => setEditVisible(false)}
          initialValue={{
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            image: user.image,
          }}
          onSave={handleSaveProfile}
        />
      )}
    </SafeAreaView>
  );
}

type MenuRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  sublabel?: string;
  tint: string;
  tintSoft: string;
  onPress?: () => void;
  danger?: boolean;
  hideChevron?: boolean;
  last?: boolean;
};

function MenuRow({
  icon,
  label,
  sublabel,
  tint,
  tintSoft,
  onPress,
  danger,
  hideChevron,
  last,
}: MenuRowProps) {
  const content = (
    <View style={[styles.menuItem, last && styles.menuItemLast]}>
      <View style={[styles.menuIconWrap, { backgroundColor: tintSoft }]}>
        <Ionicons name={icon} size={18} color={tint} />
      </View>

      <View style={styles.menuTextWrap}>
        <Text style={[styles.menuText, danger && styles.menuTextDanger]}>{label}</Text>
        {sublabel && <Text style={styles.menuSubtext}>{sublabel}</Text>}
      </View>

      {onPress && !hideChevron && (
        <Ionicons name="chevron-forward" size={18} color={Colors.textFaint} />
      )}
    </View>
  );

  if (!onPress) return content;

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },

  // Header
  headerBanner: {
    backgroundColor: Colors.primary,
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 56,
    marginTop: 12,
    overflow: "hidden",
  },
  headerBannerCircleA: {
    position: "absolute",
    top: -50,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  headerBannerCircleB: {
    position: "absolute",
    bottom: -30,
    left: -20,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.white,
  },
  headerSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: "rgba(255,255,255,0.85)",
    marginTop: 4,
    paddingRight: 40,
  },

  // Profile card
  profileCard: {
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    marginTop: -36,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.black,
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 14,
    borderWidth: 3,
    borderColor: Colors.primarySoft,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
  },
  name: {
    fontSize: 19,
    fontWeight: "800",
    color: Colors.text,
    textAlign: "center",
  },
  email: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 3,
  },
  usernamePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: Colors.primarySoft,
  },
  usernameText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.primary,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 18,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 12,
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.primary,
  },

  // Stats
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    shadowColor: Colors.black,
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginBottom: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 17,
    fontWeight: "800",
    color: Colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },

  // Menu
  menuSectionTitle: {
    marginTop: 26,
    marginBottom: 10,
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "800",
    color: Colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  menuSection: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    overflow: "hidden",
    shadowColor: Colors.black,
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTextWrap: {
    flex: 1,
  },
  menuText: {
    fontSize: 13.5,
    fontWeight: "600",
    color: Colors.text,
  },
  menuSubtext: {
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  menuTextDanger: {
    color: Colors.danger,
  },

  logoutButton: {
    marginTop: 26,
  },
});