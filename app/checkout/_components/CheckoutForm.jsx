"use client";

import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useContext, useState } from "react";
import { CartContext } from "../../_context/CartContext";
import { useUser } from "@clerk/nextjs";
import OrderApi from "../../_utils/OrderApis";
import CartApis from "../../_utils/CartApis";
import { useRouter } from "next/navigation";

const CheckoutForm = ({ amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { cart, setCart } = useContext(CartContext);
  const { user } = useUser();
  const router = useRouter();

  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const clearCart = async () => {
    try {
      if (user?.primaryEmailAddress?.emailAddress) {
        await Promise.all(cart.map((el) => CartApis.deleteCartItem(el?.id)));
      }
      
      localStorage.removeItem("cart");
      setCart([]);
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const createOrder = async () => {
    try {
      const productIds = cart.map((el) => el?.product?.id);
      
      const orderData = {
        data: {
          email: user?.primaryEmailAddress?.emailAddress,
          username: user?.fullName,
          amount,
          products: productIds,
          status: "paid"
        }
      };

      const res = await OrderApi.createOrder(orderData);
      return res;
    } catch (err) {
      console.error("Create order error:", err);
      throw new Error("ORDER_CREATION_FAILED");
    }
  };

  const sendEmail = async () => {
    try {
      if (!user?.primaryEmailAddress?.emailAddress) {
        console.error("User email is missing");
        return;
      }

      const body = {
        email: user.primaryEmailAddress.emailAddress,
        fullName: user.fullName || "Customer",
        amount: amount || 0,
      };

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const responseData = await response.json();
      if (!response.ok) {
        throw new Error(responseData.error || `HTTP error! status: ${response.status}`);
      }
      
      return responseData;
    } catch (err) {
      console.error("Email sending error:", err);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        setErrorMessage(submitError.message);
        setLoading(false);
        return;
      }

      const res = await fetch("/api/create-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `Payment failed with status ${res.status}`);
      }

      const data = await res.json();
      
      if (!data.clientSecret) {
        throw new Error("No client secret received from server");
      }

      const result = await stripe.confirmPayment({
        clientSecret: data.clientSecret,
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-confirm`,
        },
        redirect: "if_required"
      });

      if (result.error) {
        setErrorMessage(result.error.message);
        setLoading(false);
        return;
      }

      try {
        await createOrder();
      } catch (orderError) {
        console.log("Order creation failed, but payment was successful");
      }

      await sendEmail();
      await clearCart();
      router.push("/payment-confirm");
      
    } catch (error) {
      console.error("Payment error:", error);
      setErrorMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-center text-orange-600">
        Checkout
      </h2>
      <form onSubmit={handleSubmit} className="w-full">
        <PaymentElement />
        <button
          disabled={!stripe || loading}
          className="w-full p-3 mt-6 text-white font-semibold rounded-lg 
                     bg-orange-500 hover:bg-orange-600 
                     transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          {loading ? "Processing..." : `Pay $${amount}`}
        </button>
        {errorMessage && (
          <div className="mt-4 p-3 bg-orange-100 text-orange-700 border border-orange-300 rounded-md">
            {errorMessage}
          </div>
        )}
      </form>
    </div>
  );
};

export default CheckoutForm;
