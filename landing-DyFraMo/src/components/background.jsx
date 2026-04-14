import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(rgba(56,189,248,0.8) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Top-left orb — cyan */}
      <motion.div
        className="absolute w-[700px] h-[700px] bg-[#38BDF8]/20 rounded-full blur-3xl"
        animate={{ x: [0, 120, -80, 0], y: [0, -100, 60, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "-250px", left: "-250px" }}
      />

      {/* Bottom-right orb — cyan-400 */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-3xl"
        animate={{ x: [0, -150, 100, 0], y: [0, 120, -80, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "-200px", right: "-200px" }}
      />

      {/* Center accent — indigo */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-3xl"
        animate={{ x: [0, 70, -50, 0], y: [0, -50, 70, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "35%", left: "38%" }}
      />
    </div>
  );
}
