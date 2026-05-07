import { Calculator, TrendingUp, Shield, Zap } from 'lucide-react';

const Hero = () => {
  const features = [
    {
      icon: Calculator,
      title: 'Cálculo Preciso',
      description: 'Estimaciones exactas en tiempo real'
    },
    {
      icon: TrendingUp,
      title: 'Mejor Precio',
      description: 'Tarifas competitivas garantizadas'
    },
    {
      icon: Shield,
      title: 'Confiable',
      description: 'Años de experiencia en importación'
    },
    {
      icon: Zap,
      title: 'Rápido',
      description: 'Resultados instantáneos'
    }
  ];

  return (
    <div className="relative bg-gradient-to-br from-carbon via-carbon to-carbon/95 overflow-hidden">
      {/* Patrón de fondo técnico */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, #FF6B00 1px, transparent 1px),
            linear-gradient(to bottom, #FF6B00 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Contenido Principal */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-burnt-orange/10 border border-burnt-orange/30 rounded-full px-4 py-2">
              <div className="w-2 h-2 bg-burnt-orange rounded-full animate-pulse" />
              <span className="text-burnt-orange text-sm font-bold tracking-wide">
                SISTEMA PROFESIONAL DE IMPORTACIÓN
              </span>
            </div>

            {/* Título Principal */}
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-4">
                Importa tu
                <span className="block text-burnt-orange mt-2">
                  Vehículo
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 font-medium leading-relaxed">
                Calcula el costo total de importación a Guatemala con precisión profesional
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group relative px-8 py-4 bg-burnt-orange text-white rounded-lg font-bold text-lg shadow-xl shadow-burnt-orange/30 hover:shadow-2xl hover:shadow-burnt-orange/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Calculator size={24} strokeWidth={2.5} />
                  Calcular Ahora
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-burnt-orange to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              <button className="px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-lg font-bold text-lg border-2 border-white/10 hover:border-burnt-orange/50 hover:bg-white/10 transition-all duration-300">
                Ver Catálogo Copart
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-black text-traffic-yellow">500+</div>
                <div className="text-sm text-gray-400 font-semibold">Vehículos Importados</div>
              </div>
              <div>
                <div className="text-3xl font-black text-traffic-yellow">98%</div>
                <div className="text-sm text-gray-400 font-semibold">Satisfacción</div>
              </div>
              <div>
                <div className="text-3xl font-black text-traffic-yellow">24/7</div>
                <div className="text-sm text-gray-400 font-semibold">Soporte</div>
              </div>
            </div>
          </div>

          {/* Features Grid - Bento Style */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-burnt-orange/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-burnt-orange/20"
                >
                  <div className="bg-burnt-orange/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-burnt-orange/20 transition-colors">
                    <Icon className="text-burnt-orange" size={24} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-medium">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Decoración inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-burnt-orange to-transparent" />
    </div>
  );
};

export default Hero;
