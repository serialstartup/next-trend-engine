import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { verifyWebhookSignature, getStripe } from "@/lib/stripe/client";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error("Stripe webhook secret not configured");
      return NextResponse.json(
        { error: "Webhook secret not configured" },
        { status: 500 }
      );
    }

    let event;

    try {
      event = verifyWebhookSignature(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as {
          customer?: string | null;
          subscription?: string | null;
          metadata?: Record<string, string>;
        };
        
        const userId = session.metadata?.userId;
        const customerId = session.customer;
        const subscriptionId = session.subscription;

        if (userId && customerId && subscriptionId) {
          // Update user profile with Stripe customer and subscription IDs
          await supabase
            .from("profiles")
            .update({
              stripe_customer_id: customerId,
              stripe_subscription_id: subscriptionId,
            })
            .eq("id", userId);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as {
          id: string;
          status: string;
          cancel_at_period_end: boolean;
        };
        
        // Could update profile with subscription status
        console.log("Subscription updated:", subscription.id, subscription.status);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as {
          id: string;
          status: string;
        };

        // Find user by Stripe customer ID and reset to free plan
        const { data: profile } = await supabase
          .from("profiles")
          .select("id")
          .eq("stripe_customer_id", subscription.id)
          .single();

        if (profile) {
          await supabase
            .from("profiles")
            .update({
              stripe_subscription_id: null,
              plan_id: null, // Will reset to free plan trigger
            })
            .eq("id", profile.id);
        }
        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as {
          customer?: string | null;
          amount_paid: number;
        };
        
        console.log("Payment succeeded for customer:", invoice.customer);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as {
          customer?: string | null;
          amount_due: number;
        };
        
        console.error("Payment failed for customer:", invoice.customer);
        // Could send email notification here
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
