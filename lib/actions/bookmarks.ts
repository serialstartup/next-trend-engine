"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { Bookmark, Trend } from "@/lib/types";

export async function getBookmarks() {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from("bookmarks")
      .select(`
        *,
        trend:trends (
          id,
          title,
          description,
          platform,
          momentum,
          growth_percent,
          thumbnail_url,
          niches
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching bookmarks:", error);
      return { data: null, error: error.message };
    }

    return { data: data as (Bookmark & { trend: Trend })[], error: null };
  } catch (error) {
    console.error("Unexpected error fetching bookmarks:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function addBookmark(trendId: string) {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { data: null, error: "You must be logged in to bookmark trends" };
    }

    // Check if already bookmarked
    const { data: existing } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id)
      .eq("trend_id", trendId)
      .single();

    if (existing) {
      return { data: null, error: "Trend is already bookmarked" };
    }

    const { data, error } = await supabase
      .from("bookmarks")
      .insert({
        user_id: user.id,
        trend_id: trendId,
      })
      .select()
      .single();

    if (error) {
      console.error("Error adding bookmark:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/trends");

    return { data: data as Bookmark, error: null };
  } catch (error) {
    console.error("Unexpected error adding bookmark:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function removeBookmark(trendId: string) {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { data: null, error: "You must be logged in to remove bookmarks" };
    }

    const { error } = await supabase
      .from("bookmarks")
      .delete()
      .eq("user_id", user.id)
      .eq("trend_id", trendId);

    if (error) {
      console.error("Error removing bookmark:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/trends");
    revalidatePath("/bookmarks");

    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error removing bookmark:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function isBookmarked(trendId: string): Promise<boolean> {
  try {
    const supabase = await createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return false;
    }

    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id)
      .eq("trend_id", trendId)
      .single();

    return !!data;
  } catch (error) {
    console.error("Error checking bookmark status:", error);
    return false;
  }
}

export async function getBookmarkCount(trendId: string): Promise<number> {
  try {
    const supabase = await createClient();
    
    const { count } = await supabase
      .from("bookmarks")
      .select("*", { count: "exact", head: true })
      .eq("trend_id", trendId);

    return count ?? 0;
  } catch (error) {
    console.error("Error getting bookmark count:", error);
    return 0;
  }
}
