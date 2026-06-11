import { useState } from "react";
import { openCheckout, type PlanKey } from "./Checkout";

const plans = [
  {
    name: "Starter",
    planKey: "starter" as PlanKey,
    emoji: "🌱",
    monthly: 27,
    annual: 19,
    description: "Para empezar tu primer negocio pasivo",
    color: "border-gray-700",
    badge: null,
    features: [
      "1 tienda online",
      "Hasta 10 productos digitales",
      "Pagos automáticos (Stripe/PayPal)",
      "Dashboard básico de ingresos",
      "Email marketing (500 contactos)",
      "SSL y hosting incluido",
      "Soporte por email",
    ],
    notIncluded: [
      "Programa de afiliados",
      "IA para contenido",
      "Múltiples tiendas",
    ],
    cta: "Empezar gratis 14 días",
    ctaStyle: "bg-gray-800 hover:bg-gray-700 text-white border border-gray-600",
  },
  {
    name: "Growth",
    planKey: "growth" as PlanKey,
    emoji: "🚀",
    monthly: 67,
    annual: 47,
    description: "Para escalar a €5.000+/mes",
    color: "border-yellow-400",
    badge: "MÁS POPULAR",
    features: [
      "3 tiendas online",
      "Productos ilimitados",
      "Pagos automáticos multi-moneda",
      "Dashboard avanzado + analytics",
      "Email marketing (10.000 contactos)",
      "Programa de afiliados propio",
      "IA para crear contenido",
      "Cursos y membresías",
      "Upsells y downsells automáticos",
      "Soporte prioritario 24/7",
    ],
    notIncluded: [],
    cta: "Empezar gratis 14 días",
    ctaStyle:
      "bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 hover:opacity-90",
  },
  {
    name: "Empire",
    planKey: "empire" as PlanKey,
    emoji: "👑",
    monthly: 147,
    annual: 97,
    description: "Para construir un imperio digital",
    color: "border-purple-500",
    badge: null,
    features: [
      "Tiendas ilimitadas",
      "Todo en Growth +",
      "White label (tu marca propia)",
      "API completa",
      "Gestor de equipo (10 usuarios)",
      "Email marketing ilimitado",
      "Funnel builder visual",
      "Webinars automatizados",
      "Gestor de afiliados avanzado",
      "Manager dedicado",
      "Llamada estratégica mensual",
    ],
    notIncluded: [],
    cta: "Hablar con un experto",
    ctaStyle: "bg-purple-600 hover:bg-purple-700 text-white",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="precios" className="bg-gray-950 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest">
            Inversión transparente
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Empieza hoy.
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Paga menos de lo que ganarás mañana.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            14 días gratis, sin tarjeta de crédito. Cancela cuando quieras.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!annual ? "text-white" : "text-gray-500"}`}>
              Mensual
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                annual ? "bg-yellow-400" : "bg-gray-700"
              }`}
            >
              <div
                className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                  annual ? "translate-x-7" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? "text-white" : "text-gray-500"}`}>
              Anual{" "}
              <span className="text-yellow-400 font-bold">(-30% 🎉)</span>
            </span>
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative bg-gray-900 border-2 ${plan.color} rounded-3xl p-7 transition-all hover:scale-[1.02] ${
                plan.badge ? "shadow-2xl shadow-yellow-500/20" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 text-xs font-black px-4 py-1.5 rounded-full tracking-widest">
                  {plan.badge}
                </div>
              )}

              <div className="text-4xl mb-2">{plan.emoji}</div>
              <h3 className="text-xl font-black text-white mb-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-5">{plan.description}</p>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-black text-white">
                    €{annual ? plan.annual : plan.monthly}
                  </span>
                  <span className="text-gray-400 mb-2">/mes</span>
                </div>
                {annual && (
                  <p className="text-green-400 text-xs font-semibold mt-1">
                    Ahorras €{(plan.monthly - plan.annual) * 12}/año 🎉
                  </p>
                )}
              </div>

              <button
                onClick={() => openCheckout(plan.planKey)}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all mb-6 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </button>

              <div className="space-y-2.5">
                {plan.features.map((f, fi) => (
                  <div key={fi} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                    <span>{f}</span>
                  </div>
                ))}
                {plan.notIncluded.map((f, fi) => (
                  <div key={fi} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="mt-0.5 flex-shrink-0">✕</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gray-900 border border-gray-800 rounded-2xl px-8 py-5">
            <div className="text-5xl">🛡️</div>
            <div className="text-left">
              <h4 className="text-white font-bold">Garantía de 30 días sin riesgo</h4>
              <p className="text-gray-400 text-sm">
                Si en los primeros 30 días no estás satisfecho, te devolvemos el 100% de tu dinero.
                Sin preguntas. Sin complicaciones.
              </p>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm mb-6">Integrado con las mejores plataformas del mundo</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {["Stripe", "PayPal", "Mailchimp", "Zapier", "Shopify", "WordPress", "Notion", "Slack"].map((logo) => (
              <span key={logo} className="text-gray-400 font-bold text-sm tracking-widest uppercase">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
