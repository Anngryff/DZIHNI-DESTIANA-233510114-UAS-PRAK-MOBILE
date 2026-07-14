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

// Validasi sederhana: username wajib diisi, password minimal 6 karakter.
// (Login memakai username sesuai skema DummyJSON /auth/login.)
function validate(username: string, password: string) {
  const errors: { username?: string; password?: string } = {};
  if (!username.trim()) {
    errors.username = "Username wajib diisi.";
  }
  if (!password) {
    errors.password = "Password wajib diisi.";
  } else if (password.length < 6) {
    errors.password = "Password minimal 6 karakter.";
  }
  return errors;
}

export default function LoginScreen() {
  const router = useRouter();
  const { login, isAuthenticating } = useAuth();

  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [errors, setErrors] = useState<{ username?: string; password?: string }>(
    {}
  );

  const logoEntrance = useFadeInUp(0, 20);
  const formEntrance = useFadeInUp(120, 24);

  const handleLogin = async () => {
    const validationErrors = validate(username, password);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const success = await login(username, password);
    if (success) {
      router.replace("/(tabs)");
    } else {
      Alert.alert(
        "Login Gagal",
        "Periksa kembali username dan password Anda. Coba username: emilys, password: emilyspass"
      );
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
        <Animated.View style={[styles.header, logoEntrance]}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🎓</Text>
          </View>
          <Text style={styles.logo}>KampusMarket</Text>
          <Text style={styles.subtitle}>
            Marketplace jual-beli barang bekas mahasiswa
          </Text>
        </Animated.View>

        <Animated.View style={[styles.form, formEntrance]}>
          <Text style={styles.formTitle}>Masuk ke Akun</Text>

          <Input
            label="Username"
            placeholder="Masukkan username"
            value={username}
            onChangeText={setUsername}
            error={errors.username}
            autoCapitalize="none"
          />

          <Input
            label="Password"
            placeholder="Masukkan password"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
          />

          <Button
            title="Masuk"
            onPress={handleLogin}
            loading={isAuthenticating}
            icon={<Ionicons name="log-in-outline" size={18} color={Colors.white} />}
            style={{ marginTop: 8 }}
          />

          <View style={styles.hintBox}>
            <Ionicons name="information-circle" size={14} color={Colors.info} />
            <Text style={styles.hint}>
              Akun demo: emilys / emilyspass
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Belum punya akun? </Text>
            <Link href="/(auth)/register" replace>
              <Text style={styles.footerLink}>Daftar di sini</Text>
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
  hintBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "center",
    backgroundColor: Colors.infoSoft,
    borderRadius: 10,
    paddingVertical: 8,
    marginTop: 14,
  },
  hint: {
    fontSize: 11.5,
    color: Colors.info,
    fontWeight: "600",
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
