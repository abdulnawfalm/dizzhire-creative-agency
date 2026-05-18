"use client";


import { motion } from "framer-motion";
import {
  Palette,
  Smartphone,
  Layers3,
  Code2,
  Megaphone,
  BrainCircuit,
  Boxes,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "UI/UX Design",
    description:
      "Human-centered interfaces with intuitive flows and modern user experiences.",
    icon: Palette,
  },
  {
    title: "Web & Mobile App",
    description:
      "Scalable web platforms and mobile apps tailored for modern businesses.",
    icon: Smartphone,
  },
  {
    title: "Branding & Graphic Design",
    description:
      "Creative visual identities and brand systems that elevate your presence.",
    icon: Layers3,
  },
  {
    title: "Front End Development",
    description:
      "Responsive front-end development using React, Next.js, and Tailwind CSS.",
    icon: Code2,
  },
  {
    title: "Digital Marketing",
    description:
      "Growth-focused marketing strategies to improve reach and engagement.",
    icon: Megaphone,
  },
  {
    title: "AI Solutions",
    description:
      "AI automation, smart workflows, and intelligent product integrations.",
    icon: BrainCircuit,
  },
  {
    title: "Product Design (SaaS)",
    description:
      "Modern SaaS dashboards, design systems, and scalable product UX.",
    icon: Boxes,
  },
  {
    title: "IT Support",
    description:
      "Reliable technical support, maintenance, and infrastructure solutions.",
    icon: ShieldCheck,
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Background Blur */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-10 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-[-100px] h-80 w-80 rounded-full bg-pink-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-1 text-sm font-medium text-orange-500">
            Our Services
          </span>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            <span className="bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-transparent">
              Creative Digital
            </span>
            <br />
            <span className="text-neutral-900">
              Solutions For Brands
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-neutral-600 md:text-lg">
            We craft impactful digital experiences through design,
            development, branding, AI, and scalable product solutions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-500 hover:shadow-2xl"
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ffc488]/10 via-[#ff9394]/10 to-[#ffe6aa]/10" />
                </div>

                {/* Icon */}
                <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffc488] via-[#ff9394] to-[#ffe6aa] shadow-lg transition duration-500 group-hover:scale-110">
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="mb-3 text-xl font-semibold text-neutral-900">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-neutral-600">
                    {service.description}
                  </p>
                </div>

                {/* Button */}
                <div className="relative z-10 mt-6">
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 transition-all duration-300 group-hover:gap-3">
                    Learn More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-3xl border border-transparent bg-gradient-to-br from-[#ffc488]/20 via-[#ff9394]/20 to-[#ffe6aa]/20 opacity-0 transition duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}