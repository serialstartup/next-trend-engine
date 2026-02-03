"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  Swords,
  FileText,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/supabase/auth-context";
import { mockQuota } from "@/lib/mock-data";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Trends", href: "/dashboard", icon: TrendingUp },
  { label: "Audience", href: "/dashboard", icon: Users },
  { label: "Competitors", href: "/dashboard", icon: Swords },
  { label: "Reports", href: "/dashboard", icon: FileText },
];

function SidebarContent() {
  const pathname = usePathname();
  const { quota, plan } = useAuth();
  const q = quota ?? mockQuota;
  const quotaPercent = Math.round(
    (q.trends_used / q.trends_limit) * 100
  );

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 px-6 font-bold text-lg">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <TrendingUp className="h-5 w-5" />
        </div>
        Trend Engine
      </div>

      {/* Nav label */}
      <p className="px-6 text-xs font-semibold tracking-wider text-primary uppercase">
        Control Center
      </p>

      {/* Nav items */}
      <nav className="mt-2 flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href && item.label === "Overview"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href) && item.label === "Trends";

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Quota */}
      <div className="m-4 rounded-lg border bg-muted/30 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {plan?.name ?? "Creator Pro"}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {q.trends_used}/{q.trends_limit} Trends Tracked
        </p>
        <Progress value={quotaPercent} className="mt-2 h-2" />
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r bg-sidebar lg:block">
      <SidebarContent />
    </aside>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-60 p-0">
        <SidebarContent />
      </SheetContent>
    </Sheet>
  );
}
