import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import type { Post } from "../../../shared/types/api";
import { AuthorHeader } from "./AuthorHeader";
import { PaidLock } from "./PaidLock";
import { colors } from "../../../shared/tokens/colors";
import { spacing } from "../../../shared/tokens/spacing";
import { typography } from "../../../shared/tokens/typography";

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <View style={styles.card}>
      <AuthorHeader author={post.author} />

      {post.coverUrl ? (
        <Image
          source={{ uri: post.coverUrl }}
          style={styles.cover}
          resizeMode="cover"
        />
      ) : null}

      <View style={styles.content}>
        {post.title ? (
          <Text style={styles.title} numberOfLines={2}>
            {post.title}
          </Text>
        ) : null}

        {post.tier === "paid" ? (
          <PaidLock />
        ) : post.preview ? (
          <Text style={styles.preview} numberOfLines={3} testID="post-preview">
            {post.preview}
          </Text>
        ) : null}
      </View>

      <View style={styles.footer}>
        <View style={styles.counter}>
          <Text style={styles.counterIcon}>❤️</Text>
          <Text style={styles.counterText} testID="likes-count">
            {post.likesCount}
          </Text>
        </View>
        <View style={styles.counter}>
          <Text style={styles.counterIcon}>💬</Text>
          <Text style={styles.counterText} testID="comments-count">
            {post.commentsCount}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    marginBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cover: {
    width: "100%",
    height: 200,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  title: {
    ...typography.postTitle,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  preview: {
    ...typography.postPreview,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  counterIcon: {
    fontSize: 14,
  },
  counterText: {
    ...typography.counter,
    color: colors.textSecondary,
  },
});
