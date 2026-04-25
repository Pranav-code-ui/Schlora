import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import Razorpay from "razorpay";

const PLANS = {
  basic:  { price: 49900, label: "Basic (1 child)",  children: 1 },
  family: { price: 74900, label: "Family (2 children)", children: 2 },
  max:    { price: 119900, label: "Max (4 children)", children: 4 },
};

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { plan } = await req.json();
    const planData = PLANS[plan as keyof typeof PLANS];
    if (!planData) return NextResponse.json({ error: "Invalid plan" }, { status: 400 });

    const razorpay = new Razorpay({
      key_id:     process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const order = await razorpay.orders.create({
      amount:   planData.price,
      currency: "INR",
      receipt:  `schlora_${user.id}_${Date.now()}`,
      notes:    { userId: user.id, plan },
    });

    return NextResponse.json({
      orderId:  order.id,
      amount:   planData.price,
      currency: "INR",
      keyId:    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      planLabel: planData.label,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
