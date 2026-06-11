export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                PF
              </div>
              <span className="text-white font-bold text-xl" style={{ fontFamily: "Poppins, sans-serif" }}>
                Passive<span className="text-yellow-400">Flow</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              La plataforma #1 en español para crear negocios online de ingresos pasivos completamente automatizados.
            </p>
            <div className="flex gap-3">
              {["𝕏", "📘", "📸", "▶️"].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:border-yellow-400/50 transition-all text-sm"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Producto",
              links: ["Características", "Precios", "Integraciones", "Roadmap", "API Docs"],
            },
            {
              title: "Recursos",
              links: ["Blog", "Casos de éxito", "Calculadora de ingresos", "Webinar gratuito", "Comunidad"],
            },
            {
              title: "Empresa",
              links: ["Sobre nosotros", "Afiliados", "Prensa", "Términos de uso", "Privacidad"],
            },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-white font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <button className="text-gray-500 hover:text-yellow-400 text-sm transition-colors text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-12">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <h4 className="text-white font-bold mb-1">📬 Newsletter semanal de ingresos pasivos</h4>
              <p className="text-gray-400 text-sm">Tips, estrategias y casos de éxito. Gratis todos los lunes.</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 sm:w-64 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-400"
              />
              <button className="bg-yellow-400 text-gray-900 px-4 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">
                Suscribirme →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
          <p>© 2025 PassiveFlow. Todos los derechos reservados.</p>
          <p className="text-center">
            ⚠️ Los resultados individuales pueden variar. Los ingresos mostrados son ejemplos reales de usuarios, 
            no garantías de resultado. Requiere trabajo y dedicación.
          </p>
        </div>
      </div>
    </footer>
  );
}
