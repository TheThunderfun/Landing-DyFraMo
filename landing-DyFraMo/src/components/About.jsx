export default function About() {
  return (
<section id="about" className="relative z-10 py-32 px-6">
<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center
                bg-black/40 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
        {/* Texto */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Por qué elegir <span className="text-[#38BDF8]">DyFraMo</span>
          </h2>

          <p className="text-gray-400 mb-6">
            En DyFraMo combinamos diseño, tecnología y estrategia para
            crear soluciones digitales que realmente funcionan.
          </p>

          <p className="text-gray-400 mb-10">
            No vendemos productos genéricos: analizamos cada negocio
            y construimos herramientas pensadas para crecer y escalar.
          </p>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#38BDF8] rounded-full"></span>
              Soluciones 100% a medida
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#38BDF8] rounded-full"></span>
              Tecnología moderna y escalable
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#38BDF8] rounded-full"></span>
              Comunicación clara y acompañamiento continuo
            </li>
          </ul>
        </div>

        {/* Visual */}
        <div className="relative">
          <div className="absolute -inset-1 bg-[#38BDF8] blur-2xl opacity-20"></div>
          <div className="relative bg-[#0B0F1A] p-10 rounded-2xl border border-white/5">
            <h3 className="text-xl font-semibold mb-4">
              Nuestro enfoque
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Trabajamos codo a codo con nuestros clientes, priorizando
              la eficiencia, la calidad del código y la experiencia
              del usuario final.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
