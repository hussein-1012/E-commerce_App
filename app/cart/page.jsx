"use client";

import React, { useContext } from "react";
import { CartContext } from "../_context/CartContext";
import { Trash2 } from "lucide-react";
import CartApis from "../_utils/CartApis";
import { useRouter } from "next/navigation";

function Cart() {
  const router = useRouter();
  const { cart, setCart } = useContext(CartContext);

  // Get Total from both product & product2
  const getTotalAmount = () => {
    return cart?.reduce(
      (sum, item) =>
        sum + (item?.product?.price || item?.product2?.price || 0),
      0
    );
  };

  const removeItem = (id) => {
    CartApis.deleteCartItem(id)
      .then((res) => {
        if (res) setCart((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((err) => console.log("error", err));
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{
        background: `
          radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.08), transparent 8%),
          radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.06), transparent 10%),
          linear-gradient(180deg,#fff7f0,#ffe9d6)
        `,
      }}
    >
      <div className="w-full max-w-3xl bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-10 transition duration-500 hover:shadow-3xl">
        <header className="text-center mb-8">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-orange-500">
            Your Cart
          </h1>
        </header>

        <div className="space-y-6">
          <ul className="space-y-5">
            {cart?.map((item, i) => {
              const bannerUrl =
                item?.product?.banner?.url || item?.product2?.banner?.url;
              const title = item?.product?.title || item?.product2?.title;
              const price = item?.product?.price || item?.product2?.price;

              return (
                <li
                  key={item?.id || i}
                  className="flex items-center gap-4 bg-orange-50 p-3 rounded-lg shadow-md transition-all duration-300 hover:bg-orange-100 hover:shadow-lg"
                >
                  <img
                    src={bannerUrl}
                    alt={title}
                    className="object-cover w-16 h-16 rounded-lg transition-transform duration-300 hover:scale-110"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">
                      {title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-orange-600 font-bold">${price}</span>
                    <button
                      onClick={() => removeItem(item?.id)}
                      className="p-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 hover:scale-110 transition duration-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <dt className="text-lg font-bold text-gray-800">Total</dt>
              <dd className="text-2xl font-extrabold text-orange-500">
                ${getTotalAmount()}
              </dd>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() =>
                  router.push(`/checkout?amount=${getTotalAmount()}`)
                }
                className="px-6 py-3 text-sm font-semibold text-white 
                          bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 
                          rounded-xl shadow-lg transition-all duration-300 
                          hover:shadow-2xl hover:scale-105"
              >
                Checkout
              </button>
            </div>
          </div>

          <h2 className="text-gray-500 text-xs text-center mt-4">
            Note: All Items will be sent via Email
          </h2>
        </div>
      </div>
    </section>
  );
}

export default Cart;
