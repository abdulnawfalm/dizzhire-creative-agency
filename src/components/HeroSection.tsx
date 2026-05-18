"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const services = [
  "UI/UX Design",
  "Web & Mobile Apps",
  "Brand Identity",
  "Front-End Development",
  "Digital Marketing",
  "AI Solutions",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Soft Glow */}
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-orange-100/70 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-pink-100/50 blur-3xl" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-28 text-center md:pt-32">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-5 py-2 text-sm font-medium text-[#5b3c2e]"
        >
          <Sparkles className="h-4 w-4 text-orange-500" />
          Creative Digital Experiences
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-5xl text-5xl font-black leading-[1.05] tracking-tight text-[#2d1b14] sm:text-6xl md:text-7xl lg:text-[88px]"
        >
          Crafting Modern
          <br />
          <span className="bg-gradient-to-r from-[#ff7b54] via-[#ff5c8a] to-[#ff9f43] bg-clip-text text-transparent">
            Digital Experiences
          </span>
        </motion.h1>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-5 h-10 overflow-hidden"
        >
          <div className="animate-slide text-lg font-semibold text-[#7c4b3a] md:text-2xl">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex h-10 items-center justify-center"
              >
                {service}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#6d4c41] md:text-lg"
        >
          We create immersive digital products and seamless experiences that
          help ambitious brands stand out, connect deeply, and scale faster in
          the modern digital world.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button className="group flex items-center justify-center gap-2 rounded-2xl bg-[#2d1b14] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-black">
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button className="rounded-2xl border border-orange-100 bg-orange-50 px-8 py-4 text-sm font-semibold text-[#2d1b14] transition-all duration-300 hover:bg-orange-100">
            Explore Our Work
          </button>
        </motion.div>
      </div>

      {/* Text Slider Animation */}
      <style>{`
        @keyframes slide {
          0%, 12% {
            transform: translateY(0);
          }

          16%, 28% {
            transform: translateY(-40px);
          }

          32%, 44% {
            transform: translateY(-80px);
          }

          48%, 60% {
            transform: translateY(-120px);
          }

          64%, 76% {
            transform: translateY(-160px);
          }

          80%, 92% {
            transform: translateY(-200px);
          }

          100% {
            transform: translateY(0);
          }
        }

        .animate-slide {
          animation: slide 14s infinite;
        }
      `}</style>
    </section>
  );
}