import { Feather } from "@expo/vector-icons";
import * as Linking from "expo-linking";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/Card";
import { ScreenHeader } from "@/components/ScreenHeader";
import { BITE_PROTOCOL, HOTLINES, ORDINANCES } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function CommunityScreen() {
  const colors = useColors();

  const dial = (number: string) => {
    const sanitized = number.replace(/\s|\(|\)/g, "");
    Linking.openURL(`tel:${sanitized}`).catch(() => {});
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Community Welfare" subtitle="Stay safe. Stay informed." />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 100 : 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Bite Protocol */}
        <View style={styles.sectionHead}>
          <Feather name="alert-triangle" size={14} color={colors.destructive} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Animal Bite Protocol
          </Text>
        </View>
        <Card style={{ gap: 14 }}>
          {BITE_PROTOCOL.map((s) => (
            <View key={s.step} style={styles.step}>
              <View style={[styles.stepNum, { backgroundColor: colors.destructiveSoft }]}>
                <Text style={[styles.stepNumText, { color: colors.destructive }]}>{s.step}</Text>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={[styles.stepAction, { color: colors.foreground }]}>{s.action}</Text>
                <Text style={[styles.stepDetail, { color: colors.mutedForeground }]}>
                  {s.detail}
                </Text>
              </View>
            </View>
          ))}
        </Card>

        {/* Hotlines */}
        <View style={styles.sectionHead}>
          <Feather name="phone" size={14} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Emergency Hotlines
          </Text>
        </View>
        <View style={{ gap: 8 }}>
          {HOTLINES.map((h) => (
            <Pressable
              key={h.name}
              onPress={() => dial(h.number)}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              testID={`hotline-${h.name.replace(/\s/g, "-").toLowerCase()}`}
            >
              <Card style={styles.hotlineRow}>
                <View style={[styles.hotlineIcon, { backgroundColor: colors.primarySoft }]}>
                  <Feather name="phone" size={16} color={colors.primary} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.hotlineName, { color: colors.foreground }]} numberOfLines={1}>
                    {h.name}
                  </Text>
                  <Text style={[styles.hotlineNum, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {h.number}
                  </Text>
                </View>
                <Feather name="phone-call" size={16} color={colors.primary} />
              </Card>
            </Pressable>
          ))}
        </View>

        {/* Ordinances */}
        <View style={styles.sectionHead}>
          <Feather name="book-open" size={14} color={colors.foreground} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Ordinances & Laws
          </Text>
        </View>
        <View style={{ gap: 8 }}>
          {ORDINANCES.map((o) => (
            <Card key={o.code} style={styles.ordCard}>
              <View style={styles.ordHead}>
                <Text style={[styles.ordCode, { color: colors.primary, backgroundColor: colors.primarySoft }]}>
                  {o.code}
                </Text>
              </View>
              <Text style={[styles.ordTitle, { color: colors.foreground }]}>{o.title}</Text>
              <Text style={[styles.ordSummary, { color: colors.mutedForeground }]}>
                {o.summary}
              </Text>
            </Card>
          ))}
        </View>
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
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 24,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  stepAction: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  stepDetail: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
    lineHeight: 17,
  },
  hotlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  hotlineIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  hotlineName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  hotlineNum: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  ordCard: {
    gap: 6,
  },
  ordHead: {
    flexDirection: "row",
  },
  ordCode: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: "hidden",
  },
  ordTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  ordSummary: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
  },
});
