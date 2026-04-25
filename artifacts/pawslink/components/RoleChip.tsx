import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { roleLabel, useRole } from "@/contexts/RoleContext";
import { useColors } from "@/hooks/useColors";

export function RoleChip() {
  const colors = useColors();
  const { role } = useRole();
  const router = useRouter();

  const tint =
    role === "vet" ? colors.vet :
    role === "admin" ? colors.admin : colors.civilian;

  return (
    <Pressable
      onPress={() => router.push("/role")}
      style={({ pressed }) => [
        styles.chip,
        {
          borderColor: tint,
          backgroundColor: pressed ? colors.muted : colors.card,
        },
      ]}
      testID="button-open-role"
      accessibilityLabel="Switch role"
    >
      <Feather name="shield" size={13} color={tint} />
      <Text style={[styles.label, { color: tint }]} numberOfLines={1}>{roleLabel(role)}</Text>
      <Feather name="chevron-down" size={13} color={tint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
});
