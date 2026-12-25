
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";

type Props = {
  title: string;
  description: string;
  symbol: string;
};

export default function PlaceholderScreen({
  title,
  description,
  symbol,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.symbol}>{symbol}</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxxl,
  },
  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  symbol: {
    fontSize: 32,
    color: colors.primaryLight,
  },
  title: {
    color: colors.text,
    fontSize: 25,
    fontFamily: "Inter_700Bold",
    marginBottom: spacing.sm,
  },
  description: {
    color: colors.textMuted,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
});
