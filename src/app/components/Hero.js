"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background gradient (back-most) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black z-0" />

      {/* Floating balls (above gradient, below content) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* TL → BR sweep */}
        <motion.div
          className="absolute top-[-10vh] left-[-10vw] w-48 h-48 rounded-full bg-[#2563EB]/30 blur-3xl"
          animate={{ x: ["0vw", "120vw", "-20vw", "0vw"], y: ["0vh", "120vh", "-20vh", "0vh"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        />
        {/* TR → BL sweep */}
        <motion.div
          className="absolute top-[10vh] right-[-12vw] w-56 h-56 rounded-full bg-[#8B5CF6]/30 blur-3xl"
          animate={{ x: ["0vw", "-120vw", "20vw", "0vw"], y: ["0vh", "70vh", "-80vh", "0vh"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear", delay: 2 }}
        />
        {/* BL → TR sweep */}
        <motion.div
          className="absolute bottom-[-12vh] left-[8vw] w-40 h-40 rounded-full bg-[#14B8A6]/30 blur-3xl"
          animate={{ x: ["0vw", "80vw", "-60vw", "0vw"], y: ["0vh", "-120vh", "120vh", "0vh"] }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear", delay: 1 }}
        />
        {/* Mid-right → across */}
        <motion.div
          className="absolute top-[50vh] left-[60vw] w-36 h-36 rounded-full bg-[#F9FAFB]/10 blur-2xl"
          animate={{ x: ["0vw", "-90vw", "90vw", "0vw"], y: ["0vh", "-60vh", "60vh", "0vh"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear", delay: 3 }}
        />
      </div>

      {/* Content (front-most) */}
      <div className="relative z-20 max-w-3xl px-4">
        <motion.h1
          className="text-8xl font-bold text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          Automa
        </motion.h1>

        <motion.h2
          className="mt-3 text-4xl md:text-5xl font-bold text-[#F9FAFB]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Empowering <span className="text-[#14B8A6]">Innovation</span> with AI
        </motion.h2>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-300"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          We build AI-driven solutions to transform businesses with intelligence, trust, and creativity.
        </motion.p>

        <div className="mt-8 flex justify-center gap-4">
          {/* Primary CTA with pulse + hover/tap */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            // whileTap={{ scale: 0.96 }}
            initial={{opacity:0, y:50}}
            animate={{ opacity:1,y:0,
            }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="px-6 py-3 rounded-xl bg-[#14B8A6] text-[#0F172A] font-semibold"
          >
            <a href="#Contact">Get Started
            </a> 
          </motion.button>

          {/* Secondary CTA with subtle hover */}
          <motion.button
          whileHover={{ scale: 1.06 }}
            initial={{opacity:0, y:50}}
            animate={{ opacity:1,y:0}}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="px-6 py-3 rounded-xl bg-transparent border border-[#F9FAFB] text-[#F9FAFB] font-medium hover:bg-[#F9FAFB] hover:text-[#0F172A] transition"
          >
            <a href="#about">Learn More
            </a> 
          </motion.button>
        </div>
      </div>
    </section>
  );
}
