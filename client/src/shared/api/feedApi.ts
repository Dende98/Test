import { apiClient } from "./client";
import type { PostsResponse } from "../types/api";

export const feedApi = {
  getPosts: async (cursor?: string): Promise<PostsResponse> => {
    const params: Record<string, string | number> = { limit: 10 };
    if (cursor) params.cursor = cursor;

    const response = await apiClient.get<PostsResponse>("/posts", { params });
    return response.data;
  },
};
