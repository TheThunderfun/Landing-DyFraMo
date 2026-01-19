export default function Services() {
  const services = [
    {
      title: "Desarrollo Web",
      desc: "Sitios y plataformas modernas, rápidas y optimizadas.",
    },
    {
      title: "Sistemas a Medida",
      desc: "Soluciones diseñadas específicamente para tu negocio.",
    },
    {
      title: "Apps & Integraciones",
      desc: "Automatización, APIs y herramientas que escalan.",
    },
    {
      title: "Soporte & Mantenimiento",
      desc: "Acompañamiento técnico continuo y mejoras constantes.",
    },
  ];

  return (
    <section id="services" className="py-32 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
        Nuestros <span className="text-[#38BDF8]">Servicios</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur p-8 rounded-xl border border-white/10
  hover:border-[#38BDF8]/50 hover:shadow-[0_0_40px_#38BDF8]/20 transition"

          >
            <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
            <p className="text-gray-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
