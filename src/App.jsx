export default function AurigasMazatlanPrototype() {
  return (
    <div className="bg-black text-white overflow-x-hidden font-sans">
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover scale-110 animate-pulse"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="inline-block px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl mb-8 text-sm tracking-[0.2em] uppercase">
            Experiencia Premium Mazatlán
          </div>

          <h1 className="text-5xl md:text-8xl font-black leading-none mb-8">
            Descubre
            <span className="block bg-gradient-to-r from-yellow-300 via-orange-400 to-amber-600 text-transparent bg-clip-text">
              Mazatlán
            </span>
            en Auriga
          </h1>

          <p className="text-lg md:text-2xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed">
            Una experiencia visual inmersiva inspirada en Apple, Tesla y las mejores plataformas de turismo premium.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold hover:scale-105 transition-all duration-300 shadow-2xl shadow-orange-500/30">
              Reservar Ahora
            </button>

            <button className="px-8 py-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl hover:bg-white/20 transition-all duration-300">
              Ver Experiencias
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/60 text-sm tracking-[0.3em] uppercase">
          Scroll
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative py-28 px-6 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Experiencias
              <span className="text-orange-400"> Únicas</span>
            </h2>
            <p className="text-white/60 text-xl max-w-3xl mx-auto">
              Tecnología visual moderna combinada con el espíritu tradicional de las aurigas de Mazatlán.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Malecón Sunset',
                desc: 'Recorridos cinematográficos frente al mar.',
                image:
                  'https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1974&auto=format&fit=crop',
              },
              {
                title: 'Tour Histórico',
                desc: 'Arquitectura, cultura y tradición sinaloense.',
                image:
                  'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop',
              },
              {
                title: 'Experiencia Nocturna',
                desc: 'Luces, música y vistas premium del puerto.',
                image:
                  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop',
              },
            ].map((card, index) => (
              <div
                key={index}
                className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl hover:-translate-y-4 hover:rotate-1 transition-all duration-500 shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />

                <img
                  src={card.image}
                  className="w-full h-[520px] object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute bottom-0 z-20 p-8">
                  <h3 className="text-3xl font-black mb-4">{card.title}</h3>
                  <p className="text-white/70 mb-6">{card.desc}</p>

                  <button className="px-5 py-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl hover:bg-orange-500 hover:border-orange-500 transition-all duration-300">
                    Explorar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-5 py-2 rounded-full bg-orange-500/10 border border-orange-400/20 text-orange-300 mb-6">
              Diseño Futurista
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Turismo con
              <span className="block text-transparent bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text">
                Tecnología Visual
              </span>
            </h2>

            <p className="text-white/60 text-xl leading-relaxed mb-8">
              El nuevo concepto digital transforma una página informativa tradicional en una experiencia inmersiva de alto impacto visual.
            </p>

            <div className="space-y-5">
              {[
                'Scroll cinematográfico',
                'Cards 3D interactivas',
                'Animaciones suaves',
                'Glassmorphism premium',
                'Optimización SEO avanzada',
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl"
                >
                  <div className="w-3 h-3 rounded-full bg-orange-400" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full" />

            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl rotate-2 hover:rotate-0 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
                className="w-full h-[650px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto text-center rounded-[3rem] border border-white/10 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 backdrop-blur-3xl p-16 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,165,0,0.25),transparent_60%)]" />

          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              ¿Listo para elevar
              <span className="block text-orange-400">
                la experiencia?
              </span>
            </h2>

            <p className="text-white/70 text-xl max-w-3xl mx-auto mb-10">
              Este concepto puede convertirse en una landing premium totalmente funcional, optimizada para SEO, reservas y conversión móvil.
            </p>

            <div className="flex flex-col md:flex-row gap-5 justify-center">
              <button className="px-10 py-5 rounded-full bg-gradient-to-r from-yellow-300 to-orange-500 text-black font-black text-lg hover:scale-105 transition-all duration-300 shadow-2xl shadow-orange-500/30">
                Iniciar Proyecto
              </button>

              <button className="px-10 py-5 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl hover:bg-white/20 transition-all duration-300 text-lg">
                Ver Demo Completa
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-white/40">
        Concept Prototype • Aurigas Mazatlán • Diseño Futurista Premium
      </footer>
    </div>
  )
}
