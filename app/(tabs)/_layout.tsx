import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "../../constants/Colors";
import { TAB_BAR_HEIGHT, TAB_BAR_GAP } from "../../constants/layout";
import { useWishlist } from "../../context/WishlistContext";

const isWeb = Platform.OS === "web";

export default function TabsLayout() {
  const { items } = useWishlist();
  const insets = useSafeAreaInsets();

  const tabs = (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarHideOnKeyboard: true,

        tabBarStyle: isWeb
          ? {
              position: "relative",
              height: TAB_BAR_HEIGHT,
              borderTopWidth: 1,
              borderTopColor: Colors.border,
              backgroundColor: "#FFFFFF",
              elevation: 0,
              shadowOpacity: 0,
            }
          : {
              position: "absolute",
              left: 20,
              right: 20,
              bottom: insets.bottom + TAB_BAR_GAP,
              height: TAB_BAR_HEIGHT,
              borderTopWidth: 0,
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              elevation: 6,
              shadowColor: "#1E1B4B",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 10,
            },

        tabBarItemStyle: {
          height: TAB_BAR_HEIGHT,
          alignItems: "center",
          justifyContent: "center",
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 2,
        },

        tabBarIconStyle: {
          margin: 0,
        },

        sceneStyle: { backgroundColor: "#F8FAFC" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={23} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="wishlist"
        options={{
          title: "Wishlist",
          tabBarBadge:
            items.length > 0 ? (items.length > 99 ? "99+" : items.length) : undefined,
          tabBarBadgeStyle: {
            backgroundColor: Colors.danger,
            color: "#FFFFFF",
            fontSize: 10,
            fontWeight: "700",
            minWidth: 16,
            height: 16,
            lineHeight: 16,
            top: 2,
          },
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "heart" : "heart-outline"} size={23} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={23} color={color} />
          ),
        }}
      />
    </Tabs>
  );

  // Bungkus dengan container center di web supaya lebar konten sama
  // proporsinya dengan mobile, tidak melebar penuh ke layar desktop.
  if (!isWeb) {
    return tabs;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <View style={{ flex: 1, width: "100%", maxWidth: 480, alignSelf: "center" }}>
        {tabs}
      </View>
    </View>
  );
}