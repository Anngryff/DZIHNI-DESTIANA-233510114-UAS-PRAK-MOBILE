import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../constants/Colors";
import Button from "./Button";
import Input from "./Input";

interface EditableProfile {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
}

interface EditProfileModalProps {
  visible: boolean;
  onClose: () => void;
  initialValue: EditableProfile;
  onSave: (value: EditableProfile) => Promise<boolean> | boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Modal untuk fitur "Ubah Username" dan "Edit Profile" secara umum
// (nama, email, foto profil dari galeri). Validasi ringan dilakukan sebelum
// disimpan, dan perubahan langsung dipersist lewat AuthContext.updateProfile.
export default function EditProfileModal({
  visible,
  onClose,
  initialValue,
  onSave,
}: EditProfileModalProps) {
  const [form, setForm] = useState<EditableProfile>(initialValue);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const translateY = useRef(new Animated.Value(500)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setForm(initialValue);
      setErrors({});
      Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 200,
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
      translateY.setValue(500);
      backdropOpacity.setValue(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const animateClose = (after: () => void) => {
    Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 500,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(after);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.username.trim()) next.username = "Username wajib diisi.";
    else if (form.username.trim().length < 3)
      next.username = "Username minimal 3 karakter.";

    if (!form.firstName.trim()) next.firstName = "Nama depan wajib diisi.";

    if (!form.email.trim()) next.email = "Email wajib diisi.";
    else if (!EMAIL_REGEX.test(form.email.trim()))
      next.email = "Format email tidak valid.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (ok) {
      animateClose(onClose);
    }
  };

  const handleClose = () => animateClose(onClose);

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Izin Dibutuhkan",
        "Aktifkan izin akses galeri di pengaturan perangkat untuk mengganti foto profil."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      setForm((p) => ({ ...p, image: result.assets[0].uri }));
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable style={styles.backdropTouchable} onPress={handleClose}>
          <Animated.View
            style={[styles.backdrop, { opacity: backdropOpacity }]}
          />
        </Pressable>

        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Edit Profil</Text>
            <TouchableOpacity onPress={handleClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name="close" size={22} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.avatarSection}>
              <TouchableOpacity activeOpacity={0.8} onPress={handlePickImage}>
                {form.image ? (
                  <Image source={{ uri: form.image }} style={styles.avatarPreview} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={30} color={Colors.white} />
                  </View>
                )}

                <View style={styles.avatarEditBadge}>
                  <Ionicons name="camera" size={14} color={Colors.white} />
                </View>
              </TouchableOpacity>

              <Text style={styles.avatarHint}>Ketuk untuk memilih foto dari galeri</Text>
            </View>

            <Input
              label="Username"
              placeholder="Masukkan username"
              value={form.username}
              onChangeText={(v) => setForm((p) => ({ ...p, username: v }))}
              error={errors.username}
              autoCapitalize="none"
            />

            <Input
              label="Nama Depan"
              placeholder="Nama depan"
              value={form.firstName}
              onChangeText={(v) => setForm((p) => ({ ...p, firstName: v }))}
              error={errors.firstName}
            />

            <Input
              label="Nama Belakang"
              placeholder="Nama belakang (opsional)"
              value={form.lastName}
              onChangeText={(v) => setForm((p) => ({ ...p, lastName: v }))}
            />

            <Input
              label="Email"
              placeholder="nama@email.com"
              value={form.email}
              onChangeText={(v) => setForm((p) => ({ ...p, email: v }))}
              error={errors.email}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Button
              title="Simpan Perubahan"
              onPress={handleSave}
              loading={saving}
              style={{ marginTop: 4, marginBottom: 12 }}
            />
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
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
    maxHeight: "88%",
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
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
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.text,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatarPreview: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: Colors.primarySoft,
  },
  avatarPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEditBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  avatarHint: {
    marginTop: 10,
    fontSize: 12,
    color: Colors.textMuted,
  },
});