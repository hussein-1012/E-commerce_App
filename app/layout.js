'use client';
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProviderWrapper } from "./_components/ClerkProviderWrapper";
import { CartProvider } from "./_context/CartContext";
import { useState } from "react";
import Header from "./_components/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// export const metadata = {
//   title: "My App",
//   description: "Next.js + Clerk Example",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <ClerkProviderWrapper>
          <CartProvider>
            <Header />   
            {children}
          </CartProvider>
        </ClerkProviderWrapper>
      </body>
    </html>
  );
}
