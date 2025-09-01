// pages/about.tsx
"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-start p-35" id="about">
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-6xl font-bold text-[#0F172A] mb-12 text-center"
      >
        About Us
      </motion.h1>

      {/* Main Layout */}
      <div className="max-w-7xl w-full flex flex-col md:flex-row gap-8">
        {/* Left Side - Who We Are */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="md:w-2/3 bg-[#0F172A] p-10 rounded-2xl shadow-xl flex flex-col justify-center"
        >
          <h2 className="text-4xl font-bold mb-6 text-[#F9FAFB]">Who We Are</h2>
          <p className="text-[#F9FAFB] text-lg leading-relaxed">
            We are a team of AI and web development experts dedicated to
            transforming businesses through intelligent automation. Our mission
            is to help companies streamline operations, improve productivity,
            and leverage AI to solve real-world challenges.
          </p>
        </motion.div>

        {/* Right Side */}
        <div className="md:w-1/3 flex flex-col gap-6">
          {/* Our Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#2563EB] p-6 rounded-2xl shadow-lg text-white cursor-pointer"
          >
            <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
            <p>
              To make AI accessible to every business, helping them operate
              smarter and grow faster.
            </p>
          </motion.div>

          {/* Why Choose Us Card */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#8B5CF6] p-6 rounded-2xl shadow-lg text-white cursor-pointer"
          >
            <h2 className="text-2xl font-semibold mb-3">Why Choose Us</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Expertise in AI automation and web development.</li>
              <li>Tailored solutions for every client.</li>
              <li>Focus on efficiency, scalability, and long-term impact.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
