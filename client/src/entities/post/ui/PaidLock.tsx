import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../../../shared/tokens/colors";
import { spacing } from "../../../shared/tokens/spacing";

export const PaidLock: React.FC = () => {
  return (
    <View style={styles.container} testID="paid-lock">
      <Text style={styles.icon}>🔒</Text>
      <Text style={styles.text}>Доступно по подписке</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  icon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  text: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: "500",
  },
});
