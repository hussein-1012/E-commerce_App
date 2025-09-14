"use client";

import React, { useEffect, useState, useContext, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { ShoppingCart, Menu, X } from "lucide-react";
import { CartContext } from "../_context/CartContext";
import cartApis from "../_utils/CartApis";
import Cart from "./Cart";

function Header() {
  const [isloggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const { user } = useUser();

  const cartRef = useRef(null);
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const { cart, setCart } = cartContext;

  useEffect(() => {
    setIsLoggedIn(window.location.href.toString().includes("sign-in"));
  }, []);

  useEffect(() => {
    const initializeCart = async () => {
      if (user?.primaryEmailAddress?.emailAddress) {
        await getCartItems(user.primaryEmailAddress.emailAddress);
      } else {
        const storedCart = localStorage.getItem("cart");
        if (storedCart) {
          setCart(JSON.parse(storedCart));
        }
      }
    };

    initializeCart();
  }, [user]);

  const getCartItems = async (email) => {
    try {
      const res = await cartApis.getUserCartItems(email);

      const cartData = [];
      res.data.data.forEach((item) => {
        item.attributes.products.data.forEach((product) => {
          cartData.push({
            id: item.id,
            product,
          });
        });
      });

      setCart(cartData);
      localStorage.setItem("cart", JSON.stringify(cartData));
    } catch (err) {
      console.error("Error fetching cart items", err);
      const storedCart = localStorage.getItem("cart");
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setOpenCart(false);
      }
    };

    if (openCart) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openCart]);

  return (
    !isloggedIn && (
      <header className="bg-gray-900 shadow-md sticky top-0 z-50 w-full">
        <div className="mx-auto flex h-20 max-w-screen-xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Image src="/logo.svg" alt="logo" width={50} height={50} />
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex">
            <ul className="flex gap-6 cursor-pointer">
              {[
                { name: "Home", path: "/" },
                { name: "Explore", path: "/explore" },
                { name: "Projects", path: "/projects" },
                { name: "About Us", path: "/about" },
                { name: "Contact Us", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-gray-300 font-semibold  hover:text-orange-600 
                    transform transition-transform duration-300 ease-in-out hover:scale-110"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 relative">
            <button
              type="button"
              className="relative p-2 text-gray-300 hover:text-orange-600 transform transition-transform duration-300 hover:scale-110 active:scale-95"
              onClick={() => setOpenCart(!openCart)}
            >
              <h2 className="flex gap-1 cursor-pointer items-center">
                <ShoppingCart className="w-6 h-6" />
                <span className="bg-orange-600 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cart.length}
                </span>
              </h2>
            </button>

            {openCart && (
              <div
                ref={cartRef}
                className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50"
              >
                <Cart setOpenCart={setOpenCart} />
              </div>
            )}

            {/* Auth Buttons */}
            <div className="hidden md:flex gap-3">
              {user ? (
                <UserButton afterSignOutUrl="/" />
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg 
                    hover:bg-orange-600 hover:text-white 
                    transform transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
                  >
                    Login
                  </Link>
                  <Link
                    href="/sign-up"
                    className="px-4 py-2 text-sm font-medium  text-gray-900 bg-gray-100 rounded-lg 
                    hover:bg-orange-600
                    transform transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-gray-300"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden bg-gray-800 shadow-md">
            <ul className="flex flex-col gap-4 p-4">
              {[
                { name: "Home", path: "/" },
                { name: "Explore", path: "/explore" },
                { name: "Projects", path: "/projects" },
                { name: "About Us", path: "/about" },
                { name: "Contact Us", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="block text-gray-300 font-semibold  hover:text-orange-600 transform transition-transform duration-300 hover:scale-105"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              {!user && (
                <>
                  <li>
                    <Link
                      href="/sign-in"
                      className="block text-gray-300 hover:text-blue-400"
                      onClick={() => setMenuOpen(false)}
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/sign-up"
                      className="block text-gray-300 hover:text-blue-400"
                      onClick={() => setMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </header>
    )
  );
}

export default Header;
