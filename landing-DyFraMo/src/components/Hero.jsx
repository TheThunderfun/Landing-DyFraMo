import logo from "../assets/Logo.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">

      {/* Glow grande */}
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[700px] h-[700px] bg-[#38BDF8]/25 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">

        {/* LOGO PROTAGONISTA */}
        <img
          src={logo}
          alt="DyFraMo"
          className="h-50 md:h-100 mb-10 drop-shadow-[0_0_40px_#38BDF8]"
        />

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
          Soluciones digitales que{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-cyan-400">
            escalan
          </span>
        </h1>

        <p className="text-gray-400 max-w-xl mb-10 text-lg leading-relaxed">
          Desarrollo de sistemas, webs y soluciones tecnológicas
          pensadas para crecer con tu negocio.
        </p>

        <div className="flex gap-4">
          <button className="bg-[#38BDF8] text-black px-8 py-3 rounded-xl font-semibold
            hover:shadow-[0_0_40px_#38BDF8] transition duration-300">
            Contactanos
          </button>

          <button className="border border-white/20 px-8 py-3 rounded-xl text-white
            hover:border-[#38BDF8] hover:text-[#38BDF8] transition duration-300">
            Ver servicios
          </button>
        </div>

      </div>
    </section>
  );
}
