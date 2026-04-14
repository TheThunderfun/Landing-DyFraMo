import { motion } from "framer-motion";

const WebIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
);

const SystemIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
  </svg>
);

const AppsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
  </svg>
);

const SupportIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
);

const services = [
  {
    icon: <WebIcon />,
    title: "Desarrollo Web",
    desc: "Sitios y plataformas modernas, rápidas y optimizadas para convertir visitantes en clientes.",
    tag: "React · Next.js · Vite",
  },
  {
    icon: <SystemIcon />,
    title: "Sistemas a Medida",
    desc: "Soluciones diseñadas específicamente para tu negocio, desde la base hasta el despliegue.",
    tag: "Node.js · Python · SQL",
  },
  {
    icon: <AppsIcon />,
    title: "Apps & Integraciones",
    desc: "Automatización, APIs y herramientas conectadas que eliminan trabajo manual y escalan.",
    tag: "APIs · Webhooks · Bots",
  },
  {
    icon: <SupportIcon />,
    title: "Soporte & Mantenimiento",
    desc: "Acompañamiento técnico continuo para que tu producto funcione y mejore constantemente.",
    tag: "Monitoring · Updates · Fixes",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#38BDF8] text-xs font-medium tracking-widest uppercase mb-3 block">
            Lo que hacemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Nuestros <span className="text-[#38BDF8]">Servicios</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-white/[0.03] backdrop-blur p-8 rounded-2xl border border-white/10
                hover:border-[#38BDF8]/35 hover:bg-white/[0.05]
                hover:shadow-[0_0_40px_rgba(56,189,248,0.07)]
                transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-[#38BDF8]/10 border border-[#38BDF8]/20 rounded-xl
                flex items-center justify-center text-[#38BDF8] mb-6
                group-hover:bg-[#38BDF8]/20 group-hover:border-[#38BDF8]/40
                transition-all duration-300">
                {s.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3 group-hover:text-[#38BDF8] transition-colors duration-300">
                {s.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{s.desc}</p>

              <span className="text-xs text-gray-600 font-mono tracking-wide">{s.tag}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
