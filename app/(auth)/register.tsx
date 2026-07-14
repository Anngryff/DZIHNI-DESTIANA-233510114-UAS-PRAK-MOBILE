import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Colors from "../../constants/Colors";
import { useAuth } from "../../context/AuthContext";
import { useFadeInUp } from "../../utils/animations";

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validasi lengkap sesuai ketentuan soal:
// - nama tidak boleh kosong
// - format email harus valid
// - panjang password minimal 6 karakter
function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Nama wajib diisi.";
  } else if (form.name.trim().length < 3) {
    errors.name = "Nama minimal 3 karakter.";
  }

  if (!form.email.trim()) {
    errors.email = "Email wajib diisi.";
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = "Format email tidak valid.";
  }

  if (!form.password) {
    errors.password = "Password wajib diisi.";
  } else if (form.password.length < 6) {
    errors.password = "Password minimal 6 karakter.";
  }

  if (form.confirmPassword !== form.password) {
    errors.confirmPassword = "Konfirmasi password tidak cocok.";
  }

  return errors;
}

export default function RegisterScreen() {
  const router = useRouter();
  const { register, isAuthenticating } = useAuth();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const headerEntrance = useFadeInUp(0, 20);
  const formEntrance = useFadeInUp(120, 24);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleRegister = async () => {
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const success = await register(form.name, form.email, form.password);
    if (success) {
      router.replace("/(tabs)");
    } else {
      Alert.alert("Pendaftaran Gagal", "Silakan coba lagi.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View style={[styles.header, headerEntrance]}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🎓</Text>
          </View>
          <Text style={styles.logo}>KampusMarket</Text>
          <Text style={styles.subtitle}>Buat akun baru untuk mulai jual-beli</Text>
        </Animated.View>

        <Animated.View style={[styles.form, formEntrance]}>
          <Text style={styles.formTitle}>Daftar Akun</Text>

          <Input
            label="Nama Lengkap"
            placeholder="Masukkan nama lengkap"
            value={form.name}
            onChangeText={(v) => updateField("name", v)}
            error={errors.name}
          />

          <Input
            label="Email"
            placeholder="nama@email.com"
            value={form.email}
            onChangeText={(v) => updateField("email", v)}
            error={errors.email}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Input
            label="Password"
            placeholder="Minimal 6 karakter"
            value={form.password}
            onChangeText={(v) => updateField("password", v)}
            error={errors.password}
            secureTextEntry
          />

          <Input
            label="Konfirmasi Password"
            placeholder="Ulangi password"
            value={form.confirmPassword}
            onChangeText={(v) => updateField("confirmPassword", v)}
            error={errors.confirmPassword}
            secureTextEntry
          />

          <Button
            title="Daftar"
            onPress={handleRegister}
            loading={isAuthenticating}
            icon={<Ionicons name="person-add-outline" size={18} color={Colors.white} />}
            style={{ marginTop: 8 }}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Sudah punya akun? </Text>
            <Link href="/(auth)/login" replace>
              <Text style={styles.footerLink}>Masuk di sini</Text>
            </Link>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.background,
    padding: 24,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoEmoji: {
    fontSize: 32,
  },
  logo: {
    fontSize: 26,
    fontWeight: "800",
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 6,
    textAlign: "center",
  },
  form: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.black,
    shadowOpacity: 0.05,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  formTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: Colors.text,
    marginBottom: 18,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    flexWrap: "wrap",
  },
  footerText: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  footerLink: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: "800",
  },
});
