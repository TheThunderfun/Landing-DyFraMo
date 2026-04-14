import { motion } from "framer-motion";
import logo from "../assets/Logo.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">

      {/* Glow central */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[900px] h-[600px] bg-[#38BDF8]/12 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 bg-[#38BDF8]/10 border border-[#38BDF8]/25
            text-[#38BDF8] text-xs font-medium px-4 py-2 rounded-full tracking-widest uppercase"
        >
          <span className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-pulse" />
          Desarrollo · Diseño · Tecnología
        </motion.div>

        {/* Logo */}
        <motion.img
          src={logo}
          alt="DyFraMo"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
          className="h-32 md:h-56 mb-10 drop-shadow-[0_0_60px_rgba(56,189,248,0.55)] animate-float"
        />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6 leading-tight"
        >
          Soluciones digitales que{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-cyan-300">
            escalan
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-gray-400 max-w-xl mb-10 text-lg leading-relaxed"
        >
          Desarrollo de sistemas, webs y soluciones tecnológicas
          pensadas para crecer con tu negocio.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contact"
            className="bg-[#38BDF8] text-black px-8 py-3.5 rounded-xl font-semibold
              hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] hover:bg-cyan-300
              transition-all duration-300 text-center"
          >
            Contactanos
          </a>

          <a
            href="#services"
            className="border border-white/20 px-8 py-3.5 rounded-xl text-white
              hover:border-[#38BDF8]/50 hover:text-[#38BDF8] hover:bg-[#38BDF8]/5
              transition-all duration-300 text-center"
          >
            Ver servicios
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
            text-gray-600 text-xs tracking-widest"
        >
          <span>SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent"
          />
        </motion.div>

      </div>
    </section>
  );
}
