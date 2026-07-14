import { Stack } from "expo-router";
import React from "react";
import { Platform, View } from "react-native";

export default function AuthLayout() {
  const stack = (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );

  // Di web, layar besar bikin form login/register melebar dan berantakan.
  // Native (Android/iOS) dibiarkan seperti biasa karena layarnya memang sempit.
  if (Platform.OS !== "web") {
    return stack;
  }

  return (
    <View style={styles.webOuter}>
      <View style={styles.webCentered}>{stack}</View>
    </View>
  );
}

const styles = {
  webOuter: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  webCentered: {
    flex: 1,
    width: "100%" as const,
    maxWidth: 480,
    alignSelf: "center" as const,
  },
};