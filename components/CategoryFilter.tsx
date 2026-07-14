import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import Colors from "../constants/Colors";
import { CategoryOption } from "../types/product";

interface CategoryFilterProps {
  categories: CategoryOption[];
  selected: string;
  onSelect: (slug: string) => void;
}

// Filter kategori berbentuk chip horizontal yang bisa discroll.
// "all" selalu ditambahkan di depan sebagai opsi menampilkan semua produk.
export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  const data: CategoryOption[] = [
    { slug: "all", name: "Semua" },
    ...categories,
  ];

  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(item) => item.slug}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => {
        const isActive = item.slug === selected;
        return (
          <TouchableOpacity
            onPress={() => onSelect(item.slug)}
            style={[styles.chip, isActive && styles.chipActive]}
            activeOpacity={0.8}
          >
            {isActive && (
              <Ionicons
                name="checkmark-circle"
                size={13}
                color={Colors.white}
                style={{ marginRight: 4 }}
              />
            )}
            <Text
              style={[styles.chipText, isActive && styles.chipTextActive]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  chipText: {
    fontSize: 13,
    color: Colors.textMuted,
    textTransform: "capitalize",
    fontWeight: "600",
  },
  chipTextActive: {
    color: Colors.white,
    fontWeight: "700",
  },
});
