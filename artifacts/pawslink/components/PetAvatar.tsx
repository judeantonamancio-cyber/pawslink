import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { avatarColor } from "@/constants/data";

interface PetAvatarProps {
  id: string;
  name: string;
  species: "Dog" | "Cat";
  size?: number;
}

export function PetAvatar({ id, name, species, size = 44 }: PetAvatarProps) {
  const bg = avatarColor(id);
  const initial = name.charAt(0).toUpperCase();
  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
        },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.42 }]}>{initial}</Text>
      <View style={styles.iconBadge}>
        <Feather name={species === "Cat" ? "github" : "anchor"} size={size * 0.18} color="#1f2937" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  initial: {
    color: "#1f2937",
    fontFamily: "Inter_700Bold",
  },
  iconBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#ffffff",
    borderRadius: 999,
    padding: 2,
  },
});
