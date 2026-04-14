import { motion } from "framer-motion";

const stats = [
  { value: "100%", label: "Proyectos a medida" },
  { value: "24/7", label: "Soporte disponible" },
  { value: "∞", label: "Escalabilidad" },
];

const bullets = [
  "Soluciones 100% a medida para tu negocio",
  "Tecnología moderna y escalable",
  "Comunicación clara y acompañamiento continuo",
];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 bg-white/[0.03] rounded-2xl border border-white/10
                hover:border-[#38BDF8]/20 transition-colors duration-300"
            >
              <div className="text-2xl md:text-4xl font-bold text-[#38BDF8] mb-2">{stat.value}</div>
              <div className="text-xs md:text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center
            bg-black/40 backdrop-blur-xl rounded-3xl p-10 md:p-12 border border-white/10"
        >
          {/* Text */}
          <div>
            <span className="text-[#38BDF8] text-xs font-medium tracking-widest uppercase mb-3 block">
              Quiénes somos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Por qué elegir <span className="text-[#38BDF8]">DyFraMo</span>
            </h2>

            <p className="text-gray-400 mb-5 leading-relaxed">
              En DyFraMo combinamos diseño, tecnología y estrategia para
              crear soluciones digitales que realmente funcionan.
            </p>

            <p className="text-gray-400 mb-10 leading-relaxed">
              No vendemos productos genéricos: analizamos cada negocio
              y construimos herramientas pensadas para crecer y escalar.
            </p>

            <ul className="space-y-3">
              {bullets.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <span className="w-5 h-5 bg-[#38BDF8]/10 border border-[#38BDF8]/30 rounded-full
                    flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full" />
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Code visual */}
          <div className="relative">
            <div className="absolute -inset-1 bg-[#38BDF8] blur-2xl opacity-10 rounded-2xl" />
            <div className="relative bg-[#060A14] p-7 rounded-2xl border border-white/5 font-mono text-sm">

              {/* Window bar */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
                <span className="text-xs text-gray-500">enfoque.js</span>
              </div>

              {/* Code snippet */}
              <div className="space-y-1.5 leading-relaxed">
                <div className="text-gray-500">{"// Cómo trabajamos"}</div>
                <div>
                  <span className="text-purple-400">function </span>
                  <span className="text-cyan-300">construirSolucion</span>
                  <span className="text-gray-300">(cliente) {"{"}</span>
                </div>
                <div className="pl-5">
                  <span className="text-yellow-300">const </span>
                  <span className="text-gray-300">req = </span>
                  <span className="text-orange-300">analizar</span>
                  <span className="text-gray-300">(cliente);</span>
                </div>
                <div className="pl-5">
                  <span className="text-yellow-300">const </span>
                  <span className="text-gray-300">sol = </span>
                  <span className="text-orange-300">diseñar</span>
                  <span className="text-gray-300">{"({ calidad: "}</span>
                  <span className="text-green-400">"máxima"</span>
                  <span className="text-gray-300">{"});"}</span>
                </div>
                <div className="pl-5">
                  <span className="text-orange-300">deploy</span>
                  <span className="text-gray-300">(sol, {"{"}</span>
                </div>
                <div className="pl-9">
                  <span className="text-gray-400">soporte: </span>
                  <span className="text-blue-400">true</span>
                  <span className="text-gray-300">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-gray-300">{"});"}</span>
                </div>
                <div className="text-gray-300">{"}"}</div>
                <div className="pt-2 text-gray-500 text-xs border-t border-white/5 mt-3">
                  // Codo a codo con cada cliente
                </div>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
