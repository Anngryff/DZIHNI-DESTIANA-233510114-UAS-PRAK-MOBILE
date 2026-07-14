// Palet warna terpusat supaya tampilan seluruh aplikasi konsisten.
// Diperluas dengan turunan warna (tint/shade) supaya UI terasa lebih
// "branded" dan profesional — dipakai untuk gradient semu, badge, dsb.
const Colors = {
  primary: "#4F46E5",
  primaryDark: "#3730A3",
  primaryDarker: "#1E1B4B",
  primaryLight: "#818CF8",
  primarySoft: "#EEF2FF",

  secondary: "#F59E0B",
  secondaryLight: "#FCD34D",
  secondarySoft: "#FFFBEB",

  accent: "#EC4899",
  accentSoft: "#FDF2F8",

  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F5F9",

  text: "#0F172A",
  textMuted: "#64748B",
  textFaint: "#94A3B8",

  border: "#E2E8F0",
  borderStrong: "#CBD5E1",

  danger: "#DC2626",
  dangerSoft: "#FEF2F2",
  success: "#16A34A",
  successSoft: "#F0FDF4",
  info: "#0284C7",
  infoSoft: "#F0F9FF",

  whatsapp: "#25D366",

  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(15, 23, 42, 0.55)",

  // Dipakai untuk simulasi gradient (susunan View bertingkat) tanpa
  // menambah dependency native baru.
  gradientPrimary: ["#4F46E5", "#7C3AED"],
  gradientDark: ["#1E1B4B", "#312E81"],
  gradientSunset: ["#F59E0B", "#EC4899"],
};

export default Colors;
