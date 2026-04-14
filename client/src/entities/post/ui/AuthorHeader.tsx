import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import type { Author } from "../../../shared/types/api";
import { colors } from "../../../shared/tokens/colors";
import { spacing } from "../../../shared/tokens/spacing";
import { typography } from "../../../shared/tokens/typography";

interface AuthorHeaderProps {
  author: Author;
}

export const AuthorHeader: React.FC<AuthorHeaderProps> = ({ author }) => {
  return (
    <View style={styles.container}>
      {author.avatarUrl ? (
        <Image source={{ uri: author.avatarUrl }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback]}>
          <Text style={styles.avatarInitial}>
            {author.displayName.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}
      <Text style={styles.name}>{author.displayName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: spacing.sm,
  },
  avatarFallback: {
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
  name: {
    ...typography.authorName,
    color: colors.textPrimary,
  },
});
