"use client";

import { motion } from "framer-motion";

import {
  ArrowRight,
  Sparkles,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

/* =========================================
   FOOTER DATA
========================================= */

const footerLinks = {
  company: [
    "About",
    "Services",
    "Projects",
    "Process",
    "Contact",
  ],

  services: [
    "UI/UX Design",
    "Web Development",
    "Branding",
    "AI Solutions",
    "Digital Marketing",
  ],

  resources: [
    "Case Studies",
    "Privacy Policy",
    "Terms & Conditions",
    "Support",
    "FAQs",
  ],
};

/* =========================================
   CTA + FOOTER COMPONENT
========================================= */

export default function CTAAndFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0f] text-white">
      {/* =====================================
          CTA SECTION
      ===================================== */}

      <section className="relative overflow-hidden px-6 pt-24 lg:px-8">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[-120px] top-0 h-[30rem] w-[30rem] rounded-full bg-[#ff9394]/20 blur-3xl" />

          <div className="absolute bottom-[-100px] right-[-100px] h-[28rem] w-[28rem] rounded-full bg-[#ffc488]/20 blur-3xl" />
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-7xl overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl md:p-16"
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute inset-0 bg-gradient-to-r from-[#ffc488]/20 via-[#ff9394]/20 to-[#ffe6aa]/20" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-between gap-10 lg:flex-row">
            {/* Left Content */}
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-xl">
                <Sparkles className="h-4 w-4" />
                Let's Build Something Amazing
              </div>

              <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl md:leading-[1.05]">
                Ready to create your
                <span className="bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-transparent">
                  {" "}
                  next big digital product?
                </span>
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-300 md:text-lg">
                We help startups and brands transform ideas into
                premium digital experiences with modern design,
                development, branding, and AI-powered solutions.
              </p>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] px-8 py-5 text-sm font-semibold text-white shadow-2xl"
            >
              Start Your Project

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* =====================================
          FOOTER SECTION
      ===================================== */}

      <section className="relative px-6 pb-10 pt-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Top Footer */}
          <div className="grid gap-16 border-b border-white/10 pb-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            {/* Brand Area */}
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
              }}
              viewport={{ once: true }}
            >
              <h2 className="bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-4xl font-black text-transparent">
                Dizzhire.
              </h2>

              <p className="mt-6 max-w-md leading-8 text-neutral-400">
                We craft modern digital experiences through
                UI/UX design, scalable development, branding,
                AI solutions, and creative strategy.
              </p>

              {/* Contact Info */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-neutral-300">
                  <Mail className="h-5 w-5 text-[#ff9394]" />
                  dizzhire@gmail.com
                </div>

                <div className="flex items-center gap-3 text-neutral-300">
                  <Phone className="h-5 w-5 text-[#ff9394]" />
                  +91 8122129168
                </div>

                <div className="flex items-center gap-3 text-neutral-300">
                  <MapPin className="h-5 w-5 text-[#ff9394]" />
                  Chennai, India.
                </div>
              </div>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold text-white">
                Company
              </h3>

              <ul className="mt-6 space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 transition duration-300 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold text-white">
                Services
              </h3>

              <ul className="mt-6 space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 transition duration-300 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold text-white">
                Resources
              </h3>

              <ul className="mt-6 space-y-4">
                {footerLinks.resources.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 transition duration-300 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col items-center justify-between gap-6 pt-8 md:flex-row">
            {/* Copyright */}
            <p className="text-sm text-neutral-500">
              © 2026 Dizzhire. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <motion.a
                href="#"
                whileHover={{
                  y: -4,
                  scale: 1.1,
                }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-neutral-300 backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <FaInstagram size={18} />
              </motion.a>

              {/* Linkedin */}
              <motion.a
                href="#"
                whileHover={{
                  y: -4,
                  scale: 1.1,
                }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-neutral-300 backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <FaLinkedinIn size={18} />
              </motion.a>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}