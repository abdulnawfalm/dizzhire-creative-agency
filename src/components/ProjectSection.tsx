"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Globe,
  Smartphone,
  Brain,
  Layers3,
  Rocket,
  MonitorSmartphone,
} from "lucide-react";

const projects = [
  {
    title: "Nova AI Platform",
    category: "AI SaaS Product",
    icon: Brain,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Finix Banking App",
    category: "Mobile App Design",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Vision Studio",
    category: "Branding & Identity",
    icon: Layers3,
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Orbit Dashboard",
    category: "Web Application",
    icon: Globe,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "NextGen Agency",
    category: "Creative Website",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Pixel Commerce",
    category: "E-Commerce UI",
    icon: MonitorSmartphone,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function ProjectsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-20 h-[28rem] w-[28rem] rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-[-120px] h-[30rem] w-[30rem] rounded-full bg-pink-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-sm font-medium text-orange-500 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Featured Projects
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight md:text-7xl md:leading-[1.05]">
            <span className="text-neutral-900">
              Crafted with strategy,
            </span>

            <br />

            <span className="bg-gradient-to-r from-[#ffc488] via-[#ff9394] to-[#ffe6aa] bg-clip-text text-transparent">
              creativity & innovation.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-neutral-500 md:text-lg">
            Explore a collection of premium digital experiences, modern
            interfaces, AI-powered products, and creative branding solutions.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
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
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -12,
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm transition-all duration-500 hover:shadow-[0_25px_80px_rgba(255,147,148,0.18)]"
              >
                {/* Image */}
                <div className="relative h-[320px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Floating Blur */}
                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-xl">
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <div className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium text-white backdrop-blur-xl">
                      {project.category}
                    </div>

                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Bottom Area */}
                <div className="flex items-center justify-between p-6">
                  <p className="max-w-[220px] text-sm leading-7 text-neutral-500">
                    Premium modern interface designed for scalability and
                    exceptional user experience.
                  </p>

                  <button className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffc488] via-[#ff9394] to-[#ffe6aa] shadow-lg transition duration-500 group-hover:scale-110">
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </button>
                </div>

                {/* Hover Border */}
                <div className="absolute inset-0 rounded-[2rem] border border-transparent bg-gradient-to-br from-[#ffc488]/20 via-[#ff9394]/20 to-[#ffe6aa]/20 opacity-0 transition duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}