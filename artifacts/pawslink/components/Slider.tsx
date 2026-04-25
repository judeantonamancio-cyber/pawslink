import React, { useState } from "react";
import {
  GestureResponderEvent,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

interface SliderProps {
  value: number; // 1..max
  max?: number;
  onChange: (v: number) => void;
}

export function Slider({ value, max = 5, onChange }: SliderProps) {
  const colors = useColors();
  const [width, setWidth] = useState<number>(0);

  const handleEvent = (e: GestureResponderEvent) => {
    if (width <= 0) return;
    const x = e.nativeEvent.locationX;
    const ratio = Math.max(0, Math.min(1, x / width));
    const next = Math.max(1, Math.round(ratio * (max - 1)) + 1);
    if (next !== value) onChange(next);
  };

  const responder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: handleEvent,
    onPanResponderMove: handleEvent,
  });

  const fillRatio = (value - 1) / (max - 1);
  const knobLeft = width * fillRatio;

  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  };

  return (
    <View
      style={styles.outer}
      onLayout={onLayout}
      {...responder.panHandlers}
    >
      <View style={[styles.track, { backgroundColor: colors.muted }]} />
      <View
        style={[
          styles.fill,
          {
            width: width * fillRatio,
            backgroundColor: colors.primary,
          },
        ]}
      />
      <View
        style={[
          styles.knob,
          {
            left: knobLeft - 12,
            backgroundColor: colors.card,
            borderColor: colors.primary,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    height: 36,
    justifyContent: "center",
    paddingHorizontal: 0,
  },
  track: {
    height: 6,
    borderRadius: 3,
    width: "100%",
  },
  fill: {
    position: "absolute",
    left: 0,
    height: 6,
    borderRadius: 3,
  },
  knob: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    top: 6,
  },
});
