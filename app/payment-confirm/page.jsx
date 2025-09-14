"use client";
import { useEffect, useContext } from "react";
import { CartContext } from "../_context/CartContext";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function PaymentConfirm() {
  const { setCart } = useContext(CartContext);

  useEffect(() => {
    localStorage.removeItem("cart");
    setCart([]);
  }, [setCart]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{
        background: `
          radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.08), transparent 8%),
          radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.06), transparent 10%),
          linear-gradient(180deg,#fff7f0,#ffe9d6)
        `,
      }}
    >
      <div className="max-w-md w-full space-y-8 text-center bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl">
        <div>
          <CheckCircle className="mx-auto h-16 w-16 text-orange-500" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Payment Successful!
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Thank you for your purchase. Your order has been confirmed.
          </p>
        </div>
        <div className="mt-8 space-y-4">
          <p className="text-sm text-gray-600">
            A confirmation email has been sent to your email address.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-orange-500 text-white font-medium rounded-lg shadow-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
