import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Carlos Martínez",
    role: "Ex-empleado bancario",
    location: "Madrid, España",
    avatar: "🧑‍💼",
    income: "€4.800/mes",
    months: "5 meses",
    rating: 5,
    text: "Empecé vendiendo una guía de inversiones por €37. Al quinto mes ya tenía 3 productos digitales y ganaba más que con mi trabajo en el banco. Lo mejor es que puedo estar con mis hijos mientras el dinero entra solo.",
    model: "Productos Digitales",
  },
  {
    name: "María López",
    role: "Diseñadora freelance",
    location: "Buenos Aires, Argentina",
    avatar: "👩‍🎨",
    income: "€2.300/mes",
    months: "3 meses",
    rating: 5,
    text: "Subí mis plantillas de Canva y Figma a la plataforma y en el primer mes gané €340. Tres meses después, durmiendo 8 horas, viajando por Europa y ganando €2.300. Esto es real.",
    model: "Productos Digitales",
  },
  {
    name: "Pedro Sánchez",
    role: "Estudiante universitario",
    location: "Ciudad de México",
    avatar: "🧑‍🎓",
    income: "€1.100/mes",
    months: "2 meses",
    rating: 5,
    text: "Sin experiencia en negocios, con 21 años, hice mi primer €1.000 en internet. Solo sigo cursos de marketing de afiliados. Ahora pago mis estudios y viajes con esto.",
    model: "Afiliados",
  },
  {
    name: "Ana García",
    role: "Profesora de yoga",
    location: "Barcelona, España",
    avatar: "🧘‍♀️",
    income: "€6.200/mes",
    months: "8 meses",
    rating: 5,
    text: "Grabé un curso de yoga en casa con mi móvil. A los 8 meses tengo 847 alumnos de 23 países. Los ingresos de membresía son fijos cada mes. Enseño en vivo solo 2 horas por semana.",
    model: "Cursos Online",
  },
  {
    name: "Luis Rodríguez",
    role: "Ingeniero de software",
    location: "Lima, Perú",
    avatar: "👨‍💻",
    income: "€9.500/mes",
    months: "11 meses",
    rating: 5,
    text: "Lancé un micro-SaaS para gestión de tareas. Con PassiveFlow monté toda la automatización. Ahora tengo 340 clientes de pago recurrente. Es el mejor negocio que he creado.",
    model: "SaaS / Membresía",
  },
  {
    name: "Sofía Torres",
    role: "Madre en casa",
    location: "Bogotá, Colombia",
    avatar: "👩‍👧",
    income: "€1.800/mes",
    months: "4 meses",
    rating: 5,
    text: "Pensé que los negocios online eran complicados. Con el sistema guiado monté mi tienda de recetas veganas en un fin de semana. Ahora gano €1.800 al mes vendiendo recetarios PDF.",
    model: "Productos Digitales",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonios" className="bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest">
            Historias reales
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Ellos ya lo lograron.
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              ¿Cuándo empiezas tú?
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Más de 12.000 emprendedores generan ingresos pasivos reales con PassiveFlow. 
            Estas son algunas de sus historias.
          </p>
        </div>

        {/* Featured testimonial (carousel) */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 lg:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-400/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange-500/5 rounded-full translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>

              <p className="text-gray-200 text-lg leading-relaxed mb-6 italic">
                "{testimonials[current].text}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{testimonials[current].avatar}</div>
                  <div>
                    <div className="text-white font-bold">{testimonials[current].name}</div>
                    <div className="text-gray-400 text-sm">{testimonials[current].role}</div>
                    <div className="text-gray-500 text-xs">📍 {testimonials[current].location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-yellow-400">{testimonials[current].income}</div>
                  <div className="text-gray-400 text-sm">en {testimonials[current].months}</div>
                  <div className="text-xs bg-gray-800 text-gray-300 rounded-full px-2 py-0.5 mt-1 inline-block">
                    {testimonials[current].model}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? "bg-yellow-400 w-6" : "bg-gray-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Grid of mini testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`text-left bg-gray-950 border rounded-2xl p-5 transition-all hover:scale-[1.02] ${
                i === current ? "border-yellow-400" : "border-gray-800 hover:border-gray-700"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">{t.avatar}</div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.location}</div>
                </div>
                <div className="ml-auto text-yellow-400 font-black text-sm">{t.income}</div>
              </div>
              <p className="text-gray-400 text-xs line-clamp-2">{t.text}</p>
            </button>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-16 bg-gradient-to-r from-yellow-400/10 via-orange-500/10 to-yellow-400/10 border border-yellow-500/20 rounded-3xl p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: "12.847", label: "Emprendedores activos", icon: "👥" },
              { value: "€3.2M", label: "Generados este mes", icon: "💰" },
              { value: "4.9/5", label: "Valoración media", icon: "⭐" },
              { value: "92%", label: "Tasa de éxito a 6 meses", icon: "🏆" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="text-2xl lg:text-3xl font-black text-white">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
