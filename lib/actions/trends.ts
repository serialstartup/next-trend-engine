"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { Trend, TrendItem, Niche, Platform } from "@/lib/types";

export async function getTrends(options?: {
  platform?: Platform;
  niche?: Niche;
  limit?: number;
  offset?: number;
}) {
  try {
    const supabase = await createClient();
    
    let query = supabase
      .from("trends")
      .select(`
        *,
        source:source_id (url, metadata)
      `)
      .eq("platform", options?.platform ?? "tiktok")
      .order("created_at", { ascending: false })
      .range(options?.offset ?? 0, (options?.offset ?? 0) + (options?.limit ?? 20) - 1);

    if (options?.niche) {
      query = query.contains("niches", [options.niche]);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching trends:", error);
      return { data: null, error: error.message };
    }

    return { data: data as Trend[], error: null };
  } catch (error) {
    console.error("Unexpected error fetching trends:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function getTrendById(id: string) {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from("trends")
      .select(`
        *,
        source:source_id (url, metadata),
        trend_items (*)
      `)
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching trend:", error);
      return { data: null, error: error.message };
    }

    return { data: data as Trend & { trend_items: TrendItem[] }, error: null };
  } catch (error) {
    console.error("Unexpected error fetching trend:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function getTrendHistory(id: string, days: number = 7) {
  try {
    const supabase = await createClient();
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await supabase
      .from("trend_items")
      .select("*")
      .eq("trend_id", id)
      .gte("timestamp", startDate.toISOString())
      .order("timestamp", { ascending: true });

    if (error) {
      console.error("Error fetching trend history:", error);
      return { data: null, error: error.message };
    }

    return { data: data as TrendItem[], error: null };
  } catch (error) {
    console.error("Unexpected error fetching trend history:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function searchTrends(query: string, limit: number = 10) {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from("trends")
      .select("*")
      .ilike("title", `%${query}%`)
      .limit(limit);

    if (error) {
      console.error("Error searching trends:", error);
      return { data: null, error: error.message };
    }

    return { data: data as Trend[], error: null };
  } catch (error) {
    console.error("Unexpected error searching trends:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function getTrendingNow(limit: number = 10) {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from("trends")
      .select(`
        *,
        source:source_id (url, metadata)
      `)
      .in("momentum", ["early_trend", "rising", "exploding"])
      .order("growth_percent", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error fetching trending now:", error);
      return { data: null, error: error.message };
    }

    return { data: data as Trend[], error: null };
  } catch (error) {
    console.error("Unexpected error fetching trending now:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function refreshTrendData(trendId: string) {
  try {
    // This would typically trigger an Apify scrape
    // For now, we'll just revalidate the cache
    revalidatePath(`/dashboard/trends/${trendId}`);
    revalidatePath("/dashboard");
    
    return { success: true, error: null };
  } catch (error) {
    console.error("Error refreshing trend data:", error);
    return { success: false, error: "Failed to refresh trend data" };
  }
}
