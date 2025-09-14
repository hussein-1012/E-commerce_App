"use client";

import React from "react";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fff7f3]">
      <div className="flex w-full max-w-5xl rounded-2xl shadow-md overflow-hidden bg-white">
        
        {/* Left side - Sign up form */}
        <div className="flex flex-col justify-center w-full lg:w-1/2 px-10 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Sign_up</h1>
          <SignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            appearance={{
              elements: {
                formButtonPrimary:
                  "bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-full w-full transition",
                formFieldInput:
                  "w-full px-4 py-2 border border-gray-300 rounded-md mb-4 focus:ring-2 focus:ring-orange-400 focus:outline-none",
              },
            }}
          />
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
