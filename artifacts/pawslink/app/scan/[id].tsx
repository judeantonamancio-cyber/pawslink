import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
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
import {
  getPet,
  getScanLogs,
  getVaxLogs,
  maskName,
  maskPhone,
} from "@/constants/data";
import { roleLabel, roleTier, useRole } from "@/contexts/RoleContext";
import { useColors } from "@/hooks/useColors";

export default function ScanResultScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { role } = useRole();
  const tier = roleTier(role);
  const pet = getPet(id || "");
  const [logModal, setLogModal] = useState<boolean>(false);
  const [loggedToday, setLoggedToday] = useState<boolean>(false);

  if (!pet) {
    return (
      <>
        <Stack.Screen options={{ title: "Not Found" }} />
        <View style={[styles.notFound, { backgroundColor: colors.background }]}>
          <Feather name="alert-circle" size={36} color={colors.mutedForeground} />
          <Text style={[styles.notFoundText, { color: colors.foreground }]}>Pet ID not found</Text>
        </View>
      </>
    );
  }

  const vaxLogs = getVaxLogs(pet.id);
  const scanLogs = getScanLogs(pet.id);

  const ownerDisplay = tier >= 2 ? pet.owner : maskName(pet.owner);
  const contactDisplay = tier >= 2 ? pet.ownerContact : maskPhone(pet.ownerContact);

  const vaxVariant =
    pet.vaxStatus === "Current" ? "primary" :
    pet.vaxStatus === "Due Soon" ? "accent" : "destructive";

  const tierTint =
    role === "vet" ? colors.vet :
    role === "admin" ? colors.admin : colors.civilian;

  const confirmLog = () => {
    setLoggedToday(true);
    setLogModal(false);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: `#${pet.id}` }} />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.scroll}
      >
        {/* Tier banner */}
        <View
          style={[
            styles.tierBanner,
            { backgroundColor: tierTint + "15", borderColor: tierTint + "55" },
          ]}
        >
          <Feather name="shield" size={18} color={tierTint} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.tierTitle, { color: colors.foreground }]}>
              Scan Successful · Tier {tier} Access
            </Text>
            <Text style={[styles.tierSub, { color: colors.mutedForeground }]} numberOfLines={1}>
              Viewing as {roleLabel(role)}
            </Text>
          </View>
        </View>

        {/* Header */}
        <Card style={styles.headerCard}>
          <PetAvatar id={pet.id} name={pet.name} species={pet.species} size={64} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={styles.headerTop}>
              <Text style={[styles.petName, { color: colors.foreground }]}>{pet.name}</Text>
              <Badge label={pet.vaxStatus} variant={vaxVariant} />
            </View>
            <Text style={[styles.petSub, { color: colors.mutedForeground }]} numberOfLines={1}>
              {pet.breed} · {pet.sex} · {pet.age}
            </Text>
            <View style={styles.idRow}>
              <Text style={[styles.idChip, { color: colors.foreground, backgroundColor: colors.muted }]}>
                #{pet.id}
              </Text>
              <Text style={[styles.chipMicro, { color: colors.mutedForeground }]} numberOfLines={1}>
                {pet.microchip}
              </Text>
            </View>
          </View>
        </Card>

        {/* Biodata */}
        <SectionHeader icon="file-text" label="REGISTERED BIODATA" />
        <Card style={{ gap: 10 }}>
          <Row label="Pet ID" value={`#${pet.id}`} />
          <Row label="Name" value={pet.name} />
          <Row label="Owner" value={ownerDisplay} muted={tier < 2} />
          <Row label="Contact" value={contactDisplay} muted={tier < 2} />
          {tier >= 2 ? <Row label="Color" value={pet.color} /> : null}
          {tier < 2 ? (
            <Text style={[styles.maskNote, { color: colors.mutedForeground }]}>
              Owner details masked. Report a stray below to alert CAVD.
            </Text>
          ) : null}
        </Card>

        {/* Health */}
        <SectionHeader icon="activity" label="HEALTH STATUS" />
        <Card style={{ gap: 10 }}>
          <Row label="Rabies Vax" value={pet.vaxStatus} valueColor={
            pet.vaxStatus === "Current" ? colors.primary :
            pet.vaxStatus === "Due Soon" ? "#92400e" : colors.destructive
          } />
          {tier >= 2 ? (
            <>
              <Row label="Last Dose" value={pet.vaxLastDose} />
              <Row label="Next Due" value={pet.vaxNextDose} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Text style={[styles.subhead, { color: colors.mutedForeground }]}>
                FULL EMR ({vaxLogs.length} entries)
              </Text>
              {vaxLogs.length === 0 ? (
                <Text style={[styles.empty, { color: colors.mutedForeground }]}>
                  No medical entries yet.
                </Text>
              ) : (
                vaxLogs.map((v, i) => (
                  <View
                    key={`${v.date}-${i}`}
                    style={[styles.emrRow, { borderColor: colors.border }]}
                  >
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={[styles.emrTitle, { color: colors.foreground }]} numberOfLines={1}>
                        {v.vaccine}
                      </Text>
                      <Text style={[styles.emrMeta, { color: colors.mutedForeground }]} numberOfLines={2}>
                        {v.vetName} · {v.clinic} · #{v.batchNo}
                      </Text>
                    </View>
                    <Text style={[styles.emrDate, { color: colors.mutedForeground }]}>{v.date}</Text>
                  </View>
                ))
              )}
              {loggedToday ? (
                <View
                  style={[styles.emrRow, { borderColor: colors.primary, backgroundColor: colors.primarySoft }]}
                >
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.emrTitle, { color: colors.primary }]}>
                      Anti-Rabies (logged today)
                    </Text>
                    <Text style={[styles.emrMeta, { color: colors.foreground }]}>
                      You · CAVD Vet Office
                    </Text>
                  </View>
                  <Feather name="check-circle" size={18} color={colors.primary} />
                </View>
              ) : null}
              <Pressable
                onPress={() => setLogModal(true)}
                style={({ pressed }) => [
                  styles.logBtn,
                  { backgroundColor: colors.vet, opacity: pressed ? 0.85 : 1 },
                ]}
                testID="button-log-vaccination"
              >
                <Feather name="plus-circle" size={16} color="#ffffff" />
                <Text style={styles.logBtnText}>Log New Vaccination</Text>
              </Pressable>
            </>
          ) : (
            <View style={styles.lockRow}>
              <Feather name="lock" size={14} color={colors.mutedForeground} />
              <Text style={[styles.lockText, { color: colors.mutedForeground }]}>
                Detailed EMR hidden. Visit the registered vet for full history.
              </Text>
            </View>
          )}
        </Card>

        {/* GPS audit (admin only) */}
        <SectionHeader icon="map-pin" label="IOT SCAN TRACKING" />
        <Card style={{ gap: 10 }}>
          {tier >= 3 ? (
            scanLogs.map((s, i) => (
              <View
                key={`${s.ts}-${i}`}
                style={[styles.gpsRow, { borderColor: colors.border }]}
              >
                <View style={[styles.gpsDot, { backgroundColor: colors.admin }]} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.gpsLoc, { color: colors.foreground }]} numberOfLines={1}>
                    {s.location}
                  </Text>
                  <Text style={[styles.gpsMeta, { color: colors.mutedForeground }]} numberOfLines={1}>
                    by {s.scannedBy}
                  </Text>
                </View>
                <Text style={[styles.gpsTs, { color: colors.mutedForeground }]}>{s.ts}</Text>
              </View>
            ))
          ) : (
            <View style={styles.lockRow}>
              <Feather name="lock" size={14} color={colors.mutedForeground} />
              <Text style={[styles.lockText, { color: colors.mutedForeground }]}>
                GPS audit trail visible to CAVD Admin only.
              </Text>
            </View>
          )}
        </Card>

        {/* Stray report (civilian) */}
        {tier === 1 ? (
          <Pressable
            onPress={() =>
              Alert.alert("Stray reported", "CAVD has been alerted. Thank you for helping.")
            }
            style={({ pressed }) => [
              styles.reportBtn,
              { backgroundColor: colors.destructive, opacity: pressed ? 0.85 : 1 },
            ]}
            testID="button-report-stray"
          >
            <Feather name="alert-triangle" size={16} color="#ffffff" />
            <Text style={styles.reportBtnText}>Report as Stray</Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {/* Log vaccination modal */}
      <Modal
        visible={logModal}
        transparent
        animationType="fade"
        onRequestClose={() => setLogModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modal, { backgroundColor: colors.card }]}>
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>
              Log Anti-Rabies Vaccination
            </Text>
            <Text style={[styles.modalSub, { color: colors.mutedForeground }]}>
              Confirm logging today's dose for {pet.name}. This action is auditable and
              attributed to your vet ID.
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setLogModal(false)}
                style={({ pressed }) => [
                  styles.modalBtnGhost,
                  { borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
                ]}
                testID="button-cancel-log"
              >
                <Text style={[styles.modalBtnGhostText, { color: colors.foreground }]}>
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={confirmLog}
                style={({ pressed }) => [
                  styles.modalBtn,
                  { backgroundColor: colors.vet, opacity: pressed ? 0.85 : 1 },
                ]}
                testID="button-confirm-log"
              >
                <Text style={styles.modalBtnText}>Confirm</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

function SectionHeader({ icon, label }: { icon: React.ComponentProps<typeof Feather>["name"]; label: string }) {
  const colors = useColors();
  return (
    <View style={styles.sectionHead}>
      <Feather name={icon} size={12} color={colors.mutedForeground} />
      <Text style={[styles.sectionHeadText, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

function Row({
  label,
  value,
  muted,
  valueColor,
}: {
  label: string;
  value: string;
  muted?: boolean;
  valueColor?: string;
}) {
  const colors = useColors();
  return (
    <View style={styles.kvRow}>
      <Text style={[styles.kvLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <Text
        style={[
          styles.kvValue,
          { color: valueColor || colors.foreground, fontStyle: muted ? "italic" : "normal" },
        ]}
        numberOfLines={1}
      >
        {value}
      </Text>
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
  tierBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderWidth: StyleSheet.hairlineWidth,
  },
  tierTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  tierSub: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 1,
  },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  petName: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  petSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  idRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  idChip: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  chipMicro: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    flexShrink: 1,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 6,
    marginBottom: -4,
  },
  sectionHeadText: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.7,
  },
  kvRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  kvLabel: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  kvValue: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    flexShrink: 1,
    textAlign: "right",
  },
  maskNote: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    marginTop: 4,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 4,
  },
  subhead: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.6,
  },
  emrRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
  },
  emrTitle: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  emrMeta: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  emrDate: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginLeft: 6,
  },
  empty: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingVertical: 8,
  },
  logBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 4,
  },
  logBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  lockRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  lockText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    flexShrink: 1,
  },
  gpsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
  },
  gpsDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  gpsLoc: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  gpsMeta: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  gpsTs: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
  },
  reportBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  reportBtnText: {
    color: "#ffffff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.55)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modal: {
    width: "100%",
    maxWidth: 400,
    padding: 20,
    borderRadius: 16,
    gap: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  modalSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },
  modalActions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  modalBtnGhost: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  modalBtnGhostText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  modalBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
