"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowUpRight,
  Brain,
  Layers3,
} from "lucide-react";

const aboutCards = [
  {
    icon: Sparkles,
    title: "Creative Design",
    desc: "Modern UI/UX experiences with clean and impactful visuals.",
  },
  {
    icon: Brain,
    title: "Smart Solutions",
    desc: "AI-powered systems and scalable digital product experiences.",
  },
  {
    icon: Layers3,
    title: "Strong Strategy",
    desc: "Blending technology, branding, and business-focused thinking.",
  },
];

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-0 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-[-120px] h-[28rem] w-[28rem] rounded-full bg-pink-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-8 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-sm font-medium text-orange-500 shadow-sm">
            <Sparkles className="h-4 w-4" />
            About Us
          </div>
        </motion.div>

        {/* Main Heading */}
        <div className="mx-auto max-w-6xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="text-4xl font-black leading-tight tracking-tight text-neutral-200 md:text-7xl md:leading-[1.05]"
          >
            <motion.span
              initial={{ color: "#d4d4d4" }}
              whileInView={{ color: "#111111" }}
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="block"
            >
              We build digital experiences
            </motion.span>

            <motion.span
              initial={{ color: "#d4d4d4" }}
              whileInView={{ color: "#111111" }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
              className="block"
            >
              that combine creativity,
            </motion.span>

            <motion.span
              initial={{ color: "#d4d4d4" }}
              whileInView={{ color: "#111111" }}
              transition={{ duration: 1, delay: 0.7 }}
              viewport={{ once: true }}
              className="block bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-transparent"
            >
              strategy & technology.
            </motion.span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.6,
            }}
            viewport={{ once: true }}
            className="mx-auto mt-10 max-w-3xl text-base leading-8 text-neutral-500 md:text-xl"
          >
            We help startups and modern businesses transform ideas into
            premium digital products with powerful branding, scalable
            development, and modern user experiences.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {aboutCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-white/80 p-8 shadow-sm backdrop-blur-xl transition-all duration-500 hover:shadow-2xl"
              >
                {/* Gradient Hover */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ffc488]/10 via-[#ff9394]/10 to-[#ffe6aa]/10" />
                </div>

                {/* Icon */}
                <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffc488] via-[#ff9394] to-[#ffe6aa] shadow-lg">
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="mb-4 text-2xl font-bold text-neutral-900">
                    {card.title}
                  </h3>

                  <p className="leading-7 text-neutral-600">
                    {card.desc}
                  </p>
                </div>

                {/* Button */}
                <div className="relative z-10 mt-8">
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 transition-all duration-300 group-hover:gap-3">
                    Explore More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}