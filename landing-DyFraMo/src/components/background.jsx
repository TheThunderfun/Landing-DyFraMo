import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      
      <motion.div
        className="absolute w-[700px] h-[700px] bg-[#38BDF8]/25 rounded-full blur-3xl"
        animate={{ x: [0, 120, -80, 0], y: [0, -100, 60, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "-250px", left: "-250px" }}
      />

      <motion.div
        className="absolute w-[600px] h-[600px] bg-cyan-400/20 rounded-full blur-3xl"
        animate={{ x: [0, -150, 100, 0], y: [0, 120, -80, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "-200px", right: "-200px" }}
      />
    </div>
  );
}
