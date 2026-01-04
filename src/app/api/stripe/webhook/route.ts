import { NextRequest } from "next/server";
import { stripe } from "@/lib/stripe/config";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import Stripe from "stripe";

// Create a Supabase client with service role key for webhooks (lazy init)
function getSupabaseAdmin(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Missing Supabase environment variables");
  }

  return createClient(url, key);
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return Response.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    const supabaseAdmin = getSupabaseAdmin();

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.user_id;
        const subscriptionId = session.subscription as string;

        if (userId && subscriptionId) {
          // Get subscription details
          const subscription = await stripe.subscriptions.retrieve(subscriptionId) as Stripe.Subscription;
          const priceId = subscription.items.data[0].price.id;

          // Get the price to calculate the renewal period
          const price = subscription.items.data[0].price;
          const interval = price.recurring?.interval || "month";
          const intervalCount = price.recurring?.interval_count || 1;

          // Calculate subscription end date based on billing cycle anchor
          const anchorDate = new Date(subscription.billing_cycle_anchor * 1000);
          const endDate = new Date(anchorDate);
          if (interval === "month") {
            endDate.setMonth(endDate.getMonth() + intervalCount);
          } else if (interval === "year") {
            endDate.setFullYear(endDate.getFullYear() + intervalCount);
          }

          // Update user's subscription in database
          await supabaseAdmin
            .from("user_profiles")
            .update({
              subscription_status: "active",
              subscription_id: subscriptionId,
              price_id: priceId,
              subscription_end: endDate.toISOString(),
            })
            .eq("id", userId);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        // Find user by customer ID
        const { data: profile } = await supabaseAdmin
          .from("user_profiles")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (profile) {
          const priceId = subscription.items.data[0].price.id;

          // Calculate subscription end date from billing cycle anchor
          const price = subscription.items.data[0].price;
          const interval = price.recurring?.interval || "month";
          const intervalCount = price.recurring?.interval_count || 1;

          const anchorDate = new Date(subscription.billing_cycle_anchor * 1000);
          const endDate = new Date(anchorDate);
          if (interval === "month") {
            endDate.setMonth(endDate.getMonth() + intervalCount);
          } else if (interval === "year") {
            endDate.setFullYear(endDate.getFullYear() + intervalCount);
          }

          await supabaseAdmin
            .from("user_profiles")
            .update({
              subscription_status: subscription.status,
              price_id: priceId,
              subscription_end: endDate.toISOString(),
            })
            .eq("id", profile.id);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        // Find user by customer ID
        const { data: profile } = await supabaseAdmin
          .from("user_profiles")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (profile) {
          await supabaseAdmin
            .from("user_profiles")
            .update({
              subscription_status: "canceled",
              price_id: null,
              subscription_end: null,
            })
            .eq("id", profile.id);
        }
        break;
      }
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return Response.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
