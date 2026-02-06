"use server";

import { createClient } from "@/lib/supabase/server";
import {
  createCheckoutSession,
  createCustomerPortalSession,
  getStripe,
  isStripeConfigured,
  getPlanById,
  getPlanByPriceId,
  type PlanId,
} from "@/lib/stripe/client";
import { revalidatePath } from "next/cache";
import Stripe from "stripe";

// Get or create Stripe customer
async function getOrCreateStripeCustomer(userId: string, email: string): Promise<string | null> {
  const supabase = await createClient();
  
  // Check if user already has a stripe_customer_id
  const { data: profile } = await supabase
    .from("profiles")
    .select("stripe_customer_id")
    .eq("id", userId)
    .single();

  if (profile?.stripe_customer_id) {
    return profile.stripe_customer_id;
  }

  // Create new Stripe customer
  const stripe = getStripe();
  if (!stripe) return null;

  const customer = await stripe.customers.create({
    email,
    metadata: { userId },
  });

  // Update profile with stripe_customer_id
  await supabase
    .from("profiles")
    .update({ stripe_customer_id: customer.id })
    .eq("id", userId);

  return customer.id;
}

// Get user's subscription status
export async function getSubscriptionStatus() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { 
        plan: "free", 
        status: "inactive",
        currentPeriodEnd: null,
        error: null 
      };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("stripe_customer_id, stripe_subscription_id, plan_id")
      .eq("id", user.id)
      .single();

    // If no Stripe subscription, return free plan
    if (!profile?.stripe_subscription_id) {
      return { 
        plan: "free", 
        status: "inactive",
        currentPeriodEnd: null,
        error: null 
      };
    }

    // Check subscription status in Stripe
    const stripe = getStripe();
    if (!stripe) {
      return { 
        plan: "free", 
        status: "unknown",
        currentPeriodEnd: null,
        error: "Stripe not configured"
      };
    }

    const subscription = await stripe.subscriptions.retrieve(
      profile.stripe_subscription_id
    );

    // Safely access subscription properties
    const subData = subscription as unknown as Record<string, unknown>;
    const priceId = (subscription.items.data[0]?.price.id ?? null) as string | null;
    const plan = getPlanByPriceId(priceId);

    return {
      plan: plan.id as PlanId,
      status: subscription.status,
      currentPeriodEnd: ((subData.current_period_end as number) ?? 0) * 1000,
      cancelAtPeriodEnd: (subData.cancel_at_period_end as boolean) ?? false,
      error: null,
    };
  } catch (error) {
    console.error("Error getting subscription status:", error);
    return { 
      plan: "free", 
      status: "error",
      currentPeriodEnd: null,
      error: "Failed to get subscription status"
    };
  }
}

// Create checkout session for subscription
export async function createSubscriptionCheckout(planId: PlanId) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { url: null, error: "You must be logged in to subscribe" };
    }

    const plan = getPlanById(planId);
    
    if (!plan.priceId) {
      return { url: null, error: "Free plan cannot be purchased" };
    }

    const customerId = await getOrCreateStripeCustomer(user.id, user.email ?? "");
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const session = await createCheckoutSession(
      customerId ?? undefined,
      plan.priceId,
      `${baseUrl}/billing?success=true`,
      `${baseUrl}/billing?canceled=true`,
      "subscription"
    );

    return { url: session.url, error: null };
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return { url: null, error: "Failed to create checkout session" };
  }
}

// Create customer portal session
export async function createBillingPortalSession() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { url: null, error: "You must be logged in" };
    }

    const customerId = await getOrCreateStripeCustomer(user.id, user.email ?? "");
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const session = await createCustomerPortalSession(
      customerId ?? "",
      `${baseUrl}/billing`
    );

    return { url: session.url, error: null };
  } catch (error) {
    console.error("Error creating portal session:", error);
    return { url: null, error: "Failed to create portal session" };
  }
}

// Cancel subscription
export async function cancelSubscription() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, error: "You must be logged in" };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("stripe_subscription_id")
      .eq("id", user.id)
      .single();

    if (!profile?.stripe_subscription_id) {
      return { success: false, error: "No active subscription" };
    }

    const stripe = getStripe();
    if (!stripe) {
      return { success: false, error: "Stripe not configured" };
    }

    // Cancel at period end (user keeps access until period ends)
    await stripe.subscriptions.update(profile.stripe_subscription_id, {
      cancel_at_period_end: true,
    });

    revalidatePath("/billing");
    return { success: true, error: null };
  } catch (error) {
    console.error("Error canceling subscription:", error);
    return { success: false, error: "Failed to cancel subscription" };
  }
}

// Resume subscription
export async function resumeSubscription() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, error: "You must be logged in" };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("stripe_subscription_id")
      .eq("id", user.id)
      .single();

    if (!profile?.stripe_subscription_id) {
      return { success: false, error: "No subscription to resume" };
    }

    const stripe = getStripe();
    if (!stripe) {
      return { success: false, error: "Stripe not configured" };
    }

    // Remove cancellation at period end
    await stripe.subscriptions.update(profile.stripe_subscription_id, {
      cancel_at_period_end: false,
    });

    revalidatePath("/billing");
    return { success: true, error: null };
  } catch (error) {
    console.error("Error resuming subscription:", error);
    return { success: false, error: "Failed to resume subscription" };
  }
}

// Get invoices
export async function getInvoices() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { invoices: [], error: "Not authenticated" };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .single();

    if (!profile?.stripe_customer_id) {
      return { invoices: [], error: null };
    }

    const stripe = getStripe();
    if (!stripe) {
      return { invoices: [], error: "Stripe not configured" };
    }

    const invoices = await stripe.invoices.list({
      customer: profile.stripe_customer_id,
      limit: 10,
    });

    return {
      invoices: invoices.data.map(invoice => ({
        id: invoice.id,
        number: invoice.number,
        amount: invoice.amount_paid / 100,
        currency: invoice.currency,
        status: invoice.status,
        date: invoice.created * 1000,
        pdf: invoice.invoice_pdf,
      })),
      error: null,
    };
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return { invoices: [], error: "Failed to fetch invoices" };
  }
}

// Check if Stripe is configured
export function isBillingConfigured(): boolean {
  return isStripeConfigured;
}
