import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { amount, name, message } = await req.json();

    if (!amount || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const origin = req.headers.get("origin") || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Buy ${amount} coffee${amount > 1 ? "s" : ""} for Sahan Chamod`,
              description: message || "Thank you for supporting Syntara Framework!",
              images: [],
            },
            unit_amount: 300,
          },
          quantity: amount,
        },
      ],
      mode: "payment",
      success_url: `${origin}/buy-coffee/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/buy-coffee/cancel`,
      metadata: {
        supporter_name: name || "Anonymous",
        message: message || "",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Something went wrong";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
