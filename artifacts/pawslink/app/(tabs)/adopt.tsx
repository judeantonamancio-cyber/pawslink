import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PetAvatar } from "@/components/PetAvatar";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Slider } from "@/components/Slider";
import { adoptableMatches, type Pet } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

interface Profile {
  activity: number;
  noise: number;
  maintenance: number;
  space: number;
}

const DEFAULT_PROFILE: Profile = { activity: 3, noise: 2, maintenance: 4, space: 3 };

const SLIDERS: { key: keyof Profile; icon: React.ComponentProps<typeof Feather>["name"]; label: string; left: string; right: string }[] = [
  { key: "activity", icon: "activity", label: "Activity Level", left: "Sedentary", right: "Very Active" },
  { key: "noise", icon: "volume-2", label: "Noise Tolerance", left: "Quiet", right: "Loud OK" },
  { key: "maintenance", icon: "clock", label: "Time & Maintenance", left: "Busy", right: "Lots of time" },
  { key: "space", icon: "home", label: "Space Available", left: "Apartment", right: "Big yard" },
];

export default function AdoptScreen() {
  const colors = useColors();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [results, setResults] = useState<{ pet: Pet; score: number }[] | null>(null);

  const findMatches = () => {
    setResults(adoptableMatches(profile));
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  };

  const reset = () => {
    setProfile(DEFAULT_PROFILE);
    setResults(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Adoption Bridge" subtitle="Match by lifestyle" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 100 : 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Card>
          <View style={styles.profileHead}>
            <Text style={[styles.profileTitle, { color: colors.foreground }]}>Your Lifestyle</Text>
            <Pressable onPress={reset} testID="button-reset-profile">
              <Feather name="rotate-ccw" size={16} color={colors.mutedForeground} />
            </Pressable>
          </View>
          <View style={{ gap: 14, marginTop: 12 }}>
            {SLIDERS.map((s) => (
              <View key={s.key}>
                <View style={styles.sliderHead}>
                  <View style={styles.sliderLabel}>
                    <Feather name={s.icon} size={14} color={colors.primary} />
                    <Text style={[styles.sliderText, { color: colors.foreground }]}>{s.label}</Text>
                  </View>
                  <Text style={[styles.sliderValue, { color: colors.foreground, backgroundColor: colors.muted }]}>
                    {profile[s.key]}/5
                  </Text>
                </View>
                <Slider
                  value={profile[s.key]}
                  onChange={(v) => setProfile({ ...profile, [s.key]: v })}
                />
                <View style={styles.sliderEnds}>
                  <Text style={[styles.sliderEnd, { color: colors.mutedForeground }]}>1 · {s.left}</Text>
                  <Text style={[styles.sliderEnd, { color: colors.mutedForeground }]}>5 · {s.right}</Text>
                </View>
              </View>
            ))}
          </View>
          <Pressable
            onPress={findMatches}
            style={({ pressed }) => [
              styles.matchBtn,
              { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
            ]}
            testID="button-find-matches"
          >
            <Feather name="zap" size={16} color="#ffffff" />
            <Text style={styles.matchBtnText}>Find Matches</Text>
          </Pressable>
        </Card>

        <View style={styles.resultsHead}>
          <Text style={[styles.resultsTitle, { color: colors.mutedForeground }]}>
            {results ? `${results.length} MATCHES` : "RESULTS"}
          </Text>
          {results ? (
            <Text style={[styles.resultsHint, { color: colors.mutedForeground }]}>
              Ranked by cosine similarity
            </Text>
          ) : null}
        </View>

        {!results ? (
          <Card style={styles.emptyCard}>
            <Feather name="heart" size={28} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No matches yet</Text>
            <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>
              Adjust the sliders, then tap Find Matches.
            </Text>
          </Card>
        ) : (
          <View style={{ gap: 10 }}>
            {results.map((r, i) => (
              <Pressable
                key={r.pet.id}
                onPress={() => router.push(`/pet/${r.pet.id}`)}
                style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
                testID={`match-${r.pet.id}`}
              >
                <Card
                  style={[
                    styles.matchCard,
                    i === 0
                      ? { borderColor: colors.primary, borderWidth: 2 }
                      : {},
                  ]}
                >
                  <View style={[
                    styles.scoreBadge,
                    { backgroundColor: i === 0 ? colors.primary : colors.foreground },
                  ]}>
                    <Text style={styles.scoreText}>{r.score}% MATCH</Text>
                  </View>
                  <View style={styles.matchRow}>
                    <PetAvatar id={r.pet.id} name={r.pet.name} species={r.pet.species} size={56} />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={[styles.matchName, { color: colors.foreground }]}>{r.pet.name}</Text>
                      <Text style={[styles.matchMeta, { color: colors.mutedForeground }]} numberOfLines={1}>
                        {r.pet.breed} · {r.pet.age}
                      </Text>
                      <Text style={[styles.matchBio, { color: colors.foreground }]} numberOfLines={2}>
                        {r.pet.bio}
                      </Text>
                      <View style={styles.statRow}>
                        <Badge label={`Energy ${r.pet.vectors.activity}`} variant="muted" />
                        <Badge label={`Space ${r.pet.vectors.space}`} variant="muted" />
                        <Badge label={`Noise ${r.pet.vectors.noise}`} variant="muted" />
                      </View>
                    </View>
                  </View>
                </Card>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  profileHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  sliderHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  sliderLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sliderText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  sliderValue: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: "hidden",
  },
  sliderEnds: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
  },
  sliderEnd: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
  },
  matchBtn: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  matchBtnText: {
    color: "#ffffff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  resultsHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 8,
  },
  resultsTitle: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.7,
  },
  resultsHint: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  emptyCard: {
    alignItems: "center",
    gap: 6,
    paddingVertical: 32,
  },
  emptyTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    marginTop: 4,
  },
  emptySub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  matchCard: {
    paddingTop: 18,
    position: "relative",
  },
  scoreBadge: {
    position: "absolute",
    top: -10,
    right: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    zIndex: 5,
  },
  scoreText: {
    color: "#ffffff",
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  matchRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  matchName: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  matchMeta: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  matchBio: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 6,
    lineHeight: 17,
  },
  statRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
});
