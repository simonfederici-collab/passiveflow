import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-950/95 backdrop-blur-md shadow-lg shadow-black/30" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
              PF
            </div>
            <span className="text-white font-bold text-xl font-poppins tracking-tight">
              Passive<span className="text-yellow-400">Flow</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["modelos", "caracteristicas", "precios", "testimonios"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-gray-300 hover:text-yellow-400 transition-colors text-sm font-medium capitalize"
              >
                {item === "modelos" ? "Modelos" :
                 item === "caracteristicas" ? "Características" :
                 item === "precios" ? "Precios" : "Testimonios"}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Iniciar sesión
            </button>
            <button
              onClick={() => scrollTo("precios")}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Empezar ahora
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-950/98 backdrop-blur-md border-t border-gray-800 px-4 py-4 space-y-3">
          {[
            { id: "modelos", label: "Modelos de Negocio" },
            { id: "caracteristicas", label: "Características" },
            { id: "precios", label: "Precios" },
            { id: "testimonios", label: "Testimonios" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="block w-full text-left text-gray-300 hover:text-yellow-400 py-2 font-medium transition-colors"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("precios")}
            className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-2 rounded-lg font-bold hover:opacity-90 transition-opacity mt-2"
          >
            Empezar ahora 🚀
          </button>
        </div>
      )}
    </nav>
  );
}
