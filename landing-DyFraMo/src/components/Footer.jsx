export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-white/10
  bg-black/40 backdrop-blur-xl"
    >
<div className="max-w-6xl mx-auto px-6 py-14
  flex flex-col md:flex-row gap-10
  justify-between items-center">       
        <div className="text-center md:text-left">
         <h3 className="text-lg font-bold tracking-wide">
  Dy<span className="text-[#38BDF8] drop-shadow-[0_0_6px_#38BDF8]">Fra</span>Mo
</h3>
          <p className="text-sm text-gray-500 mt-2">
            Soluciones digitales a medida
          </p>
        </div>

        {/* Links */}
        <ul className="flex gap-6 text-sm text-gray-400">
<li className="hover:text-[#38BDF8] transition cursor-pointer">            Servicios
          </li>
<li className="hover:text-[#38BDF8] transition cursor-pointer">            Nosotros
          </li>
<li className="hover:text-[#38BDF8] transition cursor-pointer">            Contacto
          </li>
        </ul>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} DyFraMo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
