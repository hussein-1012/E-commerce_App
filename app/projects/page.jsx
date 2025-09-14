"use client";

import { motion } from "framer-motion";

export default function ProjectsPage() {
  const projects = [
    {
      title: "E-commerce Platform",
      desc: "A full-featured online store with secure checkout and fast delivery.",
    },
    {
      title: "Weather App",
      desc: "Real-time weather updates with clean UI and accurate forecasts.",
    },
    {
      title: "AI Chatbot",
      desc: "Smart assistant that provides instant answers and automates support.",
    },
    {
      title: "Cloud Hosting",
      desc: "Scalable and reliable hosting solutions optimized for performance.",
    },
    {
      title: "Design System",
      desc: "Reusable components and styles for consistent, modern interfaces.",
    },
    {
      title: "Marketing Campaign",
      desc: "Data-driven campaigns that boost engagement and brand visibility.",
    },
  ];

  return (
    <div
      className="min-h-screen px-6 pt-20 pb-32 flex flex-col items-center"
      style={{
        background: `
          radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.08), transparent 8%),
          radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.06), transparent 10%),
          linear-gradient(180deg,#fff7f0,#ffe9d6)
        `,
      }}
    >
      <motion.div
        className="w-full max-w-6xl text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl font-bold text-orange-500 mb-4">My Projects</h1>
          <p className="text-gray-700 text-lg">
            Explore some of the exciting projects I’ve delivered — each one showing our commitment to quality,
            innovation, and customer success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white/70 shadow-md rounded-xl p-6 hover:shadow-xl transition-shadow backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h2>
              <p className="text-gray-600 text-sm">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
