export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Texto */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Hablemos de tu <span className="text-[#38BDF8]">proyecto</span>
          </h2>

          <p className="text-gray-400 mb-10 max-w-md">
            Contanos tu idea y vemos cómo podemos ayudarte a llevarla
            al siguiente nivel.
          </p>

          <div className="space-y-4 text-sm text-gray-400">
            <p>📩 contacto@dyframo.com</p>
            <p>📱 WhatsApp</p>
            <p>🌍 Argentina</p>
          </div>
        </div>

        {/* Form */}
<form className="relative bg-black/40 backdrop-blur-xl p-10 rounded-2xl
  border border-white/10 space-y-6 shadow-xl">         
   <input
            type="text"
            placeholder="Nombre"
className="w-full bg-transparent border border-white/15 rounded-lg px-4 py-3
text-sm text-white placeholder:text-gray-500
focus:outline-none focus:border-[#38BDF8]
focus:shadow-[0_0_0_1px_#38BDF8]"
          />

          <input
            type="email"
            placeholder="Email"
className="w-full bg-transparent border border-white/15 rounded-lg px-4 py-3
text-sm text-white placeholder:text-gray-500
focus:outline-none focus:border-[#38BDF8]
focus:shadow-[0_0_0_1px_#38BDF8]"
          />

          <textarea
            rows="4"
            placeholder="Contanos tu idea"
className="w-full bg-transparent border border-white/15 rounded-lg px-4 py-3
text-sm text-white placeholder:text-gray-500
focus:outline-none focus:border-[#38BDF8]
focus:shadow-[0_0_0_1px_#38BDF8]"
          />

          <button
            type="submit"
className="relative overflow-hidden bg-[#38BDF8] text-black
px-6 py-3 rounded-lg font-semibold w-full
hover:shadow-[0_0_40px_#38BDF8] transition duration-300"
          >
            Enviar mensaje
          </button>
        </form>

      </div>
    </section>
  );
}
