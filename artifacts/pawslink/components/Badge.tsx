import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type Variant = "primary" | "accent" | "destructive" | "muted" | "outline";

interface BadgeProps {
  label: string;
  variant?: Variant;
  size?: "sm" | "md";
}

export function Badge({ label, variant = "muted", size = "sm" }: BadgeProps) {
  const colors = useColors();

  let bg = colors.muted;
  let fg = colors.mutedForeground;
  let borderColor: string | undefined;

  if (variant === "primary") {
    bg = colors.primarySoft;
    fg = colors.primary;
  } else if (variant === "accent") {
    bg = colors.accentSoft;
    fg = "#92400e";
  } else if (variant === "destructive") {
    bg = colors.destructiveSoft;
    fg = colors.destructive;
  } else if (variant === "outline") {
    bg = "transparent";
    fg = colors.foreground;
    borderColor = colors.border;
  }

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: bg,
          paddingVertical: size === "sm" ? 2 : 4,
          paddingHorizontal: size === "sm" ? 8 : 10,
          borderRadius: 999,
          borderWidth: borderColor ? StyleSheet.hairlineWidth : 0,
          borderColor,
        },
      ]}
    >
      <Text
        style={{
          color: fg,
          fontSize: size === "sm" ? 11 : 12,
          fontFamily: "Inter_600SemiBold",
        }}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
  },
});
