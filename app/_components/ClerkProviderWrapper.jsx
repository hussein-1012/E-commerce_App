'use client';

import React from 'react';
import { ClerkProvider } from "@clerk/nextjs";
import Header from './Header';
import Footer from './Footer';

export function ClerkProviderWrapper({ children }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
      <Header />
      <main>{children}</main>
      <Footer />
    </ClerkProvider>
  );
}
