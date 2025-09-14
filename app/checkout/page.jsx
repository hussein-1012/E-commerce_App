"use client";

import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./_components/CheckoutForm";
import { useSearchParams } from "next/navigation";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

function CheckOut() {
  const searchParams = useSearchParams();
  const options = {
    mode: "payment",
    currency: "usd",
    amount: Number(searchParams.get("amount")) * 100,
  };

  return (
    <div
      className="items-center justify-center px-4 py-12"
      style={{
        background: `
          radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.08), transparent 8%),
          radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.06), transparent 10%),
          linear-gradient(180deg,#fff7f0,#ffe9d6)
        `,
      }}
    >
      <Elements stripe={stripePromise} options={options}>
        <CheckoutForm amount={Number(searchParams.get("amount"))} />
      </Elements>
    </div>
  );
}

export default CheckOut;
