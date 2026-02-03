"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Search, LogOut } from "lucide-react";
import { MobileSidebar } from "./sidebar";
import { useAuth } from "@/lib/supabase/auth-context";
import { mockProfile } from "@/lib/mock-data";
import { signOut } from "@/lib/actions/auth";

export function TopBar() {
  const { profile } = useAuth();
  const p = profile ?? mockProfile;

  const initials = p.full_name
    ? p.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
    : "U";

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-white px-4 lg:px-6">
      <MobileSidebar />

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search trends, niches, or creators..."
          className="pl-9"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-2">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium">{p.full_name}</p>
            <p className="text-xs text-muted-foreground uppercase">Creator</p>
          </div>
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-muted text-sm">{initials}</AvatarFallback>
          </Avatar>
        </div>

        <form action={signOut}>
          <Button variant="ghost" size="icon" type="submit" title="Sign out">
            <LogOut className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </header>
  );
}
