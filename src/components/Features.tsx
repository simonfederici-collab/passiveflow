const features = [
  {
    icon: "🤖",
    title: "Automatización Total",
    description: "Pagos, entregas, emails y soporte funcionan solos. Tú solo supervisas desde el dashboard.",
    color: "from-yellow-500/20 to-orange-500/10 border-yellow-500/30",
    highlight: "text-yellow-400",
  },
  {
    icon: "📊",
    title: "Dashboard en Tiempo Real",
    description: "Visualiza tus ingresos, ventas, tráfico y conversiones en un solo lugar. Disponible 24/7.",
    color: "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
    highlight: "text-blue-400",
  },
  {
    icon: "📧",
    title: "Email Marketing Auto",
    description: "Secuencias de email que venden solas. Captura leads y conviértelos en clientes durmiendo.",
    color: "from-purple-500/20 to-pink-500/10 border-purple-500/30",
    highlight: "text-purple-400",
  },
  {
    icon: "🌍",
    title: "Ventas Internacionales",
    description: "Acepta pagos en 135 países. Multi-moneda, multi-idioma. Tu tienda global desde día uno.",
    color: "from-green-500/20 to-teal-500/10 border-green-500/30",
    highlight: "text-green-400",
  },
  {
    icon: "🔒",
    title: "Seguridad Bancaria",
    description: "Encriptación SSL, protección contra fraude y copias de seguridad automáticas cada hora.",
    color: "from-red-500/20 to-rose-500/10 border-red-500/30",
    highlight: "text-red-400",
  },
  {
    icon: "📱",
    title: "App Móvil Incluida",
    description: "Controla tu negocio desde el teléfono. Notificaciones de ventas en tiempo real donde estés.",
    color: "from-indigo-500/20 to-violet-500/10 border-indigo-500/30",
    highlight: "text-indigo-400",
  },
  {
    icon: "🎯",
    title: "SEO y Tráfico Orgánico",
    description: "Herramientas integradas de SEO para que Google te envíe clientes gratis todos los días.",
    color: "from-orange-500/20 to-amber-500/10 border-orange-500/30",
    highlight: "text-orange-400",
  },
  {
    icon: "🤝",
    title: "Programa de Afiliados",
    description: "Crea tu propio ejército de vendedores. Otros venden por ti y tú pagas solo por resultados.",
    color: "from-cyan-500/20 to-sky-500/10 border-cyan-500/30",
    highlight: "text-cyan-400",
  },
  {
    icon: "🧠",
    title: "IA para Crear Contenido",
    description: "Genera descripciones, emails, anuncios y posts en segundos con inteligencia artificial.",
    color: "from-pink-500/20 to-fuchsia-500/10 border-pink-500/30",
    highlight: "text-pink-400",
  },
];

const automationSteps = [
  { time: "00:00", event: "Cliente visita tu tienda vía Google", icon: "🔍" },
  { time: "00:02", event: "El sistema muestra el producto correcto al cliente correcto", icon: "🎯" },
  { time: "00:05", event: "Cliente compra — Stripe procesa el pago automáticamente", icon: "💳" },
  { time: "00:05", event: "Se envía el producto digital al email del cliente", icon: "📦" },
  { time: "00:06", event: "El cliente recibe su bienvenida y secuencia de email", icon: "📧" },
  { time: "Día 3", event: "El cliente recibe un upsell automático de €197", icon: "📈" },
  { time: "Mensual", event: "Informe de ganancias enviado a tu email", icon: "💰" },
];

export default function Features() {
  return (
    <section id="caracteristicas" className="bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest">
            Todo incluido
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Las herramientas que necesitas
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              para ganar en automático
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Todo lo que necesitas para construir, lanzar y escalar tu negocio de ingresos pasivos 
            está incluido en una sola plataforma.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {features.map((feat, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${feat.color} border rounded-2xl p-6 hover:scale-105 transition-all group cursor-default`}
            >
              <div className="text-4xl mb-3">{feat.icon}</div>
              <h3 className={`text-lg font-bold mb-2 ${feat.highlight}`}>{feat.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>

        {/* Automation flow */}
        <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 lg:p-12">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-black text-white mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
              Así funciona tu negocio en{" "}
              <span className="text-yellow-400">piloto automático</span>
            </h3>
            <p className="text-gray-400">Cada venta pasa por este flujo sin que muevas un dedo</p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400 to-orange-500 hidden sm:block" />

            <div className="space-y-6">
              {automationSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-4 sm:gap-6 relative">
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-gray-900 border-2 border-yellow-400 rounded-2xl flex items-center justify-center text-2xl">
                    {step.icon}
                  </div>
                  <div className="flex-1 bg-gray-900/50 border border-gray-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-gray-200 font-medium">{step.event}</p>
                    <span className="flex-shrink-0 text-yellow-400 text-sm font-bold bg-yellow-400/10 px-3 py-1 rounded-full">
                      {step.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-8 p-4 bg-gradient-to-r from-yellow-400/10 to-orange-500/10 border border-yellow-500/30 rounded-2xl">
            <p className="text-yellow-300 font-bold text-lg">
              💰 Tú solo supervisas el dashboard. El sistema hace todo el trabajo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
