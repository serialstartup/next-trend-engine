// Stripe client singleton
let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe | null {
  if (!process.env.STRIPE_SECRET_KEY) {
    return null;
  }
  
  if (!stripeInstance) {
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-11-28.acacia" as Stripe.LatestApiVersion,
    });
  }
  
  return stripeInstance;
}

// Check if Stripe is configured
export const isStripeConfigured = !!process.env.STRIPE_SECRET_KEY;

// Plan pricing (USD per month)
export const PLANS = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    priceId: null as string | null,
    features: [
      "5 trend reports",
      "Basic AI hooks",
      "1 platform",
    ],
    limits: {
      trends: 50,
      aiCredits: 10,
      videoTokens: 2,
    },
  },
  creator: {
    id: "creator",
    name: "Creator",
    price: 19,
    priceId: process.env.STRIPE_PRICE_CREATOR ?? "price_creator",
    features: [
      "Unlimited trends",
      "AI scripts",
      "3 platforms",
      "Priority support",
    ],
    limits: {
      trends: 500,
      aiCredits: 100,
      videoTokens: 20,
    },
  },
  pro: {
    id: "pro",
    name: "Creator Pro",
    price: 49,
    priceId: process.env.STRIPE_PRICE_PRO ?? "price_pro",
    features: [
      "Everything in Creator",
      "Video production",
      "API access",
      "Custom prompts",
      "Team sharing",
    ],
    limits: {
      trends: 1000,
      aiCredits: 500,
      videoTokens: 50,
    },
  },
};

export type PlanId = "free" | "creator" | "pro";
export type Plan = typeof PLANS.free;

// Helper to get plan by ID
export function getPlanById(id: PlanId): Plan {
  return PLANS[id];
}

// Helper to get plan by price ID
export function getPlanByPriceId(priceId: string | null): Plan {
  if (!priceId) return PLANS.free;
  
  for (const plan of Object.values(PLANS)) {
    if (plan.priceId === priceId) {
      return plan;
    }
  }
  
  return PLANS.free;
}

// Customer portal configuration
export async function createCustomerPortalSession(
  customerId: string,
  returnUrl: string
) {
  const stripe = getStripe();
  if (!stripe) throw new Error("Stripe is not configured");

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });

  return session;
}

// Checkout session configuration
export async function createCheckoutSession(
  customerId: string | undefined,
  priceId: string,
  successUrl: string,
  cancelUrl: string,
  mode: "subscription" | "payment" = "subscription"
) {
  const stripe = getStripe();
  if (!stripe) throw new Error("Stripe is not configured");

  const session = await stripe.checkout.sessions.create({
    mode,
    customer: customerId,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    customer_update: {
      address: "auto",
      name: "auto",
    },
  });

  return session;
}

// Verify webhook signature
export function verifyWebhookSignature(
  payload: string | Buffer,
  signature: string,
  webhookSecret: string
): Stripe.Event {
  const stripe = getStripe();
  if (!stripe) throw new Error("Stripe is not configured");
  
  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}

// Import Stripe for types
import Stripe from "stripe";
