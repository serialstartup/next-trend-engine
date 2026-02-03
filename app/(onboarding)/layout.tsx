import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="flex h-16 items-center justify-between border-b bg-white px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <TrendingUp className="h-5 w-5" />
          </div>
          TrendEngine
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
            Skip for now
          </Link>
          <Button size="sm" asChild>
            <Link href="#">Help</Link>
          </Button>
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center py-12 px-4">
        {children}
      </main>
      <footer className="border-t bg-white py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TrendEngine. Helping 10,000+ creators stay ahead.</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="#" className="hover:text-foreground">Terms of Service</Link>
          <Link href="#" className="hover:text-foreground">Support</Link>
        </div>
      </footer>
    </div>
  );
}
