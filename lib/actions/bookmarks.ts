"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleBookmark(trendId: string) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Not authenticated", bookmarked: false };
    }

    // Check if bookmark exists
    const { data: existing } = await supabase
      .from("bookmarks")
      .select("id")
      .eq("user_id", user.id)
      .eq("trend_id", trendId)
      .single();

    if (existing) {
      // Remove bookmark
      await supabase.from("bookmarks").delete().eq("id", existing.id);
      revalidatePath("/dashboard");
      return { error: null, bookmarked: false };
    } else {
      // Add bookmark
      const { error } = await supabase
        .from("bookmarks")
        .insert({ user_id: user.id, trend_id: trendId });

      if (error) {
        return { error: error.message, bookmarked: false };
      }

      revalidatePath("/dashboard");
      return { error: null, bookmarked: true };
    }
  } catch {
    // Supabase not configured
    return { error: null, bookmarked: false };
  }
}
