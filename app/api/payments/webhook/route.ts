import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createAdminClient } from "@/lib/supabase-server";

const PLANS_MAP: Record<string, { children: number; price: number }> = {
  basic:  { children: 1, price: 499 },
  family: { children: 2, price: 749 },
  max:    { children: 4, price: 1199 },
};

export async function POST(req: NextRequest) {
  try {
    const body      = await req.text();
    const signature = req.headers.get("x-razorpay-signature") ?? "";

    // Verify Razorpay signature
    const expectedSig = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    if (signature !== expectedSig) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(body);

    if (event.event === "payment.captured") {
      const payment = event.payload.payment.entity;
      const userId  = payment.notes?.userId as string;
      const plan    = payment.notes?.plan   as string;

      if (!userId || !plan) return NextResponse.json({ error: "Missing notes" }, { status: 400 });

      const planData = PLANS_MAP[plan];
      if (!planData) return NextResponse.json({ error: "Unknown plan" }, { status: 400 });

      const supabase = createAdminClient();

      // Activate subscription
      const endsAt = new Date();
      endsAt.setMonth(endsAt.getMonth() + 1);

      await supabase.from("subscriptions").upsert({
        user_id:          userId,
        plan,
        children_count:   planData.children,
        price:            planData.price,
        status:           "active",
        razorpay_order_id: payment.order_id,
        starts_at:        new Date().toISOString(),
        ends_at:          endsAt.toISOString(),
      });

      // Update user subscription status
      await supabase.from("users").update({ subscription_status: "active" }).eq("id", userId);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}
