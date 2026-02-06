"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Trend, TrendItem } from "@/lib/types";

// Query Keys
export const trendKeys = {
  all: ["trends"] as const,
  lists: () => [...trendKeys.all, "list"] as const,
  list: (filters: Record<string, unknown>) =>
    [...trendKeys.lists(), filters] as const,
  details: () => [...trendKeys.all, "detail"] as const,
  detail: (id: string) => [...trendKeys.details(), id] as const,
  history: (id: string) => [...trendKeys.detail(id), "history"] as const,
  trending: () => [...trendKeys.all, "trending"] as const,
};

// Fetch Trends
async function fetchTrends(filters?: {
  platform?: string;
  niche?: string;
  limit?: number;
  offset?: number;
}): Promise<Trend[]> {
  const params = new URLSearchParams();
  if (filters?.platform) params.set("platform", filters.platform);
  if (filters?.niche) params.set("niche", filters.niche);
  if (filters?.limit) params.set("limit", String(filters.limit));
  if (filters?.offset) params.set("offset", String(filters.offset));

  const response = await fetch(`/api/trends?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch trends");
  return response.json();
}

// Fetch Single Trend
async function fetchTrend(id: string): Promise<Trend & { items: TrendItem[] }> {
  const response = await fetch(`/api/trends/${id}`);
  if (!response.ok) throw new Error("Failed to fetch trend");
  return response.json();
}

// Fetch Trend History
async function fetchTrendHistory(id: string, days: number = 7): Promise<TrendItem[]> {
  const response = await fetch(`/api/trends/${id}/history?days=${days}`);
  if (!response.ok) throw new Error("Failed to fetch trend history");
  return response.json();
}

// Hook: Get All Trends
export function useTrends(filters?: {
  platform?: string;
  niche?: string;
  limit?: number;
}) {
  return useQuery({
    queryKey: trendKeys.list(filters ?? {}),
    queryFn: () => fetchTrends(filters),
    staleTime: 60 * 1000, // 1 minute
  });
}

// Hook: Get Single Trend
export function useTrend(id: string) {
  return useQuery({
    queryKey: trendKeys.detail(id),
    queryFn: () => fetchTrend(id),
    enabled: !!id,
  });
}

// Hook: Get Trend History
export function useTrendHistory(id: string, days: number = 7) {
  return useQuery({
    queryKey: trendKeys.history(id),
    queryFn: () => fetchTrendHistory(id, days),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Mutation: Refresh Trend Data
export function useRefreshTrend() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (trendId: string) => {
      const response = await fetch(`/api/trends/${trendId}/refresh`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to refresh trend");
      return response.json();
    },
    onSuccess: (_, trendId) => {
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: trendKeys.detail(trendId) });
      queryClient.invalidateQueries({ queryKey: trendKeys.lists() });
    },
  });
}

// Mutation: Bookmark Trend
export function useBookmarkTrend() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ trendId, action }: { trendId: string; action: "add" | "remove" }) => {
      const response = await fetch(`/api/trends/${trendId}/bookmark`, {
        method: action === "add" ? "POST" : "DELETE",
      });
      if (!response.ok) throw new Error(`Failed to ${action} bookmark`);
      return response.json();
    },
    onSuccess: (_, { trendId }) => {
      queryClient.invalidateQueries({ queryKey: trendKeys.detail(trendId) });
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });
}

// Prefetch Trend
export function usePrefetchTrend(id: string) {
  const queryClient = useQueryClient();

  return () => {
    if (!queryClient.getQueryData(trendKeys.detail(id))) {
      queryClient.prefetchQuery({
        queryKey: trendKeys.detail(id),
        queryFn: () => fetchTrend(id),
      });
    }
  };
}
