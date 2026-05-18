"use client";


import { motion } from "framer-motion";
import {
  Search,
  PenTool,
  Code2,
  Rocket,
  Sparkles,
  ShieldCheck,
  Brain,
  Clock3,
  ArrowRight,
} from "lucide-react";

/* =========================
   PROCESS DATA
========================= */

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your goals, users, and business requirements before planning the product strategy.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description:
      "We craft intuitive user experiences and premium interfaces focused on usability and scalability.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Development",
    description:
      "Our team builds fast, scalable, and modern digital products using cutting-edge technologies.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Growth",
    description:
      "We optimize, launch, and continuously improve products for long-term success and performance.",
    icon: Rocket,
  },
];

/* =========================
   WHY CHOOSE DATA
========================= */

const chooseItems = [
  {
    title: "Creative Innovation",
    desc: "Modern premium designs with strong user-focused experiences.",
    icon: Sparkles,
  },
  {
    title: "Reliable Support",
    desc: "Dedicated long-term support and smooth collaboration workflow.",
    icon: ShieldCheck,
  },
  {
    title: "AI-Powered Solutions",
    desc: "Smart automation and AI integrations to improve efficiency.",
    icon: Brain,
  },
  {
    title: "Fast Delivery",
    desc: "Efficient development process with high-quality execution.",
    icon: Clock3,
  },
];

export default function ProcessAndWhyChoose() {
  return (
    <div className="bg-white">
      {/* ======================================================
          PROCESS SECTION
      ====================================================== */}

      <section className="relative overflow-hidden py-24 md:py-32">
        {/* Background Blur */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[-120px] top-20 h-[30rem] w-[30rem] rounded-full bg-orange-100/40 blur-3xl" />
          <div className="absolute right-[-120px] bottom-0 h-[28rem] w-[28rem] rounded-full bg-pink-100/40 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto mb-20 max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-sm font-medium text-orange-500">
              Our Process
            </div>

            <h2 className="text-4xl font-black tracking-tight text-neutral-900 md:text-7xl md:leading-[1.05]">
              How we turn
              <span className="bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-transparent">
                {" "}
                ideas into reality
              </span>
            </h2>

            <p className="mt-8 text-base leading-8 text-neutral-500 md:text-lg">
              Our streamlined workflow helps businesses launch faster with
              scalable, high-performing digital experiences.
            </p>
          </motion.div>

          {/* Timeline Layout */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#ffc488] via-[#ff9394] to-[#ffe6aa] lg:block" />

            <div className="space-y-10 lg:space-y-24">
              {processSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.title}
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
                      delay: index * 0.15,
                    }}
                    viewport={{ once: true }}
                    className={`relative flex flex-col gap-6 lg:flex-row ${
                      index % 2 === 0
                        ? "lg:flex-row"
                        : "lg:flex-row-reverse"
                    }`}
                  >
                    {/* Card */}
                    <div className="w-full lg:w-1/2">
                      <motion.div
                        whileHover={{
                          y: -10,
                        }}
                        className="group relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-sm transition-all duration-500 hover:shadow-[0_20px_70px_rgba(255,147,148,0.15)]"
                      >
                        {/* Hover Gradient */}
                        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                          <div className="absolute inset-0 bg-gradient-to-br from-[#ffc488]/10 via-[#ff9394]/10 to-[#ffe6aa]/10" />
                        </div>

                        {/* Top */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffc488] via-[#ff9394] to-[#ffe6aa] shadow-lg">
                            <Icon className="h-7 w-7 text-white" />
                          </div>

                          <span className="text-5xl font-black text-neutral-100">
                            {step.number}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 mt-8">
                          <h3 className="text-3xl font-bold text-neutral-900">
                            {step.title}
                          </h3>

                          <p className="mt-4 leading-8 text-neutral-600">
                            {step.description}
                          </p>
                        </div>

                        {/* Bottom Button */}
                        <div className="relative z-10 mt-8 flex items-center gap-2 text-sm font-medium text-neutral-900">
                          Learn More
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </motion.div>
                    </div>

                    {/* Center Dot */}
                    <div className="absolute left-1/2 top-10 hidden -translate-x-1/2 lg:block">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-lg">
                        <div className="h-3 w-3 rounded-full bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa]" />
                      </div>
                    </div>

                    {/* Empty Space */}
                    <div className="hidden lg:block lg:w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          WHY CHOOSE DIZZHIRE
      ====================================================== */}

      <section className="relative overflow-hidden py-24 md:py-32">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-0 top-0 h-[28rem] w-[28rem] rounded-full bg-orange-100/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-pink-100/30 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          {/* Layout */}
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-5 inline-flex rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-sm font-medium text-orange-500">
                Why Choose Dizzhire?
              </div>

              <h2 className="text-4xl font-black leading-tight tracking-tight text-neutral-900 md:text-7xl md:leading-[1.05]">
                We create
                <span className="bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-transparent">
                  {" "}
                  premium digital
                </span>
                <br />
                experiences that stand out.
              </h2>

              <p className="mt-8 max-w-xl text-base leading-8 text-neutral-500 md:text-lg">
                Dizzhire combines strategy, creativity, and technology to build
                modern digital products that help brands grow faster and connect
                better with users.
              </p>

              {/* CTA */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] px-7 py-4 text-sm font-semibold text-white shadow-lg"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>

            {/* Right Cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              {chooseItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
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
                      delay: index * 0.12,
                    }}
                    viewport={{ once: true }}
                    whileHover={{
                      y: -10,
                    }}
                    className="group relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white p-7 shadow-sm transition-all duration-500 hover:shadow-[0_20px_60px_rgba(255,147,148,0.15)]"
                  >
                    {/* Hover Effect */}
                    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#ffc488]/10 via-[#ff9394]/10 to-[#ffe6aa]/10" />
                    </div>

                    {/* Icon */}
                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffc488] via-[#ff9394] to-[#ffe6aa] shadow-lg">
                      <Icon className="h-7 w-7 text-white" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 mt-7">
                      <h3 className="text-2xl font-bold text-neutral-900">
                        {item.title}
                      </h3>

                      <p className="mt-4 leading-7 text-neutral-600">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}