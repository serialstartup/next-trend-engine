import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="space-y-6">
        {/* 404 Number */}
        <h1 className="text-9xl font-bold tracking-tighter text-primary/20">404</h1>

        {/* Error Message */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">
            Page Not Found
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            The page you are looking for does not exist or has been moved.
            Go back to the dashboard to continue exploring trends.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/dashboard">
            <Button variant="default" size="lg">
              <Home className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <Link href="/dashboard/trends">
            <Button variant="outline" size="lg">
              <Search className="mr-2 h-4 w-4" />
              Explore Trends
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
