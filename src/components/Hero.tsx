import { useState, useEffect } from "react";
import { openCheckout } from "./Checkout";

const stats = [
  { value: "€4.200", label: "Ingreso promedio/mes", icon: "💰" },
  { value: "97%", label: "Automatizado", icon: "🤖" },
  { value: "12.000+", label: "Emprendedores activos", icon: "🚀" },
  { value: "24/7", label: "Trabajando por ti", icon: "⏰" },
];

const ticker = [
  "💸 Carlos ganó €890 mientras dormía",
  "🎯 María vendió 47 cursos ayer automáticamente",
  "🏖️ Pedro generó €2.300 desde la playa",
  "📦 Ana vendió 120 productos digitales esta semana",
  "🌍 Luis cobra afiliados de 18 países",
];

export default function Hero() {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % ticker.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const target = 4200;
    const step = Math.ceil(target / 80);
    if (counter < target) {
      const timeout = setTimeout(() => setCounter((prev) => Math.min(prev + step, target)), 20);
      return () => clearTimeout(timeout);
    }
  }, [counter]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a0a1a 0%, #0f172a 40%, #1a1a2e 70%, #0a0a1a 100%)",
      }}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(250,204,21,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Live ticker */}
      <div className="relative z-10 bg-yellow-500/10 border-b border-yellow-500/20 py-2 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
          <span className="flex-shrink-0 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded">
            🔴 EN VIVO
          </span>
          <p className="text-yellow-300 text-sm font-medium transition-all duration-500">
            {ticker[tickerIndex]}
          </p>
        </div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-2 mb-6">
          <span className="text-yellow-400 text-sm">⚡</span>
          <span className="text-yellow-300 text-sm font-medium">El sistema automatizado #1 en español</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
          Tu dinero trabajando{" "}
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            mientras tú duermes
          </span>
        </h1>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
          Construye un negocio online completamente automatizado. Productos digitales, afiliados, 
          cursos y suscripciones que generan{" "}
          <strong className="text-white">ingresos pasivos reales</strong> sin que tengas que estar presente.
        </p>

        {/* Live counter */}
        <div className="inline-flex items-center gap-3 bg-gray-900/80 border border-yellow-500/30 rounded-2xl px-6 py-3 mb-8">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-gray-400 text-sm">La comunidad generó hoy:</span>
          <span className="text-2xl font-black text-yellow-400">
            €{counter.toLocaleString("es-ES")}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => openCheckout("growth")}
            className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-2xl text-lg font-bold hover:opacity-90 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/30 w-full sm:w-auto"
          >
            🚀 Empezar a ganar ahora
            <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
          </button>
          <button
            onClick={() => scrollTo("modelos")}
            className="flex items-center gap-2 text-white border border-gray-600 hover:border-yellow-400 px-8 py-4 rounded-2xl text-lg font-medium hover:text-yellow-400 transition-all w-full sm:w-auto justify-center"
          >
            ▶ Ver cómo funciona
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-gray-900/60 border border-gray-800 hover:border-yellow-500/50 rounded-2xl p-4 transition-all hover:scale-105"
            >
              <div className="text-3xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-black text-white mb-0.5">{stat.value}</div>
              <div className="text-gray-400 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-yellow-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
