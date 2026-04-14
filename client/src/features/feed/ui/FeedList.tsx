import React from "react";
import {
  FlatList,
  RefreshControl,
  ActivityIndicator,
  View,
  StyleSheet,
} from "react-native";
import type { Post } from "../../../shared/types/api";
import { PostCard } from "../../../entities/post";
import { colors } from "../../../shared/tokens/colors";
import { spacing } from "../../../shared/tokens/spacing";

interface FeedListProps {
  posts: Post[];
  isRefreshing: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
}

export const FeedList: React.FC<FeedListProps> = ({
  posts,
  isRefreshing,
  isFetchingNextPage,
  hasNextPage,
  onRefresh,
  onEndReached,
}) => {
  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostCard post={item} />}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
      onEndReached={hasNextPage ? onEndReached : undefined}
      onEndReachedThreshold={0.3}
      ListFooterComponent={
        isFetchingNextPage ? (
          <View style={styles.footer}>
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : null
      }
      contentContainerStyle={styles.content}
    />
  );
};

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  footer: {
    padding: spacing.lg,
    alignItems: "center",
  },
});
