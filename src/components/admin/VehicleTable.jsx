import { Car, Clock, Eye } from 'lucide-react';

const statusLabels = {
  auctioned: { label: 'Subastado', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  pickup: { label: 'En Grúa', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  port_usa: { label: 'Puerto USA', color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
  transit: { label: 'En Tránsito', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  customs: { label: 'En Aduana', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  ready: { label: 'Listo', color: 'bg-green-100 text-green-700 border-green-200' }
};

export default function VehicleTable({ vehicles, onSelectVehicle }) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden animate-slideIn" style={{ animationDelay: '0.2s' }}>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-carbon text-white">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider">
                Vehículo
              </th>
              <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider">
                VIN / Lote
              </th>
              <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider">
                Última Actualización
              </th>
              <th className="px-6 py-4 text-center text-xs font-black uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-100">
            {vehicles.map((vehicle, index) => {
              const status = statusLabels[vehicle.currentStatus] || statusLabels.auctioned;
              
              return (
                <tr
                  key={vehicle.id}
                  className="hover:bg-gray-50 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Vehículo */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {vehicle.imageUrl ? (
                        <img
                          src={vehicle.imageUrl}
                          alt={`${vehicle.brand} ${vehicle.model}`}
                          className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                          <Car className="text-gray-400" size={24} />
                        </div>
                      )}
                      <div>
                        <p className="font-black text-carbon">
                          {vehicle.brand} {vehicle.model}
                        </p>
                        <p className="text-sm text-gray-600 font-semibold">
                          Año {vehicle.year}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* VIN / Lote */}
                  <td className="px-6 py-4">
                    <p className="font-mono font-bold text-sm text-carbon">
                      {vehicle.vin || 'N/A'}
                    </p>
                    {vehicle.lotNumber && (
                      <p className="text-xs text-gray-600 font-semibold">
                        Lote: {vehicle.lotNumber}
                      </p>
                    )}
                  </td>

                  {/* Cliente */}
                  <td className="px-6 py-4">
                    <p className="font-bold text-carbon">{vehicle.clientName}</p>
                    {vehicle.clientPhone && (
                      <p className="text-sm text-gray-600 font-semibold">
                        {vehicle.clientPhone}
                      </p>
                    )}
                  </td>

                  {/* Estado */}
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black border-2 ${status.color}`}>
                      {status.label}
                    </span>
                  </td>

                  {/* Última Actualización */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 font-semibold">
                      <Clock size={14} strokeWidth={2.5} />
                      {vehicle.lastUpdate
                        ? new Date(vehicle.lastUpdate).toLocaleDateString('es-GT', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                          })
                        : 'Sin actualizar'
                      }
                    </div>
                  </td>

                  {/* Acciones */}
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onSelectVehicle(vehicle)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-burnt-orange text-white rounded-lg text-sm font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30"
                    >
                      <Eye size={16} strokeWidth={2.5} />
                      Ver/Editar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y-2 divide-gray-100">
        {vehicles.map((vehicle, index) => {
          const status = statusLabels[vehicle.currentStatus] || statusLabels.auctioned;
          
          return (
            <div
              key={vehicle.id}
              className="p-4 hover:bg-gray-50 transition-colors"
              onClick={() => onSelectVehicle(vehicle)}
            >
              <div className="flex gap-3 mb-3">
                {vehicle.imageUrl ? (
                  <img
                    src={vehicle.imageUrl}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-20 h-20 object-cover rounded-lg border-2 border-gray-200"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                    <Car className="text-gray-400" size={28} />
                  </div>
                )}
                <div className="flex-1">
                  <p className="font-black text-carbon mb-1">
                    {vehicle.brand} {vehicle.model} {vehicle.year}
                  </p>
                  <p className="text-xs text-gray-600 font-semibold mb-2">
                    {vehicle.clientName}
                  </p>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-black border-2 ${status.color}`}>
                    {status.label}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-600 font-semibold">
                <span>VIN: {vehicle.vin || 'N/A'}</span>
                <div className="flex items-center gap-1">
                  <Clock size={12} strokeWidth={2.5} />
                  {vehicle.lastUpdate
                    ? new Date(vehicle.lastUpdate).toLocaleDateString('es-GT', { day: '2-digit', month: 'short' })
                    : 'Sin actualizar'
                  }
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
