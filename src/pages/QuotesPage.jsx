import { FileText, Clock, Trash2, Calculator, User, Car, DollarSign, Package, Ship } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function QuotesPage({ favorites, onLoadFavorite, onDeleteFavorite, setActiveTab }) {
  const navigate = useNavigate();

  const handleLoadQuote = (favorite) => {
    onLoadFavorite(favorite);
    setActiveTab('calculator');
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-smoke-white min-h-screen py-8 px-4 md:px-6 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-8 animate-fadeIn">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-burnt-orange p-3 rounded-xl shadow-lg shadow-burnt-orange/30">
              <FileText className="text-white" size={32} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-carbon leading-none">
                Mis Cotizaciones
              </h1>
              <p className="text-gray-600 font-bold mt-2">
                Historial de las últimas 5 cotizaciones guardadas
              </p>
            </div>
          </div>
        </div>

        {/* Contenido */}
        {favorites.length === 0 ? (
          // Estado vacío
          <div className="bg-white border-2 border-gray-200 rounded-xl p-12 text-center animate-slideIn">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="text-gray-400" size={40} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-black text-carbon mb-2">
              No hay cotizaciones guardadas
            </h3>
            <p className="text-gray-600 font-semibold mb-6">
              Las últimas 5 cotizaciones que realices aparecerán aquí automáticamente
            </p>
            <button
              onClick={() => {
                setActiveTab('calculator');
                navigate('/');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30"
            >
              <Calculator size={20} strokeWidth={2.5} />
              Ir a Calculadora
            </button>
          </div>
        ) : (
          // Lista de cotizaciones
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {favorites.map((fav, index) => (
              <div
                key={fav.id}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-burnt-orange hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-slideIn group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-burnt-orange/10 p-1.5 rounded-lg">
                        <Car className="text-burnt-orange" size={16} strokeWidth={2.5} />
                      </div>
                      <span className="text-xs font-black text-gray-500 uppercase tracking-wide">
                        Cotización #{favorites.length - index}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-carbon mb-1">
                      {fav.vehicleBrand} {fav.vehicleModel}
                    </h3>
                    <p className="text-sm text-gray-600 font-bold">
                      Año {fav.vehicleYear}
                    </p>
                  </div>
                </div>

                {/* Cliente */}
                {fav.formData.clientName && (
                  <div className="mb-4 pb-4 border-b-2 border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <User size={14} className="text-burnt-orange" strokeWidth={2.5} />
                      <span className="text-xs font-bold text-gray-600 uppercase">Cliente</span>
                    </div>
                    <p className="text-sm font-black text-carbon">
                      {fav.formData.clientName}
                    </p>
                    {fav.formData.clientPhone && (
                      <p className="text-xs text-gray-600 font-semibold">
                        {fav.formData.clientPhone}
                      </p>
                    )}
                  </div>
                )}

                {/* Detalles de costos */}
                <div className="space-y-2 mb-4">
                  {/* Subasta */}
                  {fav.formData.subastaPrice > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <DollarSign size={14} className="text-blue-500" strokeWidth={2.5} />
                        <span className="text-gray-600 font-bold">Subasta</span>
                      </div>
                      <span className="text-carbon font-black">
                        ${parseFloat(fav.formData.subastaPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  {/* Grúa */}
                  {fav.formData.grua > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Package size={14} className="text-purple-500" strokeWidth={2.5} />
                        <span className="text-gray-600 font-bold">Grúa</span>
                      </div>
                      <span className="text-carbon font-black">
                        ${parseFloat(fav.formData.grua).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  {/* Flete */}
                  {fav.formData.ship > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Ship size={14} className="text-cyan-500" strokeWidth={2.5} />
                        <span className="text-gray-600 font-bold">Flete</span>
                      </div>
                      <span className="text-carbon font-black">
                        ${parseFloat(fav.formData.ship).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="bg-gradient-to-br from-burnt-orange to-orange-600 rounded-lg p-4 mb-4">
                  <p className="text-white/80 text-xs font-bold mb-1">Total Estimado</p>
                  <p className="text-2xl font-black text-white">
                    Q {fav.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                {/* Fecha */}
                <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold mb-4">
                  <Clock size={12} strokeWidth={2.5} />
                  {new Date(fav.timestamp).toLocaleString('es-GT', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>

                {/* Botones de acción */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleLoadQuote(fav)}
                    className="flex-1 bg-burnt-orange text-white px-4 py-2.5 rounded-lg text-sm font-black hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30 flex items-center justify-center gap-2"
                  >
                    <Calculator size={16} strokeWidth={2.5} />
                    Cargar
                  </button>
                  <button
                    onClick={() => onDeleteFavorite(fav.id)}
                    className="bg-red-500 text-white px-4 py-2.5 rounded-lg text-sm font-black hover:bg-red-600 transition-all duration-300 flex items-center justify-center"
                  >
                    <Trash2 size={16} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info adicional */}
        {favorites.length > 0 && (
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 animate-slideIn" style={{ animationDelay: '0.5s' }}>
            <div className="flex gap-3">
              <FileText className="text-blue-500 flex-shrink-0" size={20} strokeWidth={2.5} />
              <div>
                <p className="text-sm font-bold text-blue-900 mb-1">
                  Gestión Automática
                </p>
                <p className="text-xs text-blue-700 font-semibold">
                  El sistema guarda automáticamente las últimas 5 cotizaciones. Las más antiguas se eliminan automáticamente.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
