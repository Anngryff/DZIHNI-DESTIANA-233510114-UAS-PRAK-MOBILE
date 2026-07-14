import React from "react";
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import Colors from "../constants/Colors";
import { usePressScale } from "../utils/animations";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "outline" | "danger" | "whatsapp" | "ghost";
  loading?: boolean;
  icon?: React.ReactNode;
}

// Komponen tombol reusable dengan beberapa varian tampilan, state loading,
// dan animasi "press" halus (skala mengecil sedikit saat ditekan) supaya
// terasa lebih hidup dan profesional.
export default function Button({
  title,
  variant = "primary",
  loading = false,
  disabled,
  style,
  icon,
  onPressIn,
  onPressOut,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const { scale, onPressIn: animateIn, onPressOut: animateOut } =
    usePressScale(0.97);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        activeOpacity={0.85}
        disabled={isDisabled}
        onPressIn={(e) => {
          if (!isDisabled) animateIn();
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          if (!isDisabled) animateOut();
          onPressOut?.(e);
        }}
        style={[
          styles.base,
          variant === "primary" && styles.primary,
          variant === "outline" && styles.outline,
          variant === "danger" && styles.danger,
          variant === "whatsapp" && styles.whatsapp,
          variant === "ghost" && styles.ghost,
          isDisabled && styles.disabled,
          style,
        ]}
        {...rest}
      >
        {loading ? (
          <ActivityIndicator
            color={
              variant === "outline" || variant === "ghost"
                ? Colors.primary
                : Colors.white
            }
          />
        ) : (
          <>
            {icon}
            <Text
              style={[
                styles.text,
                (variant === "outline" || variant === "ghost") &&
                  styles.textOutline,
              ]}
            >
              {title}
            </Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    flexDirection: "row",
    gap: 8,
  },
  primary: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  ghost: {
    backgroundColor: Colors.primarySoft,
  },
  danger: {
    backgroundColor: Colors.danger,
    shadowColor: Colors.danger,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  whatsapp: {
    backgroundColor: Colors.whatsapp,
    shadowColor: Colors.whatsapp,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  textOutline: {
    color: Colors.primary,
  },
});
