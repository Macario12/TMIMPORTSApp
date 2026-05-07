import { Car, Truck, Ship, User, Hash, Calendar, MapPin, Package, Wrench } from 'lucide-react';
import { getEstados, getCiudadesPorEstado } from '../data/tarifasGruas';
import { getTiposVehiculo, getRutasPorTipo, getPrecioRuta, getMedidasVehiculo, getRegionDesdeEstado } from '../data/tarifasFletes';
import SnowZoneAlert from './SnowZoneAlert';
import CorrosionAlert from './CorrosionAlert';

export default function CalculatorForm({ formData, setFormData }) {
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

  // Estados con riesgo de corrosión (sal en carreteras)
  const corrosionRiskStates = ['Washington', 'Colorado', 'Idaho', 'Utah'];
  const hasCorrosionRisk = corrosionRiskStates.includes(formData.estado);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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
    <div>
      {/* Nueva Sección: Información del Cliente y Vehículo */}
      <div className="text-lg font-bold mb-5 text-carbon uppercase border-l-4 border-burnt-orange pl-4">
        Información del Cliente y Vehículo
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="mb-5">
          <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
            <User size={16} className="text-burnt-orange" />
            Nombre Completo:
          </label>
          <input
            type="text"
            value={formData.clientName}
            onChange={(e) => handleChange('clientName', e.target.value)}
            placeholder="Ej: Juan Pérez García"
            className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
            <User size={16} className="text-burnt-orange" />
            Teléfono/WhatsApp:
          </label>
          <input
            type="text"
            value={formData.clientPhone}
            onChange={(e) => handleChange('clientPhone', e.target.value)}
            placeholder="Ej: +502 1234-5678"
            className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
            <Car size={16} className="text-burnt-orange" />
            Marca:
          </label>
          <input
            type="text"
            value={formData.vehicleBrand}
            onChange={(e) => handleChange('vehicleBrand', e.target.value)}
            placeholder="Ej: Toyota"
            className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
            <Car size={16} className="text-burnt-orange" />
            Modelo:
          </label>
          <input
            type="text"
            value={formData.vehicleModel}
            onChange={(e) => handleChange('vehicleModel', e.target.value)}
            placeholder="Ej: Corolla"
            className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
            <Calendar size={16} className="text-burnt-orange" />
            Año:
          </label>
          <input
            type="number"
            value={formData.vehicleYear}
            onChange={(e) => handleChange('vehicleYear', e.target.value)}
            placeholder="Ej: 2020"
            className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
            <Hash size={16} className="text-burnt-orange" />
            VIN (Número de Chasis):
          </label>
          <input
            type="text"
            value={formData.vehicleVIN}
            onChange={(e) => handleChange('vehicleVIN', e.target.value)}
            placeholder="Ej: 1HGBH41JXMN109186"
            className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
          />
        </div>
      </div>

      <div className="text-lg font-bold mb-5 text-carbon uppercase border-l-4 border-burnt-orange pl-4">
        Valores de Subasta
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <Car size={16} className="text-burnt-orange" />
          Precio Final de Subasta (USD):
        </label>
        <input
          type="number"
          value={formData.subastaPrice}
          onChange={(e) => handleChange('subastaPrice', e.target.value)}
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600">
          Valor Referencia SAT (USD):
        </label>
        <input
          type="number"
          value={formData.satPrice}
          onChange={(e) => handleChange('satPrice', e.target.value)}
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <Car size={16} className="text-burnt-orange" />
          Link de Subasta (Opcional):
        </label>
        <input
          type="url"
          value={formData.auctionLink}
          onChange={(e) => handleChange('auctionLink', e.target.value)}
          placeholder="https://www.copart.com/lot/..."
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
        />
        <p className="text-xs text-gray-500 mt-1 italic">
          Este link aparecerá en el PDF para referencia rápida
        </p>
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <Wrench size={16} className="text-burnt-orange" />
          Costo de Reparación Estimado (USD):
        </label>
        <input
          type="number"
          value={formData.repairCost || 0}
          onChange={(e) => handleChange('repairCost', e.target.value)}
          placeholder="0.00"
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
        />
        <p className="text-xs text-gray-500 mt-1 italic">
          Este costo se sumará al total final en Quetzales
        </p>
      </div>

      <div className="text-lg font-bold mb-5 mt-8 text-carbon uppercase border-l-4 border-burnt-orange pl-4">
        Logística y Destino
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <MapPin size={16} className="text-burnt-orange" />
          Estado (USA):
        </label>
        <select
          value={formData.estado || ''}
          onChange={(e) => handleEstadoChange(e.target.value)}
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
        >
          <option value="">Selecciona un estado</option>
          {estados.map((estado) => (
            <option key={estado} value={estado}>
              {estado}
            </option>
          ))}
        </select>
      </div>

      {/* Alerta de Zona de Nieve */}
      {isSnowZone && <SnowZoneAlert />}

      {/* Alerta de Riesgo de Corrosión */}
      {hasCorrosionRisk && <CorrosionAlert />}

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <Truck size={16} className="text-burnt-orange" />
          Ciudad / Patio (Grúa):
        </label>
        <select
          value={formData.ciudad || ''}
          onChange={(e) => handleCiudadChange(e.target.selectedIndex - 1)}
          disabled={!formData.estado}
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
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
          <p className="text-xs text-burnt-orange mt-1 font-semibold">
            Costo de grúa: ${formData.grua.toFixed(2)}
          </p>
        )}
        {formData.gruaCotizar && (
          <p className="text-xs text-burnt-orange mt-1 font-semibold italic">
            ⚠️ Contactar para precio especial
          </p>
        )}
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <Package size={16} className="text-burnt-orange" />
          Tipo de Vehículo:
        </label>
        <select
          value={formData.tipoVehiculo || ''}
          onChange={(e) => handleTipoVehiculoChange(e.target.value)}
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
        >
          <option value="">Selecciona el tamaño del vehículo</option>
          {tiposVehiculo.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo} - {getMedidasVehiculo(tipo)}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2 text-sm text-gray-600 flex items-center gap-2">
          <Ship size={16} className="text-burnt-orange" />
          Ruta de Flete Marítimo:
        </label>
        <select
          value={formData.rutaFlete || ''}
          onChange={(e) => handleRutaFleteChange(e.target.value)}
          disabled={!formData.tipoVehiculo}
          className="w-full p-3.5 border border-gray-300 rounded-md text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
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
          <p className="text-xs text-burnt-orange mt-1 font-semibold">
            Costo de flete marítimo: ${formData.ship.toFixed(2)}
          </p>
        )}
        {medidas && (
          <p className="text-xs text-gray-500 mt-1 italic">
            📏 {medidas}
          </p>
        )}
      </div>
    </div>
  );
}
