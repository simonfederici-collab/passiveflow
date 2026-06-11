import LeadForm from "./LeadForm";

export default function LeadCapture() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, #030712 0%, #1a1208 50%, #030712 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Pitch */}
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-2 mb-5">
              <span className="text-yellow-400 text-sm">🎁</span>
              <span className="text-yellow-300 text-sm font-medium">Bonus exclusivo por tiempo limitado</span>
            </div>

            <h2
              className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Regístrate hoy y recibe GRATIS:
            </h2>

            <ul className="space-y-3 mb-6">
              {[
                { icon: "📚", text: "Guía PDF \"Los 7 modelos de ingresos pasivos que funcionan en 2025\"" },
                { icon: "🎯", text: "Plantilla de embudo de ventas lista para usar (valor €297)" },
                { icon: "🤖", text: "Pack de 50 prompts de IA para crear productos en 24h (valor €97)" },
                { icon: "🎓", text: "Mini-curso de 3h \"De cero a primera venta\"" },
                { icon: "👥", text: "Acceso al grupo privado de Telegram con 1.200 emprendedores" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-200">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <span className="text-sm leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-2xl p-4 flex items-center gap-3">
              <div className="text-3xl">⏰</div>
              <div>
                <p className="text-yellow-300 font-bold text-sm">OFERTA VÁLIDA SOLO HOY</p>
                <p className="text-gray-400 text-xs">Quedan <span className="text-yellow-400 font-bold">47 plazas</span> de 100. Se acaba a las 23:59.</p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <span>✅</span><span>Sin tarjeta de crédito</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>✅</span><span>14 días gratis</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>✅</span><span>Cancelas cuando quieras</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-gray-950 border-2 border-yellow-400/30 rounded-3xl p-7 shadow-2xl shadow-yellow-500/10">
            <h3 className="text-2xl font-black text-white mb-1">Empieza tu prueba gratuita</h3>
            <p className="text-gray-400 text-sm mb-5">14 días GRATIS. Sin tarjeta. Sin permanencia.</p>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
