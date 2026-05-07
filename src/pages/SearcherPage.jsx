import TariffSearcher from '../components/TariffSearcher';

export default function SearcherPage({ onApplyToCalculator, setActiveTab }) {
  const handleApplyAndNavigate = (tariffData) => {
    onApplyToCalculator(tariffData);
    setActiveTab('calculator');
  };

  return (
    <div className="bg-smoke-white min-h-screen py-8 px-5 pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-carbon mb-3">
            Buscador de Tarifas Global
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Encuentra las mejores tarifas de grúa y flete marítimo para tu importación. 
            Búsqueda instantánea en más de 500 ubicaciones.
          </p>
        </div>

        {/* Searcher Component */}
        <TariffSearcher onApplyToCalculator={handleApplyAndNavigate} />

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-burnt-orange">
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="font-bold text-carbon mb-2">Búsqueda Inteligente</h3>
            <p className="text-sm text-gray-600">
              Encuentra tarifas por ciudad o estado con autocompletado instantáneo
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-burnt-orange">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="font-bold text-carbon mb-2">Precios Actualizados</h3>
            <p className="text-sm text-gray-600">
              Tarifas 2026 de grúa y flete marítimo desde todos los puertos principales
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-burnt-orange">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-bold text-carbon mb-2">Aplicación Rápida</h3>
            <p className="text-sm text-gray-600">
              Un clic para aplicar tarifas directamente a tu calculadora de importación
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
