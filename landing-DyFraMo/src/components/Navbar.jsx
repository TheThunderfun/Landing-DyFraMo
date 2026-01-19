import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItem = {
  hidden: { opacity: 0, y: -8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.1 }
  })
};

const links = [
  { label: "Servicios", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 backdrop-blur border-b transition-colors
        ${scrolled ? "bg-black/60 border-white/10" : "bg-black/30 border-transparent"}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Marca */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold tracking-[0.3em]
          text-transparent bg-clip-text bg-gradient-to-r 
          from-white to-[#38BDF8]"
        >
          DYFRAMO
        </motion.span>

        {/* Links */}
        <ul className="hidden md:flex gap-10 text-sm text-gray-300">
          {["Servicios", "About", "Contacto"].map((item, i) => (
            <motion.li
              key={item}
              custom={i}
              variants={navItem}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -2 }}
              className="relative cursor-pointer group"
            >
              <span className="group-hover:text-[#38BDF8] transition">
                {item}
              </span>

              {/* underline animado */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#38BDF8]
                transition-all duration-300 group-hover:w-full" />
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}
