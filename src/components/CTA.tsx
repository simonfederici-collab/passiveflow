import { openCheckout } from "./Checkout";

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0a1a 0%, #1a1a0a 100%)" }}>
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-yellow-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-6xl mb-4">💸</div>
        <h2
          className="text-4xl sm:text-6xl font-black text-white mb-6 leading-tight"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Cada día que esperas
          <br />
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            es dinero que pierdes
          </span>
        </h2>
        <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
          Mientras lees esto, otros están generando ingresos pasivos con PassiveFlow. 
          Empieza hoy gratis. Sin tarjeta. Sin riesgo.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={() => openCheckout("growth")}
            className="w-full sm:w-auto group bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-10 py-5 rounded-2xl text-xl font-black hover:opacity-90 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/40"
          >
            🚀 Empezar GRATIS ahora
          </button>
          <div className="text-gray-400 text-sm">
            ✓ 14 días gratis &nbsp;·&nbsp; ✓ Sin tarjeta &nbsp;·&nbsp; ✓ Cancela cuando quieras
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { icon: "🔒", text: "Pagos seguros SSL" },
            { icon: "🛡️", text: "Garantía 30 días" },
            { icon: "⚡", text: "Configuración en 15 min" },
            { icon: "🌍", text: "Funciona en 135 países" },
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
