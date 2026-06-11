import { useState } from "react";

const models = [
  {
    id: "digital",
    icon: "📦",
    title: "Productos Digitales",
    tag: "Más popular",
    tagColor: "bg-yellow-400 text-gray-900",
    description: "Crea eBooks, plantillas, software, música o arte digital. Véndelos infinitas veces sin stock ni envíos.",
    earnings: "€500 – €8.000/mes",
    difficulty: "Fácil",
    time: "1–2 semanas",
    image: "/images/digital-products.jpg",
    features: [
      "✅ Sin inventario ni almacén",
      "✅ Entrega 100% automática",
      "✅ Margen de ganancia del 90–100%",
      "✅ Escala infinita",
      "✅ Plataformas: Gumroad, Etsy Digital",
    ],
    steps: [
      { num: "01", text: "Elige tu nicho y crea tu primer producto digital" },
      { num: "02", text: "Configura tu tienda automatizada en 48h" },
      { num: "03", text: "Activa el sistema de marketing automático" },
      { num: "04", text: "¡Recibe pagos mientras duermes!" },
    ],
  },
  {
    id: "afiliados",
    icon: "🔗",
    title: "Marketing de Afiliados",
    tag: "Sin inversión",
    tagColor: "bg-green-400 text-gray-900",
    description: "Recomienda productos de otros y gana comisiones del 5% al 75% por cada venta. Sin crear nada.",
    earnings: "€300 – €5.000/mes",
    difficulty: "Fácil",
    time: "Inmediato",
    image: "/images/affiliate.jpg",
    features: [
      "✅ Cero inversión inicial",
      "✅ Comisiones recurrentes",
      "✅ Cientos de nichos disponibles",
      "✅ Funciona con blog, redes o email",
      "✅ Amazon, ClickBank, ShareASale",
    ],
    steps: [
      { num: "01", text: "Regístrate en programas de afiliados de tu nicho" },
      { num: "02", text: "Crea contenido que genere tráfico orgánico" },
      { num: "03", text: "Configura el embudo de conversión automatizado" },
      { num: "04", text: "Cobra comisiones todos los meses" },
    ],
  },
  {
    id: "cursos",
    icon: "🎓",
    title: "Cursos Online",
    tag: "Mayor ingreso",
    tagColor: "bg-purple-400 text-gray-900",
    description: "Comparte tu conocimiento en video cursos que se venden solos. Una vez creado, genera ingresos para siempre.",
    earnings: "€1.000 – €15.000/mes",
    difficulty: "Medio",
    time: "3–4 semanas",
    image: "/images/digital-products.jpg",
    features: [
      "✅ Alto precio de venta (€97–€997)",
      "✅ Plataforma automatizada 24/7",
      "✅ Upsells y pagos recurrentes",
      "✅ Comunidad propia fidelizada",
      "✅ Udemy, Teachable, tu propia web",
    ],
    steps: [
      { num: "01", text: "Identifica tu expertise y valída tu idea de curso" },
      { num: "02", text: "Graba los módulos con nuestro sistema guiado" },
      { num: "03", text: "Lanza con embudo de ventas automático" },
      { num: "04", text: "Escala con publicidad y afiliados" },
    ],
  },
  {
    id: "suscripciones",
    icon: "🔄",
    title: "Membresías & SaaS",
    tag: "Ingresos fijos",
    tagColor: "bg-blue-400 text-gray-900",
    description: "Crea una comunidad premium o herramienta SaaS. Ingresos mensuales predecibles y recurrentes garantizados.",
    earnings: "€2.000 – €20.000/mes",
    difficulty: "Avanzado",
    time: "4–8 semanas",
    image: "/images/automation.jpg",
    features: [
      "✅ Ingresos 100% predecibles",
      "✅ Churn bajo con buena retención",
      "✅ Escala exponencial",
      "✅ Fácil de valorar para inversión",
      "✅ Stripe, Paddle, Lemon Squeezy",
    ],
    steps: [
      { num: "01", text: "Define el valor único de tu membresía o herramienta" },
      { num: "02", text: "Construye el MVP con nuestra guía paso a paso" },
      { num: "03", text: "Lanza con precio de fundador y capta 50 miembros" },
      { num: "04", text: "Automatiza la retención y escala" },
    ],
  },
];

export default function BusinessModels() {
  const [active, setActive] = useState("digital");
  const current = models.find((m) => m.id === active)!;

  return (
    <section id="modelos" className="bg-gray-950 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest">
            Elige tu camino
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            4 Modelos de Negocio
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Comprobados y Automatizados
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cada modelo está diseñado para funcionar en piloto automático. 
            Tú decides cuál se adapta mejor a tus habilidades y tiempo disponible.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {models.map((m) => (
            <button
              key={m.id}
              onClick={() => setActive(m.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                active === m.id
                  ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 scale-105 shadow-lg shadow-yellow-500/30"
                  : "bg-gray-900 text-gray-300 border border-gray-800 hover:border-yellow-500/50 hover:text-yellow-400"
              }`}
            >
              <span>{m.icon}</span>
              <span>{m.title}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="text-5xl">{current.icon}</div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-2xl font-black text-white">{current.title}</h3>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${current.tagColor}`}>
                    {current.tag}
                  </span>
                </div>
                <p className="text-gray-400">{current.description}</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
                <div className="text-yellow-400 text-lg font-black">{current.earnings}</div>
                <div className="text-gray-500 text-xs mt-0.5">Potencial mensual</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
                <div className="text-green-400 text-lg font-black">{current.difficulty}</div>
                <div className="text-gray-500 text-xs mt-0.5">Dificultad</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
                <div className="text-blue-400 text-lg font-black">{current.time}</div>
                <div className="text-gray-500 text-xs mt-0.5">Para empezar</div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-5">
              <h4 className="text-white font-bold mb-3">Ventajas clave:</h4>
              <ul className="space-y-2">
                {current.features.map((f, i) => (
                  <li key={i} className="text-gray-300 text-sm">{f}</li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div>
              <h4 className="text-white font-bold mb-3">Cómo empezar:</h4>
              <div className="space-y-3">
                {current.steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center">
                      <span className="text-yellow-400 text-xs font-bold">{step.num}</span>
                    </div>
                    <p className="text-gray-300 text-sm pt-1.5">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-gray-800">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-64 object-cover"
              />
              <div className="bg-gray-900 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white font-bold">Dashboard de Ingresos</span>
                  <span className="text-green-400 text-xs bg-green-400/10 px-2 py-1 rounded-full font-medium">
                    ● EN VIVO
                  </span>
                </div>
                {/* Fake chart bars */}
                <div className="flex items-end gap-2 h-24 mb-4">
                  {[40, 60, 45, 80, 65, 90, 75, 95, 70, 100, 85, 110].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-yellow-500 to-orange-400 opacity-80 hover:opacity-100 transition-opacity"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-gray-400 text-xs">Hoy</div>
                    <div className="text-white font-bold">€247</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Este mes</div>
                    <div className="text-white font-bold">€3.840</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Crecimiento</div>
                    <div className="text-green-400 font-bold">+34%</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 rounded-2xl px-4 py-2 shadow-xl">
              <div className="text-xs font-semibold">Última venta</div>
              <div className="text-sm font-black">€97 hace 3 min ⚡</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
