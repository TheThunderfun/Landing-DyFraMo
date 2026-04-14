const navLinks = [
  { label: "Servicios", href: "#services" },
  { label: "Nosotros", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8 justify-between items-center">

        {/* Brand */}
        <div className="text-center md:text-left">
          <a href="#hero" className="text-lg font-bold tracking-widest text-transparent bg-clip-text
            bg-gradient-to-r from-white to-[#38BDF8] hover:opacity-80 transition">
            DYFRAMO
          </a>
          <p className="text-sm text-gray-500 mt-1">Soluciones digitales a medida</p>
        </div>

        {/* Links */}
        <ul className="flex gap-8 text-sm text-gray-400">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="hover:text-[#38BDF8] transition duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-xs text-gray-600">
          © {year} DyFraMo. Todos los derechos reservados.
        </p>

      </div>
    </footer>
  );
}
