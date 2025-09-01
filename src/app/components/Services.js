"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useTransform, useScroll } from "framer-motion";

// Services data
const services = [
  {
    title: "AI Workflow Automation",
    description: `Automate repetitive tasks across platforms.
Integrate tools like CRMs, email systems, and internal databases.
Optimize business processes to save time and reduce errors.`,
    src: "/ai-workflow.png",
    url: "#",
    color: "#144377",
  },
  {
    title: "Custom AI Agents",
    description: `Build AI assistants tailored to your business needs.
Enable intelligent decision-making, lead generation, and customer interaction.
Support NLP, predictive analytics, and recommendation engines.`,
    src: "/custom-ai.jpg",
    url: "#",
    color: "#5d42a4",
  },
  {
    title: "Web Development",
    description: `Build responsive, modern websites integrated with your AI workflows.
Create dashboards, portals, and internal tools.
Full-stack development from frontend to backend to support AI functionalities.`,
    src: "/web-dev.jpg",
    url: "#",
    color: "#129e8f",
  },
];

const Card = ({ service, index }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], // triggers when the card enters viewport
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <div
      ref={ref}
      className="h-screen flex items-center justify-center sticky top-0 z-20" id="Services"
    >
      <motion.div
        className="relative w-[90%] md:w-[900px] h-[500px] rounded-3xl shadow-xl p-10 flex flex-col md:flex-row text-white"
        style={{ backgroundColor: service.color, scale: cardScale, y, opacity }}
      >
        {/* Description */}
        <div className="md:w-2/5 flex flex-col justify-center gap-4 mb-6 md:mb-0">
          <h2 className="text-4xl font-bold text-center md:text-left">{service.title}</h2>
          <p className="text-md whitespace-pre-line pr-4">{service.description}</p>
          <a href={service.url} target="_blank" className="mt-2 flex items-center gap-2">
            <span className="underline text-md">Contact Us</span>
            <img src="/arrow.png" alt="arrow" className="w-5 h-3 object-contain" />
          </a>
        </div>

        {/* Image */}
        <div className="md:w-3/5 h-full relative overflow-hidden rounded-2xl">
          <motion.div style={{ scale: imageScale }} className="w-full h-full relative">
            <Image
              src={service.src}
              alt={service.title}
              fill
              className="object-cover rounded-2xl"
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default function ServicesPage() {
  return (
    <section className="relative bg-[#0F172A] flex flex-col items-center pt-12">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black z-0" />

      {/* Floating balls */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <motion.div
          className="absolute top-[-10vh] left-[-10vw] w-48 h-48 rounded-full bg-[#2563EB]/30 blur-3xl"
          animate={{ x: ["0vw", "120vw", "-20vw", "0vw"], y: ["0vh", "120vh", "-20vh", "0vh"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-[10vh] right-[-12vw] w-56 h-56 rounded-full bg-[#8B5CF6]/30 blur-3xl"
          animate={{ x: ["0vw", "-120vw", "20vw", "0vw"], y: ["0vh", "70vh", "-80vh", "0vh"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear", delay: 2 }}
        />
        <motion.div
          className="absolute bottom-[-12vh] left-[8vw] w-40 h-40 rounded-full bg-[#14B8A6]/30 blur-3xl"
          animate={{ x: ["0vw", "80vw", "-60vw", "0vw"], y: ["0vh", "-120vh", "120vh", "0vh"] }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear", delay: 1 }}
        />
        <motion.div
          className="absolute top-[50vh] left-[60vw] w-36 h-36 rounded-full bg-[#F9FAFB]/10 blur-2xl"
          animate={{ x: ["0vw", "-90vw", "90vw", "0vw"], y: ["0vh", "-60vh", "60vh", "0vh"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear", delay: 3 }}
        />
      </div>

      {/* Title */}
      <h1 className="text-7xl font-bold text-[#F9FAFB] pt-40 text-center z-20 relative">
        What We Do
      </h1>

      {/* Cards */}
      {services.map((service, i) => (
        <Card key={i} service={service} index={i} />
      ))}
    </section>
  );
}
