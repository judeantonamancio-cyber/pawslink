import React, { useMemo, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { PetListItem } from "@/components/PetListItem";
import { ScreenHeader } from "@/components/ScreenHeader";
import { PETS, type VaxStatus } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

type Filter = "all" | VaxStatus;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "Current", label: "Current" },
  { id: "Due Soon", label: "Due Soon" },
  { id: "Expired", label: "Expired" },
];

export default function MyPetsScreen() {
  const colors = useColors();
  const [filter, setFilter] = useState<Filter>("all");

  const myPets = useMemo(() => PETS.filter((p) => p.isMine), []);
  const filtered = useMemo(
    () => myPets.filter((p) => filter === "all" || p.vaxStatus === filter),
    [myPets, filter]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="My Pets" subtitle={`${myPets.length} registered`} />
      <View style={[styles.filterRow]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <Pressable
                key={f.id}
                onPress={() => setFilter(f.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.primary : colors.card,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
                testID={`filter-${f.id.toLowerCase().replace(" ", "-")}`}
              >
                <Text
                  style={{
                    color: active ? "#ffffff" : colors.foreground,
                    fontSize: 12,
                    fontFamily: "Inter_600SemiBold",
                  }}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 100 : 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <Text style={[styles.empty, { color: colors.mutedForeground }]}>
            No pets match this filter.
          </Text>
        ) : (
          <View style={{ gap: 8 }}>
            {filtered.map((p) => (
              <PetListItem key={p.id} pet={p} />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  filterRow: {
    paddingTop: 12,
    paddingBottom: 4,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  empty: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
    paddingVertical: 40,
  },
});
