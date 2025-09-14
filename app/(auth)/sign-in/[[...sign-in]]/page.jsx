"use client";

import React from "react";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fff7f3]">
      <div className="flex w-full max-w-5xl rounded-2xl shadow-md overflow-hidden bg-white">
        <div className="flex flex-col justify-center w-full lg:w-1/2 px-10 py-12">

          <p className="text-sm text-gray-500 mb-2">Welcome back.</p>
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Sign in</h1>

          <SignIn
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
            appearance={{
              elements: {
                formButtonPrimary:
                  "bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-full w-full transition",
                formFieldInput:
                  "w-full px-4 py-2 border border-gray-300 rounded-md mb-4 focus:ring-2 focus:ring-orange-400 focus:outline-none",
              },
            }}
          />

          <p className="mt-8 text-sm text-gray-600 text-center">
            I don’t have an account?{" "}
            <a href="/sign-up" className="text-orange-500 font-medium hover:underline">
              Sign up
            </a>
          </p>
        </div>

        {/* Right side - Illustration */}
        <div className="hidden lg:flex justify-center items-center w-1/2 bg-[#fff2eb]">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
            alt="shopping illustration"
            className="w-80 h-auto"
          />
        </div>
      </div>
    </div>
  );
}
