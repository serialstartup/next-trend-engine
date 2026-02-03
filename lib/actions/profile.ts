"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { Platform, Niche, ContentStyle, Tone } from "@/lib/types";

export async function updateProfile(data: {
  full_name?: string;
  platforms?: Platform[];
  niches?: Niche[];
  content_style?: ContentStyle;
  tones?: Tone[];
}) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Not authenticated" };
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        ...data,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      return { error: error.message };
    }

    revalidatePath("/settings");
    revalidatePath("/dashboard");
    return { error: null };
  } catch {
    // Supabase not configured
    return { error: null };
  }
}

export async function completeOnboarding(data: {
  content_style: ContentStyle;
  tones: Tone[];
}) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: "Not authenticated" };
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        content_style: data.content_style,
        tones: data.tones,
        onboarding_completed: true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      return { error: error.message };
    }

    revalidatePath("/dashboard");
    return { error: null };
  } catch {
    // Supabase not configured
    return { error: null };
  }
}
