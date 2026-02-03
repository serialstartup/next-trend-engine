import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to go viral?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-primary-foreground/80">
            Join the next generation of data-driven creators. Sign up today and
            get your first 5 trend reports for free.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <Link href="/auth/signup">Start Creating Now</Link>
            </Button>
            <p className="text-sm text-primary-foreground/70">
              No credit card required &middot; Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
