// components/Navbar.tsx
"use client";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 
        bg-white/100 backdrop-blur-md shadow-lg rounded-full px-8 py-3 
        flex items-center gap-8 z-50"
    >
      {/* Company Name */}
      <div className="font-bold text-lg text-gray-900">Automa</div>

      {/* Links */}
      <ul className="flex items-center gap-6 text-sm font-semibold text-gray-800">
        <li className="cursor-pointer hover:text-green-700 transition-colors">
          <a href="#about">About Us
            </a> 
        </li>
        <li className="cursor-pointer hover:text-green-700 transition-colors">
          <a href="#Services">Services
            </a> 
        </li>
      </ul>

      {/* Button */}
      <button className=" bg-[#14B8A6] text-white px-4 py-2 rounded-full font-semibold hover:bg-teal-800 transition">
        <a href="#Contact">Book a Demo
            </a> 
      </button>
    </motion.nav>
  );
}
