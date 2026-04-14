import { useInfiniteQuery } from "@tanstack/react-query";
import { feedApi } from "../../../shared/api/feedApi";
import type { PostsResponse } from "../../../shared/types/api";

export function useFeedQuery() {
  return useInfiniteQuery<
    PostsResponse,
    Error,
    PostsResponse,
    string[],
    string | undefined
  >({
    queryKey: ["feed"],
    queryFn: ({ pageParam }) => feedApi.getPosts(pageParam),
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore && lastPage.data.nextCursor
        ? lastPage.data.nextCursor
        : undefined,
    initialPageParam: undefined,
  });
}
