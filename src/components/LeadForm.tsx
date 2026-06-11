import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  goal: string;
}

const initial: FormState = { name: "", email: "", whatsapp: "", goal: "€500/mes" };

export default function LeadForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ CONFIGURA TU WEBHOOK DE FORMSPREE O MAKE/ZAPIER
  // Para empezar sin backend: https://formspree.io/forms (gratis 50 envíos/mes)
  // O usa: https://form.taxi, https://getform.io, https://formspark.io
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

  // ✅ TU NÚMERO DE WHATSAPP CON CÓDIGO DE PAÍS (sin + ni espacios)
  // Ejemplo: 34600000000 para España
  const WHATSAPP_NUMBER = "34600000000";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Enviar a Formspree (o tu servicio preferido)
      await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          whatsapp: form.whatsapp,
          goal: form.goal,
          source: "passiveflow-landing",
          _subject: `🚀 Nuevo lead: ${form.name} - Objetivo: ${form.goal}`,
        }),
      }).catch(() => {});

      // También abrir WhatsApp con mensaje preescrito
      const message = `¡Hola! Soy ${form.name}. Mi email es ${form.email}. %0AMi objetivo es generar ${form.goal} en ingresos pasivos. %0AQuiero empezar con PassiveFlow.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");

      // Analytics
      if ((window as any).gtag) {
        (window as any).gtag("event", "lead_captured", {
          goal: form.goal,
          source: "landing_form",
        });
      }

      setSubmitted(true);
      setForm(initial);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center p-8 bg-green-500/10 border border-green-500/30 rounded-3xl">
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-2xl font-black text-white mb-2">¡Te contactaremos en menos de 24h!</h3>
        <p className="text-gray-400 mb-4">Mientras tanto, revisa tu WhatsApp para agilizar el proceso.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
        >
          Enviar otro mensaje →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-400 text-sm font-medium mb-1.5">Tu nombre</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Ej: Carlos"
          className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400 transition-colors"
        />
      </div>
      <div>
        <label className="block text-gray-400 text-sm font-medium mb-1.5">Email</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="tu@email.com"
          className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400 transition-colors"
        />
      </div>
      <div>
        <label className="block text-gray-400 text-sm font-medium mb-1.5">WhatsApp (con código país)</label>
        <input
          type="tel"
          required
          value={form.whatsapp}
          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
          placeholder="Ej: +34 600 000 000"
          className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400 transition-colors"
        />
      </div>
      <div>
        <label className="block text-gray-400 text-sm font-medium mb-1.5">¿Cuánto quieres ganar al mes?</label>
        <select
          value={form.goal}
          onChange={(e) => setForm({ ...form, goal: e.target.value })}
          className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
        >
          <option value="€500/mes">€500/mes (primeros 3 meses)</option>
          <option value="€1.000/mes">€1.000/mes (objetivo realista)</option>
          <option value="€3.000/mes">€3.000/mes (ya vivo de esto)</option>
          <option value="€5.000+/mes">€5.000+/mes (escalar al máximo)</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-4 rounded-2xl font-black text-lg hover:opacity-90 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full" />
            Enviando...
          </span>
        ) : (
          <>🚀 EMPEZAR AHORA — ES GRATIS</>
        )}
      </button>
      <p className="text-gray-500 text-xs text-center">
        🔒 Sin spam. Solo te contactaremos para ayudarte a empezar.
      </p>
    </form>
  );
}
