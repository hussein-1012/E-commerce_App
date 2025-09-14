"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: `
          radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.08), transparent 8%),
          radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.06), transparent 10%),
          linear-gradient(180deg,#fff7f0,#ffe9d6)
        `,
      }}
    >
      <motion.div
        className="px-6 pt-16 pb-32 max-w-4xl mx-auto text-center rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        
      >
        <h1 className="text-4xl font-bold text-orange-500 mb-4">About Us</h1>
        <p className="text-gray-700 text-lg">
        We are a passionate team dedicated to providing the best shopping experience. Our mission is to connect people with the products they love, while ensuring quality and trust at every step.        </p>
      </motion.div>
    </div>
  );
}
