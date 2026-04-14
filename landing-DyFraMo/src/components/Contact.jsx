import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

const contactItems = [
  { icon: <MailIcon />, label: "Email", value: "contacto@dyframo.com" },
  { icon: <WhatsAppIcon />, label: "WhatsApp", value: "Escribinos directo" },
  { icon: <LocationIcon />, label: "Ubicación", value: "Argentina" },
];

const inputClass = `w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5
  text-sm text-white placeholder:text-gray-600
  focus:outline-none focus:border-[#38BDF8]/50 focus:bg-white/[0.06]
  transition-all duration-300`;

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [fields, setFields] = useState({ from_name: "", from_email: "", message: "" });

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, fields, { publicKey: PUBLIC_KEY });
      setStatus("success");
      setFields({ from_name: "", from_email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error status:", err?.status);
      console.error("EmailJS error text:", err?.text);
      console.error("EmailJS error full:", JSON.stringify(err));
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-32 px-6">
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
            Contacto
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Hablemos de tu <span className="text-[#38BDF8]">proyecto</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-gray-400 mb-10 text-lg leading-relaxed max-w-md">
              Contanos tu idea y vemos cómo podemos ayudarte a llevarla
              al siguiente nivel.
            </p>

            <div className="space-y-5">
              {contactItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-[#38BDF8]/10 border border-[#38BDF8]/20 rounded-xl
                    flex items-center justify-center text-[#38BDF8] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5 uppercase tracking-wider">{item.label}</div>
                    <div className="text-sm text-gray-300">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-2xl border border-white/10 space-y-5"
          >
            <input
              type="text"
              name="from_name"
              placeholder="Nombre"
              required
              value={fields.from_name}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="email"
              name="from_email"
              placeholder="Email"
              required
              value={fields.from_email}
              onChange={handleChange}
              className={inputClass}
            />
            <textarea
              rows={4}
              name="message"
              placeholder="Contanos tu idea..."
              required
              value={fields.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />

            {/* Feedback de estado */}
            {status === "success" && (
              <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10
                border border-green-400/20 rounded-xl px-4 py-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                ¡Mensaje enviado! Te respondemos pronto.
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10
                border border-red-400/20 rounded-xl px-4 py-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
                Hubo un error. Intentá de nuevo o escribinos directo.
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-[#38BDF8] text-black px-6 py-3.5 rounded-xl font-semibold
                hover:shadow-[0_0_40px_rgba(56,189,248,0.4)] hover:bg-cyan-300
                transition-all duration-300 active:scale-[0.98]
                disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              {status === "loading" ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Enviando...
                </span>
              ) : "Enviar mensaje"}
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
