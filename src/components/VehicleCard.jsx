import { MapPin, Star, DollarSign } from 'lucide-react';
import { isRecommendedVehicle, formatUSD } from '../utils/copartCalculations';

const VehicleCard = ({ vehicle, onClick }) => {
  const isRecommended = isRecommendedVehicle(vehicle);
  const mainImage = vehicle.images?.[0] || 'https://via.placeholder.com/400x300/2D2D2D/FF6B00?text=No+Image';

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg overflow-hidden border-2 border-gray-200 hover:border-burnt-orange transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-burnt-orange/20 transform hover:-translate-y-1"
    >
      {/* Imagen */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={mainImage}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Badge Recomendado */}
        {isRecommended && (
          <div className="absolute top-3 right-3 bg-traffic-yellow text-carbon px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
            <Star size={12} fill="currentColor" />
            RECOMENDADO
          </div>
        )}
        
        {/* Current Bid */}
        <div className="absolute bottom-3 left-3 bg-carbon/90 backdrop-blur-sm px-3 py-2 rounded-lg">
          <p className="text-gray-300 text-xs font-bold">Current Bid</p>
          <p className="text-traffic-yellow text-xl font-black">
            {formatUSD(vehicle.currentBid)}
          </p>
        </div>
      </div>

      {/* Información */}
      <div className="p-4">
        {/* Título */}
        <h3 className="text-carbon font-black text-lg mb-2 line-clamp-1">
          {vehicle.year} {vehicle.make} {vehicle.model}
        </h3>
        
        {vehicle.trim && (
          <p className="text-gray-600 text-sm font-bold mb-3">{vehicle.trim}</p>
        )}

        {/* Especificaciones */}
        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <MapPin size={14} className="text-burnt-orange" strokeWidth={2.5} />
            <span className="text-gray-700 font-semibold">{vehicle.location}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 font-bold">Odómetro:</span>
            <span className="text-carbon font-black">
              {vehicle.odometer?.toLocaleString()} mi
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 font-bold">Título:</span>
            <span className={`font-black ${
              vehicle.titleType?.toLowerCase().includes('clean')
                ? 'text-green-600'
                : 'text-yellow-600'
            }`}>
              {vehicle.titleType}
            </span>
          </div>
          
          {vehicle.primaryDamage && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 font-bold">Daño:</span>
              <span className="text-red-600 text-xs font-bold">{vehicle.primaryDamage}</span>
            </div>
          )}
        </div>

        {/* Lote */}
        <div className="pt-3 border-t-2 border-gray-200">
          <p className="text-gray-500 text-xs font-bold">
            Lote: <span className="text-carbon font-mono font-black">{vehicle.lotNumber}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
