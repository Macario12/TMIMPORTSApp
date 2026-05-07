import { Star, Trash2, Clock } from 'lucide-react';

export default function FavoritesPanel({ favorites, onLoadFavorite, onDeleteFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg border border-gray-200 text-center">
        <Star className="mx-auto mb-3 text-gray-400" size={32} />
        <p className="text-gray-500 text-sm">
          No hay cotizaciones guardadas aún. Las últimas 5 cotizaciones aparecerán aquí.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-lg border border-orange-200">
      <div className="flex items-center gap-2 mb-4">
        <Star className="text-burnt-orange" size={20} fill="currentColor" />
        <h3 className="font-bold text-carbon uppercase text-sm">
          Últimas Cotizaciones
        </h3>
      </div>

      <div className="space-y-3">
        {favorites.map((fav, index) => (
          <div
            key={fav.id}
            className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="font-semibold text-carbon text-sm mb-1">
                  {fav.vehicleBrand} {fav.vehicleModel} {fav.vehicleYear}
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock size={12} />
                  {new Date(fav.timestamp).toLocaleString('es-GT', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
              <div className="text-right">
                <div className="text-burnt-orange font-bold text-sm">
                  Q {fav.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => onLoadFavorite(fav)}
                className="flex-1 bg-burnt-orange text-white px-3 py-1.5 rounded text-xs font-semibold hover:bg-orange-600 transition-colors"
              >
                Cargar
              </button>
              <button
                onClick={() => onDeleteFavorite(fav.id)}
                className="bg-red-500 text-white px-3 py-1.5 rounded text-xs font-semibold hover:bg-red-600 transition-colors flex items-center gap-1"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
