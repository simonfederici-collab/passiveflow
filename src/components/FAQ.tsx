import { useState } from "react";

const faqs = [
  {
    q: "¿Necesito experiencia previa para empezar?",
    a: "No. PassiveFlow está diseñado para personas sin experiencia técnica ni en negocios. Nuestro sistema guiado paso a paso te lleva desde cero hasta tu primera venta. El 64% de nuestros usuarios no tenían experiencia previa.",
  },
  {
    q: "¿Cuánto tiempo necesito dedicar al mes?",
    a: "La configuración inicial lleva entre 1 y 4 semanas (según el modelo elegido), unas 2-3 horas al día. Una vez lanzado, la mayoría de usuarios dedican menos de 5 horas a la semana a supervisar su negocio. El resto es 100% automático.",
  },
  {
    q: "¿Cuánto dinero necesito para empezar?",
    a: "Con el plan Starter (€19/mes en anual) puedes empezar. Si eliges marketing de afiliados, la inversión inicial puede ser prácticamente cero. No necesitas inventario, stock, ni oficina. Solo tu ordenador o teléfono.",
  },
  {
    q: "¿En cuánto tiempo veré los primeros ingresos?",
    a: "Depende del modelo. Con afiliados, algunos usuarios logran su primera comisión en la primera semana. Con productos digitales o cursos, el promedio es de 3 a 6 semanas. Con membresías o SaaS, entre 4 y 8 semanas para el primer cliente de pago.",
  },
  {
    q: "¿Esto funciona en cualquier país?",
    a: "Sí. Aceptamos pagos de 135 países y la plataforma está disponible en español, inglés, portugués y más idiomas. Tienes clientes potenciales en todo el mundo desde el primer día.",
  },
  {
    q: "¿Qué pasa si no funciona? ¿Hay garantía?",
    a: "Ofrecemos garantía de devolución total del 100% durante los primeros 30 días, sin preguntas ni explicaciones. Además, tienes 14 días de prueba gratuita sin tarjeta de crédito. No tienes nada que perder.",
  },
  {
    q: "¿Es esto una estafa o un esquema piramidal?",
    a: "No. PassiveFlow es una plataforma legítima de comercio electrónico para vender productos y servicios digitales. No prometemos 'hacerte rico rápido', sino construir un negocio real y sostenible. Tenemos 12.847 usuarios activos con resultados verificables.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Absolutamente. No hay contratos ni permanencia mínima. Puedes cancelar tu suscripción en cualquier momento desde tu panel de control. Si cancelas en el periodo anual, recibirás un reembolso proporcional.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-gray-950 py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest">
            Tienes dudas
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Preguntas{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              frecuentes
            </span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-gray-900 border rounded-2xl overflow-hidden transition-all ${
                open === i ? "border-yellow-400/50" : "border-gray-800"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className={`font-semibold ${open === i ? "text-yellow-400" : "text-white"}`}>
                  {faq.q}
                </span>
                <span
                  className={`ml-4 flex-shrink-0 text-xl transition-transform ${
                    open === i ? "rotate-45 text-yellow-400" : "text-gray-500"
                  }`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-400">
            ¿Tienes más preguntas?{" "}
            <button className="text-yellow-400 hover:text-yellow-300 font-semibold transition-colors">
              Chatea con nuestro equipo →
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
