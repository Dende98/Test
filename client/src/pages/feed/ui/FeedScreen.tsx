import React, { useCallback } from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import { observer } from "mobx-react-lite";
import { useFeedQuery, feedStore, FeedList } from "../../../features/feed";
import { FeedSkeleton, ErrorState } from "../../../shared/ui";
import type { Post } from "../../../shared/types/api";
import { colors } from "../../../shared/tokens/colors";

export const FeedScreen: React.FC = observer(() => {
  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFeedQuery();

  const posts: Post[] = data?.pages.flatMap((page) => page.data.posts) ?? [];

  const handleRefresh = useCallback(async () => {
    feedStore.setRefreshing(true);
    await refetch();
    feedStore.setRefreshing(false);
  }, [refetch]);

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <FeedSkeleton />
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorState onRetry={refetch} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FeedList
        posts={posts}
        isRefreshing={feedStore.isRefreshing}
        isFetchingNextPage={isFetchingNextPage}
        hasNextPage={!!hasNextPage}
        onRefresh={handleRefresh}
        onEndReached={handleEndReached}
      />
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
