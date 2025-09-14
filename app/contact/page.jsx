"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{
        background: `
          radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.08), transparent 8%),
          radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.06), transparent 10%),
          linear-gradient(180deg,#fff7f0,#ffe9d6)
        `,
      }}
    >
      <motion.div
        className="w-full max-w-3xl text-center rounded-2xl shadow-lg p-12"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-4xl font-bold text-orange-500 mb-4">Contact Us</h1>
        <p className="text-gray-700 text-lg mb-8">
          Have questions or need support? We’re here to help. Reach out anytime and our team will respond as quickly as possible.
        </p>

        <a
          href="mailto:support@example.com"
          className="inline-block bg-orange-500 text-white px-8 py-3 rounded-xl shadow-md hover:bg-orange-600 transition-transform transform hover:scale-105 font-semibold"
        >
          Send us an Email
        </a>
      </motion.div>
    </div>
  );
}
