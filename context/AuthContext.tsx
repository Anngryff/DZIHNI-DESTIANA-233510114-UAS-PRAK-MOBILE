import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { loginRequest } from "../services/api";

interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

export type ProfileUpdate = Partial<
  Pick<AuthUser, "username" | "firstName" | "lastName" | "email" | "image">
>;

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean; // sedang mengecek sesi tersimpan saat app dibuka
  isAuthenticating: boolean; // sedang proses login
  error: string;
  login: (username: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (update: ProfileUpdate) => Promise<boolean>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "@kampusmarket_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState("");

  // Cek sesi login tersimpan setiap aplikasi dibuka.
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setUser(JSON.parse(saved));
      } catch {
        // abaikan, anggap belum login
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const persistUser = async (u: AuthUser) => {
    setUser(u);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  };

  const login = async (username: string, password: string) => {
    setIsAuthenticating(true);
    setError("");
    try {
      const data = await loginRequest(username, password);
      await persistUser({
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      });
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal.");
      return false;
    } finally {
      setIsAuthenticating(false);
    }
  };

  // DummyJSON tidak punya endpoint register sungguhan, jadi kita simulasikan
  // pendaftaran secara lokal (sesuai arahan soal: "simulasi login").
  const register = async (name: string, email: string, password: string) => {
    setIsAuthenticating(true);
    setError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 800)); // simulasi network delay
      const [firstName, ...rest] = name.trim().split(" ");
      await persistUser({
        id: Date.now(),
        username: email.split("@")[0],
        email,
        firstName: firstName || name,
        lastName: rest.join(" "),
      });
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Pendaftaran gagal.");
      return false;
    } finally {
      setIsAuthenticating(false);
    }
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  // Fitur "Ubah Username" & "Edit Profile": memperbarui data profil
  // yang tersimpan secara lokal (AsyncStorage), tanpa perlu endpoint
  // khusus dari DummyJSON (yang memang tidak menyediakan update profil
  // sungguhan untuk akun simulasi ini).
  const updateProfile = async (update: ProfileUpdate) => {
    if (!user) return false;
    try {
      const updated: AuthUser = { ...user, ...update };
      await persistUser(updated);
      return true;
    } catch {
      return false;
    }
  };

  // Fitur "Hapus Profile": menghapus akun & sesi yang tersimpan di
  // perangkat ini secara permanen, lalu mengembalikan pengguna ke layar login.
  const deleteAccount = async () => {
    setUser(null);
    await AsyncStorage.multiRemove([STORAGE_KEY, "@kampusmarket_wishlist"]);
  };

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticating,
      error,
      login,
      register,
      logout,
      updateProfile,
      deleteAccount,
    }),
    [user, isLoading, isAuthenticating, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
