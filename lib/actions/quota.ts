"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { UserQuota, Plan } from "@/lib/types";

export async function getUserQuota() {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { data: null, error: "User not authenticated" };
    }

    const { data, error } = await supabase
      .from("user_quotas")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (error) {
      console.error("Error fetching quota:", error);
      return { data: null, error: error.message };
    }

    return { data: data as UserQuota, error: null };
  } catch (error) {
    console.error("Unexpected error fetching quota:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function getUserPlan() {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { data: null, error: "User not authenticated" };
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*, plan:plans(*)")
      .eq("id", user.id)
      .single();

    if (profileError) {
      console.error("Error fetching plan:", profileError);
      return { data: null, error: profileError.message };
    }

    return { data: profile.plan as Plan, error: null };
  } catch (error) {
    console.error("Unexpected error fetching plan:", error);
    return { data: null, error: "An unexpected error occurred" };
  }
}

export async function checkQuota(type: "trends" | "ai_credits" | "video_tokens") {
  try {
    const { data: quota, error } = await getUserQuota();
    
    if (error || !quota) {
      return { hasQuota: false, error };
    }

    const limits = {
      trends: quota.trends_limit,
      ai_credits: quota.ai_credits_limit,
      video_tokens: quota.video_tokens_limit,
    };

    const used = {
      trends: quota.trends_used,
      ai_credits: quota.ai_credits_used,
      video_tokens: quota.video_tokens_used,
    };

    const hasQuota = used[type] < limits[type];
    const remaining = limits[type] - used[type];

    return {
      hasQuota,
      remaining,
      limit: limits[type],
      used: used[type],
      error: null,
    };
  } catch (error) {
    console.error("Unexpected error checking quota:", error);
    return { hasQuota: false, error: "An unexpected error occurred" };
  }
}

export async function incrementQuota(type: "trends" | "ai_credits" | "video_tokens", amount: number = 1) {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    const column = `${type}_used`;

    const { data, error } = await supabase
      .from("user_quotas")
      .update({ [column]: Math.min(1000000, (await getCurrentValue(type, user.id)) + amount) })
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Error incrementing quota:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/trends");

    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error incrementing quota:", error);
    return { success: false, error: "An unexpected error occurred" };
  }
}

async function getCurrentValue(type: string, userId: string): Promise<number> {
  const supabase = await createClient();
  const column = `${type}_used`;
  
  const result = await supabase
    .from("user_quotas")
    .select(column)
    .eq("user_id", userId)
    .single();

  if (result.error || !result.data) return 0;
  
  const data = result.data as unknown as Record<string, number>;
  return data[column] ?? 0;
}

export async function resetQuotaIfNeeded() {
  try {
    const supabase = await createClient();
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    const { data: quota, error } = await supabase
      .from("user_quotas")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (error || !quota) {
      return { success: false, error: error?.message };
    }

    const resetDate = new Date(quota.reset_at);
    const now = new Date();

    if (now >= resetDate) {
      // Reset quota
      const { error: updateError } = await supabase
        .from("user_quotas")
        .update({
          trends_used: 0,
          ai_credits_used: 0,
          video_tokens_used: 0,
          reset_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        })
        .eq("user_id", user.id);

      if (updateError) {
        console.error("Error resetting quota:", updateError);
        return { success: false, error: updateError.message };
      }

      revalidatePath("/dashboard");
      return { success: true, reset: true, error: null };
    }

    return { success: true, reset: false, error: null };
  } catch (error) {
    console.error("Unexpected error checking quota reset:", error);
    return { success: false, error: "An unexpected error occurred" };
  }
}

export async function getQuotaPercentage(type: "trends" | "ai_credits" | "video_tokens"): Promise<number> {
  try {
    const { data: quota, error } = await getUserQuota();
    
    if (error || !quota) {
      return 0;
    }

    const limits = {
      trends: quota.trends_limit,
      ai_credits: quota.ai_credits_limit,
      video_tokens: quota.video_tokens_limit,
    };

    const used = {
      trends: quota.trends_used,
      ai_credits: quota.ai_credits_used,
      video_tokens: quota.video_tokens_used,
    };

    return Math.round((used[type] / limits[type]) * 100);
  } catch (error) {
    console.error("Unexpected error calculating quota percentage:", error);
    return 0;
  }
}
