import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

/* IMPORT LOGO */
import logo from "../assets/logo.png";

const navItems = [
  "Home",
  "Services",
  "About",
  "Project",
  "Process",
  "Why Choose",
];

const gradient =
  "linear-gradient(315deg, #ffc488 0%, #ffa375 16.667%, #ff907a 33.333%, #ff9394 50%, #ffacb0 66.667%, #ffcdb9 83.333%, #ffe6aa 100%)";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-2xl">
      <div className="mx-auto flex h-[90px] w-full max-w-[1280px] items-center justify-between px-5 lg:px-8">
        
        {/* LOGO */}
        <div className="group flex cursor-pointer items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center">
            <img
              src={logo}
              alt="DizzHire Logo"
              className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
            />
          </div>

          <div className="flex flex-col">
            <span
              className="text-[1.1rem] font-semibold tracking-tight text-[#08060D]"
              style={{
                fontFamily: "Futura, DM Sans, sans-serif",
              }}
            >
              DizzHire
            </span>

            <span
              className="text-[11px] uppercase tracking-[0.24em] text-[#6B6375]"
              style={{
                fontFamily: "DM Sans, Proxima Nova, sans-serif",
              }}
            >
              Creative Agency
            </span>
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="group relative overflow-hidden rounded-full px-5 py-3 text-[15px] font-medium text-[#6B6375] transition-all duration-300 hover:text-[#08060D]"
              style={{
                fontFamily: "DM Sans, Proxima Nova, sans-serif",
              }}
            >
              {/* HOVER BACKGROUND */}
              <span
                className="absolute inset-0 scale-75 rounded-full opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                style={{
                  background: gradient,
                }}
              ></span>

              <span className="relative z-10">{item}</span>
            </a>
          ))}
        </nav>

        {/* CTA BUTTON */}
        <div className="hidden lg:block">
          <button
            className="group relative overflow-hidden rounded-full px-7 py-3.5 text-[15px] font-semibold text-[#08060D] shadow-[0_10px_35px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-[2px] hover:scale-[1.03]"
            style={{
              background: gradient,
              fontFamily: "DM Sans, Proxima Nova, sans-serif",
            }}
          >
            {/* SHINE EFFECT */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></span>

            <span className="relative z-10 flex items-center gap-2">
              Get Started

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white text-[#08060D] shadow-sm transition-all duration-300 hover:scale-105 lg:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-black/5 bg-white transition-all duration-500 lg:hidden ${
          menuOpen
            ? "max-h-[600px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-5 py-5">
          {navItems.map((item, index) => (
            <a
              key={item}
              href="#"
              className="group relative overflow-hidden rounded-2xl px-5 py-4 text-[15px] font-medium text-[#6B6375] transition-all duration-300 hover:text-[#08060D]"
              style={{
                transitionDelay: `${index * 40}ms`,
                fontFamily: "DM Sans, Proxima Nova, sans-serif",
              }}
            >
              {/* MOBILE HOVER BACKGROUND */}
              <span
                className="absolute inset-0 scale-95 rounded-2xl opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                style={{
                  background: gradient,
                }}
              ></span>

              <span className="relative z-10 flex items-center justify-between">
                {item}

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </a>
          ))}

          {/* MOBILE CTA BUTTON */}
          <button
            className="group relative mt-5 overflow-hidden rounded-2xl px-6 py-4 text-sm font-semibold text-[#08060D] shadow-[0_10px_35px_rgba(0,0,0,0.08)] transition-all duration-500 hover:scale-[1.02]"
            style={{
              background: gradient,
              fontFamily: "DM Sans, Proxima Nova, sans-serif",
            }}
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></span>

            <span className="relative z-10 flex items-center justify-center gap-2">
              Get Started

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}