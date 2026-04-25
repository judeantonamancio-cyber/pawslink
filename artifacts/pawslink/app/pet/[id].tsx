import { Feather } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PetAvatar } from "@/components/PetAvatar";
import { getPet, getVaxLogs } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function PetDetailScreen() {
  const colors = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const pet = getPet(id || "");
  const vaxLogs = getVaxLogs(id || "");

  if (!pet) {
    return (
      <>
        <Stack.Screen options={{ title: "Not Found" }} />
        <View style={[styles.notFound, { backgroundColor: colors.background }]}>
          <Feather name="alert-circle" size={36} color={colors.mutedForeground} />
          <Text style={[styles.notFoundText, { color: colors.foreground }]}>Pet not found</Text>
        </View>
      </>
    );
  }

  const vaxVariant =
    pet.vaxStatus === "Current" ? "primary" :
    pet.vaxStatus === "Due Soon" ? "accent" : "destructive";

  return (
    <>
      <Stack.Screen options={{ title: pet.name }} />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.scroll}
      >
        {/* Hero */}
        <Card style={styles.hero}>
          <PetAvatar id={pet.id} name={pet.name} species={pet.species} size={88} />
          <Text style={[styles.heroName, { color: colors.foreground }]}>{pet.name}</Text>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            {pet.breed} · {pet.sex} · {pet.age}
          </Text>
          <View style={styles.heroBadges}>
            <Badge label={`#${pet.id}`} variant="outline" />
            <Badge label={pet.vaxStatus} variant={vaxVariant} />
            {pet.isAdoptable ? <Badge label="Adoptable" variant="primary" /> : null}
          </View>
        </Card>

        {/* Bio */}
        <Card style={{ gap: 8 }}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>BIO</Text>
          <Text style={[styles.bio, { color: colors.foreground }]}>{pet.bio}</Text>
        </Card>

        {/* Vitals grid */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>VITALS</Text>
          <View style={styles.vitalsGrid}>
            <Vital icon="activity" label="Activity" value={pet.vectors.activity} />
            <Vital icon="volume-2" label="Noise" value={pet.vectors.noise} />
            <Vital icon="clock" label="Care" value={pet.vectors.maintenance} />
            <Vital icon="home" label="Space" value={pet.vectors.space} />
          </View>
        </Card>

        {/* Vaccination history */}
        <Card style={{ gap: 10 }}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
            VACCINATION HISTORY
          </Text>
          {vaxLogs.length === 0 ? (
            <Text style={[styles.empty, { color: colors.mutedForeground }]}>
              No records on file.
            </Text>
          ) : (
            vaxLogs.map((v, i) => (
              <View
                key={`${v.date}-${i}`}
                style={[styles.vaxRow, { borderColor: colors.border }]}
              >
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.vaxTitle, { color: colors.foreground }]}>{v.vaccine}</Text>
                  <Text style={[styles.vaxMeta, { color: colors.mutedForeground }]} numberOfLines={2}>
                    {v.vetName} · {v.clinic}
                  </Text>
                </View>
                <Text style={[styles.vaxDate, { color: colors.mutedForeground }]}>{v.date}</Text>
              </View>
            ))
          )}
        </Card>

        {/* Quick scan */}
        <Pressable
          onPress={() => router.push(`/scan/${pet.id}`)}
          style={({ pressed }) => [
            styles.scanBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
          ]}
          testID="button-open-scan"
        >
          <Feather name="maximize" size={16} color="#ffffff" />
          <Text style={styles.scanBtnText}>Open Scan View</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

function Vital({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
  value: number;
}) {
  const colors = useColors();
  const filled = Array.from({ length: 5 }, (_, i) => i < value);
  return (
    <View style={styles.vital}>
      <View style={styles.vitalHead}>
        <Feather name={icon} size={13} color={colors.primary} />
        <Text style={[styles.vitalLabel, { color: colors.foreground }]}>{label}</Text>
      </View>
      <View style={styles.dots}>
        {filled.map((on, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: on ? colors.primary : colors.muted },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  notFoundText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  hero: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 24,
  },
  heroName: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginTop: 4,
  },
  heroSub: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  heroBadges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 6,
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.7,
  },
  bio: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  vitalsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 10,
  },
  vital: {
    width: "47%",
    gap: 6,
  },
  vitalHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  vitalLabel: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  dots: {
    flexDirection: "row",
    gap: 4,
  },
  dot: {
    width: 14,
    height: 6,
    borderRadius: 3,
  },
  vaxRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
  },
  vaxTitle: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  vaxMeta: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  vaxDate: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  empty: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingVertical: 8,
  },
  scanBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  scanBtnText: {
    color: "#ffffff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});
