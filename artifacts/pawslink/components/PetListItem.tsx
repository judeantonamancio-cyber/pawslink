import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Badge } from "@/components/Badge";
import { PetAvatar } from "@/components/PetAvatar";
import type { Pet } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

interface PetListItemProps {
  pet: Pet;
}

export function PetListItem({ pet }: PetListItemProps) {
  const colors = useColors();
  const router = useRouter();

  const variant =
    pet.vaxStatus === "Current" ? "primary" :
    pet.vaxStatus === "Due Soon" ? "accent" : "destructive";

  return (
    <Pressable
      onPress={() => router.push(`/pet/${pet.id}`)}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      testID={`row-pet-${pet.id}`}
    >
      <PetAvatar id={pet.id} name={pet.name} species={pet.species} size={48} />
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={[styles.name, { color: colors.foreground }]}>{pet.name}</Text>
          <Text style={[styles.id, { color: colors.mutedForeground, backgroundColor: colors.muted }]}>
            #{pet.id}
          </Text>
        </View>
        <Text style={[styles.meta, { color: colors.mutedForeground }]} numberOfLines={1}>
          {pet.breed} · {pet.sex} · {pet.age}
        </Text>
        <View style={styles.statusRow}>
          <Badge label={pet.vaxStatus} variant={variant} />
          <Text style={[styles.next, { color: colors.mutedForeground }]} numberOfLines={1}>
            next: {pet.vaxNextDose}
          </Text>
        </View>
      </View>
      <Feather name="chevron-right" size={20} color={colors.mutedForeground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  id: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  meta: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  next: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    flexShrink: 1,
  },
});
