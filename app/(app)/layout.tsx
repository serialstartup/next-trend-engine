import { Sidebar } from "@/components/app/sidebar";
import { TopBar } from "@/components/app/top-bar";
import { AuthProvider } from "@/lib/supabase/auth-context";
import { mockProfile, mockQuota, mockPlans } from "@/lib/mock-data";
import type { Profile, UserQuota, Plan } from "@/lib/types";

async function getAuthData(): Promise<{
  profile: Profile | null;
  quota: UserQuota | null;
  plan: Plan | null;
}> {
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { profile: mockProfile, quota: mockQuota, plan: mockPlans[2] };
    }

    const [{ data: profile }, { data: quota }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase.from("user_quotas").select("*").eq("user_id", user.id).single(),
    ]);

    let plan: Plan | null = null;
    if (profile?.plan_id) {
      const { data } = await supabase
        .from("plans")
        .select("*")
        .eq("id", profile.plan_id)
        .single();
      plan = data;
    }

    return {
      profile: profile ?? mockProfile,
      quota: quota ?? mockQuota,
      plan: plan ?? mockPlans[2],
    };
  } catch {
    // Supabase not configured – use mock data
    return { profile: mockProfile, quota: mockQuota, plan: mockPlans[2] };
  }
}

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile, quota, plan } = await getAuthData();

  return (
    <AuthProvider profile={profile} quota={quota} plan={plan}>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-y-auto bg-muted/30 p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
