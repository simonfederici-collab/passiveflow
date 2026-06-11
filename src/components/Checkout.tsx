import { useState } from "react";

// ============================================
// 🔗 ENLACES DE PAGO HOTMART (EDITAR AQUÍ)
// ============================================
// Si cambias los enlaces, solo tienes que editar estas 3 URLs:
// - Plan Starter (€19/mes)
// - Plan Growth (€47/mes) ← MÁS POPULAR
// - Plan Empire (€97/mes)
//
// 📋 CÓMO OBTENER TUS ENLACES DE HOTMART:
//   1. Entra a https://app-vlc.hotmart.com (o https://hotmart.com/es)
//   2. Ve a "Productos" en el menú lateral
//   3. Crea un producto para cada plan (Starter, Growth, Empire)
//   4. En cada producto, ve a la pestaña "Ofertas"
//   5. Copia el "Enlace de checkout" (empieza con https://pay.hotmart.com/...)
//   6. Pégalo abajo
// ============================================

export const checkoutLinks = {
  starter: "https://pay.hotmart.com/V106280753Q",
  growth: "https://pay.hotmart.com/D106281328Q",
  empire: "https://pay.hotmart.com/D106281378T",
};

// Tipo de plan
export type PlanKey = "starter" | "growth" | "empire";

// Función para abrir el Checkout de Lemon Squeezy
export function openCheckout(plan: PlanKey) {
  const url = checkoutLinks[plan];

  // Si el enlace es el placeholder, mostrar mensaje informativo
  if (!url || url.startsWith("REEMPLAZA_")) {
    alert(
      "⚠️ Los enlaces de pago aún no están configurados.\n\n" +
        "Ponte en contacto con el administrador de PassiveFlow.\n\n" +
        "Mientras tanto, puedes escribirnos por WhatsApp para más información."
    );
    return;
  }

  // Tracking de evento (si tienes Google Analytics)
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", "purchase_started", {
      currency: "EUR",
      value: plan === "starter" ? 19 : plan === "growth" ? 47 : 97,
      plan_name: plan,
      provider: "hotmart",
    });
  }

  // Abrir Hotmart Checkout en nueva pestaña
  window.open(url, "_blank", "noopener,noreferrer");
}

// Componente visual con los 3 planes
export default function Checkout() {
  const [loading, setLoading] = useState<PlanKey | null>(null);

  const plans: { key: PlanKey; emoji: string; name: string; price: number }[] = [
    { key: "starter", emoji: "🌱", name: "Starter", price: 19 },
    { key: "growth", emoji: "🚀", name: "Growth", price: 47 },
    { key: "empire", emoji: "👑", name: "Empire", price: 97 },
  ];

  const onCheckout = (plan: PlanKey) => {
    setLoading(plan);
    openCheckout(plan);
    setTimeout(() => setLoading(null), 2000);
  };

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {plans.map((plan) => (
        <button
          key={plan.key}
          onClick={() => onCheckout(plan.key)}
          disabled={loading === plan.key}
          className={`relative p-4 rounded-2xl border transition-all ${
            loading === plan.key
              ? "border-yellow-400 bg-yellow-400/10 scale-95"
              : "border-gray-700 bg-gray-900 hover:border-yellow-400/50 hover:scale-105"
          }`}
        >
          {loading === plan.key && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900/90 rounded-2xl">
              <div className="animate-spin w-6 h-6 border-2 border-yellow-400 border-t-transparent rounded-full" />
            </div>
          )}
          <div className="text-3xl mb-1">{plan.emoji}</div>
          <div className="text-white font-bold">{plan.name}</div>
          <div className="text-yellow-400 font-black text-xl">€{plan.price}/mes</div>
          <div className="text-xs text-gray-400 mt-2">Pagos seguros 🔒</div>
        </button>
      ))}
    </div>
  );
}
