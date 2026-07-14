import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../constants/Colors";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

// Kolom pencarian reusable, dipakai di halaman Katalog Produk.
// Border menyala warna primary saat fokus untuk memberi feedback visual.
export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Cari produk impianmu...",
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const borderAnim = useRef(new Animated.Value(0)).current;

  const animateBorder = (toValue: number) => {
    Animated.timing(borderAnim, {
      toValue,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.border, Colors.primary],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          borderColor,
          shadowOpacity: focused ? 0.12 : 0,
        },
      ]}
    >
      <Ionicons
        name="search"
        size={18}
        color={focused ? Colors.primary : Colors.textMuted}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textFaint}
        style={styles.input}
        returnKeyType="search"
        autoCorrect={false}
        onFocus={() => {
          setFocused(true);
          animateBorder(1);
        }}
        onBlur={() => {
          setFocused(false);
          animateBorder(0);
        }}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText("")}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    height: 48,
    gap: 8,
    shadowColor: Colors.primary,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 0,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    height: "100%",
  },
});
