"use client";

import { createContext, useContext } from "react";
import type { Profile, UserQuota, Plan } from "@/lib/types";

interface AuthContextValue {
  profile: Profile | null;
  quota: UserQuota | null;
  plan: Plan | null;
}

const AuthContext = createContext<AuthContextValue>({
  profile: null,
  quota: null,
  plan: null,
});

export function AuthProvider({
  profile,
  quota,
  plan,
  children,
}: AuthContextValue & { children: React.ReactNode }) {
  return (
    <AuthContext.Provider value={{ profile, quota, plan }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
