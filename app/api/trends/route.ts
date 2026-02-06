import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { mockTrends } from "@/lib/mock-data";
import type { Trend } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const platform = searchParams.get("platform");
    const niche = searchParams.get("niche");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Check if Supabase is configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const hasSupabase = supabaseUrl && !supabaseUrl.includes("your-project");

    if (!hasSupabase) {
      // Return mock data if Supabase is not configured
      let filteredTrends = [...mockTrends];

      if (platform) {
        filteredTrends = filteredTrends.filter((t) => t.platform === platform);
      }

      if (niche) {
        filteredTrends = filteredTrends.filter((t) =>
          (t.niches as string[]).includes(niche)
        );
      }

      const paginatedTrends = filteredTrends.slice(offset, offset + limit);

      return NextResponse.json(paginatedTrends, {
        headers: {
          // Cache for 1 minute on CDN, revalidate after 5 minutes
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      });
    }

    // Fetch from Supabase
    const supabase = await createClient();

    let query = supabase
      .from("trends")
      .select(`
        *,
        source:source_id (url, metadata)
      `)
      .range(offset, offset + limit - 1)
      .order("created_at", { ascending: false });

    if (platform) {
      query = query.eq("platform", platform);
    }

    if (niche) {
      query = query.contains("niches", [niche]);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      // Fall back to mock data
      return NextResponse.json(mockTrends.slice(0, limit), {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      });
    }

    return NextResponse.json(data as Trend[], {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch trends" },
      { status: 500 }
    );
  }
}
