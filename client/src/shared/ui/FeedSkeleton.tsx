import React from "react";
import { View, StyleSheet } from "react-native";
import { colors } from "../tokens/colors";
import { spacing } from "../tokens/spacing";

const SkeletonBox: React.FC<{
  width: number | string;
  height: number;
  borderRadius?: number;
}> = ({ width, height, borderRadius = 4 }) => (
  <View
    style={[styles.skeleton, { width: width as number, height, borderRadius }]}
  />
);

const PostSkeleton: React.FC = () => (
  <View style={styles.card}>
    <View style={styles.header}>
      <SkeletonBox width={36} height={36} borderRadius={18} />
      <SkeletonBox width={120} height={14} />
    </View>
    <SkeletonBox width="100%" height={200} borderRadius={0} />
    <View style={styles.content}>
      <SkeletonBox width="70%" height={16} />
      <View style={{ height: spacing.xs }} />
      <SkeletonBox width="100%" height={14} />
      <View style={{ height: spacing.xs }} />
      <SkeletonBox width="80%" height={14} />
    </View>
    <View style={styles.footer}>
      <SkeletonBox width={50} height={14} />
      <SkeletonBox width={50} height={14} />
    </View>
  </View>
);

export const FeedSkeleton: React.FC = () => (
  <View testID="feed-skeleton">
    <PostSkeleton />
    <PostSkeleton />
    <PostSkeleton />
  </View>
);

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.skeleton,
  },
  card: {
    backgroundColor: colors.background,
    marginBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    gap: spacing.sm,
  },
  content: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  footer: {
    flexDirection: "row",
    padding: spacing.md,
    gap: spacing.md,
  },
});
