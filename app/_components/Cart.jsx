"use client";

import React, { useContext, useEffect, useRef } from "react";
import { CartContext } from "../_context/CartContext";
import Link from "next/link";

function Cart({ onClose }) {
  const { cart } = useContext(CartContext);
  const cartRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        onClose?.();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={cartRef}
      className="h-[320px] w-[270px] bg-white z-50 rounded-xl border shadow-xl absolute mx-10 right-10 top-12 p-5 overflow-auto transform transition-all duration-500 ease-in-out animate-slideUp"
    >
      <div className="mt-2 space-y-6">
        <ul className="space-y-4">
          {cart?.map((item) => {
            const bannerUrl =
              item?.product?.banner?.url || item?.product2?.banner?.url;
            const title = item?.product?.title || item?.product2?.title;
            const price = item?.product?.price || item?.product2?.price;

            return (
              <li
                key={item?.id}
                className="flex items-center gap-4 bg-orange-50 p-2 rounded-lg hover:bg-orange-100 transition duration-300 shadow-sm hover:shadow-md transform hover:scale-[1.02]"
              >
                <img
                  src={bannerUrl}
                  alt={title}
                  className="object-cover w-16 h-16 rounded-lg transition-transform duration-300 hover:scale-110"
                />

                <div>
                  <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">
                    {title}
                  </h3>

                  <dl className="mt-0.5 text-[11px] text-gray-600">
                    <div>
                      <dt className="inline">Price:</dt>
                      <dd className="inline ml-1 font-medium text-orange-600">
                        ${price}
                      </dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-5 space-y-4 text-center">
        <Link
          href="/cart"
          className="block px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
        >
          View my cart ({cart?.length})
        </Link>
      </div>
    </div>
  );
}

export default Cart;
