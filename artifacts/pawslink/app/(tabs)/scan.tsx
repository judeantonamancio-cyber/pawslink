import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Card } from "@/components/Card";
import { ScreenHeader } from "@/components/ScreenHeader";
import { PETS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function ScannerScreen() {
  const colors = useColors();
  const router = useRouter();
  const [scanning, setScanning] = useState<boolean>(false);
  const [manualId, setManualId] = useState<string>("");
  const [error, setError] = useState<string>("");

  const scanLine = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (scanning) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(scanLine, {
            toValue: 1,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scanLine, {
            toValue: 0,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      const t = setTimeout(() => {
        loop.stop();
        setScanning(false);
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        }
        router.push(`/scan/PL-8892`);
      }, 2400);
      return () => {
        clearTimeout(t);
        loop.stop();
      };
    }
  }, [scanning, router, scanLine]);

  const startScan = () => {
    setError("");
    setScanning(true);
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
  };

  const submitManual = () => {
    const id = manualId.trim().toUpperCase().replace(/^#/, "");
    if (!id) {
      setError("Enter a Pet ID like PL-8892");
      return;
    }
    const found = PETS.find((p) => p.id === id);
    if (!found) {
      setError(`No pet found for #${id}`);
      return;
    }
    setError("");
    router.push(`/scan/${id}`);
  };

  const translateY = scanLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Pet ID Scanner" subtitle="QR or NFC tag" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 100 : 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.viewport, { borderColor: colors.border, backgroundColor: "#0f172a" }]}>
          {scanning ? (
            <Animated.View
              style={[
                styles.scanLine,
                { backgroundColor: colors.primary, transform: [{ translateY }] },
              ]}
            />
          ) : null}
          <View style={[styles.cornerTL, { borderColor: colors.primary }]} />
          <View style={[styles.cornerTR, { borderColor: colors.primary }]} />
          <View style={[styles.cornerBL, { borderColor: colors.primary }]} />
          <View style={[styles.cornerBR, { borderColor: colors.primary }]} />
          <View style={styles.viewportInner}>
            <Feather name="maximize" size={56} color="#475569" />
            <Text style={styles.viewportText}>
              {scanning ? "Reading tag..." : "Point camera at QR or hold NFC tag"}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={startScan}
          disabled={scanning}
          style={({ pressed }) => [
            styles.scanBtn,
            {
              backgroundColor: scanning ? colors.muted : colors.primary,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          testID="button-start-scan"
        >
          <Feather name={scanning ? "loader" : "zap"} size={18} color={scanning ? colors.mutedForeground : "#ffffff"} />
          <Text
            style={[
              styles.scanBtnText,
              { color: scanning ? colors.mutedForeground : "#ffffff" },
            ]}
          >
            {scanning ? "Scanning..." : "Start Scan"}
          </Text>
        </Pressable>

        <Card style={{ marginTop: 16, gap: 10 }}>
          <Text style={[styles.lookupLabel, { color: colors.mutedForeground }]}>
            OR ENTER PET ID MANUALLY
          </Text>
          <View style={styles.inputRow}>
            <TextInput
              value={manualId}
              onChangeText={setManualId}
              placeholder="PL-XXXX"
              placeholderTextColor={colors.mutedForeground}
              autoCapitalize="characters"
              style={[
                styles.input,
                { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background },
              ]}
              testID="input-manual-id"
            />
            <Pressable
              onPress={submitManual}
              style={({ pressed }) => [
                styles.lookupBtn,
                { backgroundColor: colors.foreground, opacity: pressed ? 0.8 : 1 },
              ]}
              testID="button-manual-lookup"
            >
              <Feather name="search" size={16} color="#ffffff" />
            </Pressable>
          </View>
          {error ? (
            <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
          ) : (
            <Text style={[styles.hint, { color: colors.mutedForeground }]}>
              Try PL-8892, PL-1024, or PL-5501
            </Text>
          )}
        </Card>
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
  viewport: {
    height: 280,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  viewportInner: {
    alignItems: "center",
    gap: 12,
  },
  viewportText: {
    color: "#94a3b8",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
    paddingHorizontal: 24,
  },
  scanLine: {
    position: "absolute",
    top: 30,
    left: "10%",
    right: "10%",
    height: 2,
    borderRadius: 1,
    opacity: 0.9,
  },
  cornerTL: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 22,
    height: 22,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 6,
  },
  cornerTR: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 22,
    height: 22,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 6,
  },
  cornerBL: {
    position: "absolute",
    bottom: 16,
    left: 16,
    width: 22,
    height: 22,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 6,
  },
  cornerBR: {
    position: "absolute",
    bottom: 16,
    right: 16,
    width: 22,
    height: 22,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 6,
  },
  scanBtn: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  scanBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  lookupLabel: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.7,
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
  },
  input: {
    flex: 1,
    height: 44,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  lookupBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  hint: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
});
