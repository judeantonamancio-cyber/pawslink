import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/Card";
import type { Role } from "@/constants/data";
import { useRole } from "@/contexts/RoleContext";
import { useColors } from "@/hooks/useColors";

interface Option {
  value: Role;
  label: string;
  desc: string;
  icon: React.ComponentProps<typeof Feather>["name"];
  tint: keyof ReturnType<typeof useColors>;
}

const OPTIONS: Option[] = [
  { value: "civilian", label: "Civilian / Owner", desc: "Tier 1 — Public profile only. Owner contact masked.", icon: "user", tint: "civilian" },
  { value: "vet", label: "Vet / Clinic", desc: "Tier 2 — Full medical record + log new vaccinations.", icon: "activity", tint: "vet" },
  { value: "admin", label: "CAVD Admin", desc: "Tier 3 — Full access including GPS scan audit trail.", icon: "shield", tint: "admin" },
];

export default function RoleScreen() {
  const colors = useColors();
  const router = useRouter();
  const { role, setRole } = useRole();

  const choose = (next: Role) => {
    setRole(next);
    router.back();
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={styles.scroll}
    >
      <Text style={[styles.lead, { color: colors.mutedForeground }]}>
        Choose how you're using PawsLink. Each role unlocks a different access tier on scan results.
      </Text>
      <View style={{ gap: 10 }}>
        {OPTIONS.map((o) => {
          const active = role === o.value;
          const tintColor = colors[o.tint] as string;
          return (
            <Pressable
              key={o.value}
              onPress={() => choose(o.value)}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              testID={`role-option-${o.value}`}
            >
              <Card
                style={[
                  styles.option,
                  active
                    ? { borderColor: tintColor, borderWidth: 2 }
                    : {},
                ]}
              >
                <View style={[styles.iconWrap, { backgroundColor: tintColor + "1a" }]}>
                  <Feather name={o.icon} size={20} color={tintColor} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.optionLabel, { color: colors.foreground }]}>
                    {o.label}
                  </Text>
                  <Text style={[styles.optionDesc, { color: colors.mutedForeground }]}>
                    {o.desc}
                  </Text>
                </View>
                {active ? (
                  <Feather name="check-circle" size={20} color={tintColor} />
                ) : null}
              </Card>
            </Pressable>
          );
        })}
      </View>
      <Text style={[styles.note, { color: colors.mutedForeground }]}>
        Demo: switch roles freely. In production this is enforced by signed credentials.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 16,
    gap: 16,
  },
  lead: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    lineHeight: 18,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  optionLabel: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  optionDesc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
    lineHeight: 16,
  },
  note: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    textAlign: "center",
  },
});
