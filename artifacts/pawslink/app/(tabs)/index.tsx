import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PetAvatar } from "@/components/PetAvatar";
import { ScreenHeader } from "@/components/ScreenHeader";
import { PETS } from "@/constants/data";
import { roleLabel, useRole } from "@/contexts/RoleContext";
import { useColors } from "@/hooks/useColors";

interface ActionItem {
  href: string;
  title: string;
  desc: string;
  icon: React.ComponentProps<typeof Feather>["name"];
  tint: string;
  bg: string;
}

export default function DashboardScreen() {
  const colors = useColors();
  const router = useRouter();
  const { role } = useRole();
  const myPets = PETS.filter((p) => p.isMine);

  const actions: ActionItem[] = [
    {
      href: "/scan",
      title: "Scan Pet ID",
      desc: "QR or NFC tag lookup",
      icon: "maximize",
      tint: colors.primary,
      bg: colors.primarySoft,
    },
    {
      href: "/adopt",
      title: "Adoption Bridge",
      desc: "Find your perfect match",
      icon: "heart",
      tint: "#be185d",
      bg: "#fce7f3",
    },
    {
      href: "/my-pets",
      title: "My Pets",
      desc: `${myPets.length} registered`,
      icon: "bookmark",
      tint: "#1d4ed8",
      bg: "#dbeafe",
    },
    {
      href: "/community",
      title: "Community Welfare",
      desc: "Ordinances & hotlines",
      icon: "book-open",
      tint: "#92400e",
      bg: colors.accentSoft,
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="PawsLink" subtitle="CAVD Butuan" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 100 : 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greeting}>
          <Text style={[styles.hello, { color: colors.foreground }]}>Hello, Juan</Text>
          <Text style={[styles.subhello, { color: colors.mutedForeground }]}>
            Signed in as {roleLabel(role)}
          </Text>
        </View>

        <View style={styles.grid}>
          {actions.map((a) => (
            <Pressable
              key={a.href}
              onPress={() => router.push(a.href as never)}
              style={({ pressed }) => [styles.actionWrap, { opacity: pressed ? 0.7 : 1 }]}
              testID={`action-${a.icon}`}
            >
              <Card style={styles.actionCard}>
                <View style={[styles.iconBubble, { backgroundColor: a.bg }]}>
                  <Feather name={a.icon} size={22} color={a.tint} />
                </View>
                <Text style={[styles.actionTitle, { color: colors.foreground }]} numberOfLines={1}>
                  {a.title}
                </Text>
                <Text style={[styles.actionDesc, { color: colors.mutedForeground }]} numberOfLines={2}>
                  {a.desc}
                </Text>
              </Card>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHead}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
            MY RECENT PETS
          </Text>
          <Pressable onPress={() => router.push("/my-pets")} testID="link-view-all">
            <Text style={[styles.viewAll, { color: colors.primary }]}>View all</Text>
          </Pressable>
        </View>

        <View style={{ gap: 8 }}>
          {myPets.slice(0, 3).map((p) => (
            <Pressable
              key={p.id}
              onPress={() => router.push(`/pet/${p.id}`)}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              testID={`mini-pet-${p.id}`}
            >
              <Card style={styles.miniRow}>
                <PetAvatar id={p.id} name={p.name} species={p.species} size={40} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.miniName, { color: colors.foreground }]}>{p.name}</Text>
                  <Text style={[styles.miniMeta, { color: colors.mutedForeground }]} numberOfLines={1}>
                    #{p.id} · {p.breed}
                  </Text>
                </View>
                <Badge
                  label={p.vaxStatus}
                  variant={
                    p.vaxStatus === "Current" ? "primary" :
                    p.vaxStatus === "Due Soon" ? "accent" : "destructive"
                  }
                />
              </Card>
            </Pressable>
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
  greeting: { marginBottom: 16 },
  hello: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  subhello: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
  },
  actionWrap: {
    width: "48.5%",
  },
  actionCard: {
    minHeight: 130,
    gap: 10,
    justifyContent: "flex-start",
  },
  iconBubble: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  actionDesc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 16,
  },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.7,
  },
  viewAll: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  miniRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  miniName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  miniMeta: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
});
