import { MapPin, Truck, Package, Ship } from 'lucide-react';
import { getEstados, getCiudadesPorEstado } from '../data/tarifasGruas';
import { getTiposVehiculo, getRutasPorTipo, getPrecioRuta, getMedidasVehiculo } from '../data/tarifasFletes';
import SnowZoneAlert from './SnowZoneAlert';
import CorrosionAlert from './CorrosionAlert';

export default function LogisticsCard({ formData, setFormData }) {
  const estados = getEstados();
  const ciudades = formData.estado ? getCiudadesPorEstado(formData.estado) : [];
  const tiposVehiculo = getTiposVehiculo();
  const rutas = formData.tipoVehiculo ? getRutasPorTipo(formData.tipoVehiculo) : [];
  const medidas = formData.tipoVehiculo ? getMedidasVehiculo(formData.tipoVehiculo) : '';

  // Estados de zonas de nieve
  const snowZoneStates = [
    'Colorado', 'Washington', 'Idaho', 'Montana', 'Wyoming', 
    'Minnesota', 'Wisconsin', 'Michigan', 'Illinois', 'Indiana',
    'Ohio', 'Pennsylvania', 'New York', 'Massachusetts', 'Connecticut'
  ];

  const isSnowZone = snowZoneStates.includes(formData.estado);

  // Estados con riesgo de corrosión
  const corrosionRiskStates = ['Washington', 'Colorado', 'Idaho', 'Utah'];
  const hasCorrosionRisk = corrosionRiskStates.includes(formData.estado);

  const handleEstadoChange = (estado) => {
    setFormData(prev => ({ 
      ...prev, 
      estado: estado,
      ciudad: '',
      grua: 0
    }));
  };

  const handleCiudadChange = (index) => {
    const ciudadSeleccionada = ciudades[index];
    if (ciudadSeleccionada) {
      const precio = typeof ciudadSeleccionada.precio === 'number' ? ciudadSeleccionada.precio : 0;
      const esCotizar = ciudadSeleccionada.precio === 'Cotizar';
      setFormData(prev => ({ 
        ...prev, 
        ciudad: `${ciudadSeleccionada.ciudad} - ${ciudadSeleccionada.patio}`,
        grua: precio,
        gruaCotizar: esCotizar
      }));
    }
  };

  const handleTipoVehiculoChange = (tipo) => {
    setFormData(prev => ({
      ...prev,
      tipoVehiculo: tipo,
      rutaFlete: '',
      ship: 0
    }));
  };

  const handleRutaFleteChange = (ruta) => {
    const precio = getPrecioRuta(formData.tipoVehiculo, ruta);
    setFormData(prev => ({
      ...prev,
      rutaFlete: ruta,
      ship: precio
    }));
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 hover:border-burnt-orange transition-all duration-300 hover:shadow-xl animate-slideIn" style={{ animationDelay: '0.2s' }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-burnt-orange/10 p-2.5 rounded-lg border border-burnt-orange/20">
          <Truck className="text-burnt-orange" size={20} strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="text-lg font-black text-carbon">
            Logística Dinámica
          </h3>
          <p className="text-xs text-gray-600 font-bold">
            Rutas y costos de transporte
          </p>
        </div>
      </div>

      {/* Campos */}
      <div className="space-y-4">
        {/* Estado */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <MapPin size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Estado (USA)
          </label>
          <select
            value={formData.estado || ''}
            onChange={(e) => handleEstadoChange(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          >
            <option value="">Selecciona un estado</option>
            {estados.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>

        {/* Alertas */}
        {isSnowZone && <SnowZoneAlert />}
        {hasCorrosionRisk && <CorrosionAlert />}

        {/* Ciudad/Patio */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <Truck size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Ciudad / Patio (Grúa)
          </label>
          <select
            value={formData.ciudad || ''}
            onChange={(e) => handleCiudadChange(e.target.selectedIndex - 1)}
            disabled={!formData.estado}
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed font-semibold"
          >
            <option value="">
              {formData.estado ? 'Selecciona ciudad/patio' : 'Primero selecciona un estado'}
            </option>
            {ciudades.map((ciudad, index) => {
              const precioTexto = typeof ciudad.precio === 'number' 
                ? `$${ciudad.precio.toFixed(2)}` 
                : ciudad.precio;
              return (
                <option key={index} value={`${ciudad.ciudad} - ${ciudad.patio}`}>
                  {ciudad.ciudad} - {ciudad.patio} - {precioTexto}
                </option>
              );
            })}
          </select>
          {formData.grua > 0 && !formData.gruaCotizar && (
            <p className="text-xs text-burnt-orange mt-1.5 font-black">
              ✓ Costo de grúa: ${formData.grua.toFixed(2)}
            </p>
          )}
          {formData.gruaCotizar && (
            <p className="text-xs text-burnt-orange mt-1.5 font-black italic">
              ⚠️ Contactar para precio especial
            </p>
          )}
        </div>

        {/* Tipo Vehículo */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <Package size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Tipo de Vehículo
          </label>
          <select
            value={formData.tipoVehiculo || ''}
            onChange={(e) => handleTipoVehiculoChange(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          >
            <option value="">Selecciona el tamaño del vehículo</option>
            {tiposVehiculo.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo} - {getMedidasVehiculo(tipo)}
              </option>
            ))}
          </select>
        </div>

        {/* Ruta Flete */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <Ship size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Ruta de Flete Marítimo
          </label>
          <select
            value={formData.rutaFlete || ''}
            onChange={(e) => handleRutaFleteChange(e.target.value)}
            disabled={!formData.tipoVehiculo}
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed font-semibold"
          >
            <option value="">
              {formData.tipoVehiculo ? 'Selecciona la ruta' : 'Primero selecciona el tipo de vehículo'}
            </option>
            {rutas.map((ruta) => {
              const precio = getPrecioRuta(formData.tipoVehiculo, ruta);
              return (
                <option key={ruta} value={ruta}>
                  {ruta} - ${precio.toFixed(2)}
                </option>
              );
            })}
          </select>
          {formData.ship > 0 && (
            <p className="text-xs text-burnt-orange mt-1.5 font-black">
              ✓ Costo de flete: ${formData.ship.toFixed(2)}
            </p>
          )}
          {medidas && (
            <p className="text-xs text-gray-500 mt-1.5 font-semibold italic">
              📏 {medidas}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
