import { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";

/**
 * Animasi fade + slide-up sederhana untuk elemen yang muncul pertama kali
 * (header, kartu, form). `delay` dipakai untuk membuat efek "stagger"
 * ketika beberapa elemen muncul berurutan (misal daftar produk).
 */
export function useFadeInUp(delay = 0, distance = 16) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(distance)).current;

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 420,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);
    animation.start();
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    opacity,
    transform: [{ translateY }],
  };
}

/**
 * Skala "press" — dipakai supaya tombol/kartu terasa hidup saat ditekan.
 */
export function usePressScale(activeScale = 0.96) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: activeScale,
      speed: 40,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      speed: 30,
      bounciness: 8,
      useNativeDriver: true,
    }).start();
  };

  return { scale, onPressIn, onPressOut };
}

/**
 * Animasi "bounce" pendek — cocok untuk ikon hati saat wishlist di-toggle.
 */
export function useBounce() {
  const scale = useRef(new Animated.Value(1)).current;

  const bounce = () => {
    scale.setValue(0.7);
    Animated.spring(scale, {
      toValue: 1,
      speed: 14,
      bounciness: 16,
      useNativeDriver: true,
    }).start();
  };

  return { scale, bounce };
}

/**
 * Animasi shimmer/pulse loop — dipakai untuk skeleton loading, supaya
 * tampilan "sedang memuat" terasa lebih modern dibanding spinner polos.
 */
export function usePulse(minOpacity = 0.4, maxOpacity = 1, duration = 900) {
  const opacity = useRef(new Animated.Value(minOpacity)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: maxOpacity,
          duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: minOpacity,
          duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return opacity;
}
