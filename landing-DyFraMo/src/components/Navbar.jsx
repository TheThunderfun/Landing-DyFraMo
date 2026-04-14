import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "Servicios", href: "#services" },
  { label: "Nosotros", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-300
          ${scrolled
            ? "bg-black/70 border-white/10 shadow-[0_2px_30px_rgba(0,0,0,0.6)]"
            : "bg-transparent border-transparent"
          }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Marca */}
          <motion.a
            href="#hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-bold tracking-[0.3em] text-transparent bg-clip-text
              bg-gradient-to-r from-white to-[#38BDF8] hover:opacity-80 transition"
          >
            DYFRAMO
          </motion.a>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-10 text-sm text-gray-300">
            {links.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -2 }}
                className="relative cursor-pointer group"
              >
                <a href={link.href} className="group-hover:text-[#38BDF8] transition duration-200">
                  {link.label}
                </a>
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#38BDF8]
                  transition-all duration-300 group-hover:w-full rounded-full" />
              </motion.li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="hidden md:block bg-[#38BDF8]/10 border border-[#38BDF8]/30
              text-[#38BDF8] text-sm px-5 py-2 rounded-full
              hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/60 transition-all duration-300"
          >
            Hablar con nosotros
          </motion.a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-5 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`w-5 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-black/95 backdrop-blur-xl
              border-b border-white/10 md:hidden"
          >
            <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-300 hover:text-[#38BDF8] transition py-3
                    border-b border-white/5 last:border-0 text-sm"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 text-center bg-[#38BDF8]/10 border border-[#38BDF8]/30
                  text-[#38BDF8] text-sm px-5 py-2.5 rounded-full
                  hover:bg-[#38BDF8]/20 transition-all duration-300"
              >
                Hablar con nosotros
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
