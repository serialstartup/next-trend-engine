"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import type { Profile, UserQuota, Plan } from "@/lib/types";

interface AuthContextValue {
  user: Profile | null;
  quota: UserQuota | null;
  plan: Plan | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  quota: null,
  plan: null,
  loading: true,
  signOut: async () => {},
});

interface AuthProviderProps {
  children: React.ReactNode;
  initialUser: Profile | null;
  initialQuota: UserQuota | null;
  initialPlan: Plan | null;
}

export function AuthProvider({
  children,
  initialUser,
  initialQuota,
  initialPlan,
}: AuthProviderProps) {
  const [user, setUser] = useState<Profile | null>(initialUser);
  const [quota, setQuota] = useState<UserQuota | null>(initialQuota);
  const [plan, setPlan] = useState<Plan | null>(initialPlan);
  const [loading, setLoading] = useState(true);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const fetchProfileData = async (userId: string) => {
    try {
      // Fetch profile from public.profiles
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profileError && profileError.code !== "PGRST116") {
        console.error("Error fetching profile:", profileError);
      } else if (profile) {
        setUser(profile as Profile);
      }

      // Fetch quota from public.user_quotas
      const { data: userQuota, error: quotaError } = await supabase
        .from("user_quotas")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (quotaError && quotaError.code !== "PGRST116") {
        console.error("Error fetching quota:", quotaError);
      } else if (userQuota) {
        setQuota(userQuota as UserQuota);
      }

      // Fetch plan details if plan_id exists
      if (profile?.plan_id) {
        const { data: planData, error: planError } = await supabase
          .from("plans")
          .select("*")
          .eq("id", profile.plan_id)
          .single();

        if (planError && planError.code !== "PGRST116") {
          console.error("Error fetching plan:", planError);
        } else if (planData) {
          setPlan(planData as Plan);
        }
      }
    } catch (error) {
      console.error("Error fetching profile data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
    setUser(null);
    setQuota(null);
    setPlan(null);
    window.location.href = "/";
  };

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchProfileData(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Subscribe to auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchProfileData(session.user.id);
      } else {
        setUser(null);
        setQuota(null);
        setPlan(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, quota, plan, loading, signOut: handleSignOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
