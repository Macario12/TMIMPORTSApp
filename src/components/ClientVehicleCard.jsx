import { User, Car, Calendar, Hash } from 'lucide-react';

export default function ClientVehicleCard({ formData, handleChange }) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 hover:border-burnt-orange transition-all duration-300 hover:shadow-xl animate-slideIn">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-burnt-orange/10 p-2.5 rounded-lg border border-burnt-orange/20">
          <User className="text-burnt-orange" size={20} strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="text-lg font-black text-carbon">
            Cliente y Vehículo
          </h3>
          <p className="text-xs text-gray-600 font-bold">
            Información básica del cliente
          </p>
        </div>
      </div>

      {/* Campos */}
      <div className="space-y-4">
        {/* Nombre */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <User size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Nombre Completo
          </label>
          <input
            type="text"
            value={formData.clientName}
            onChange={(e) => handleChange('clientName', e.target.value)}
            placeholder="Ej: Juan Pérez García"
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          />
        </div>

        {/* WhatsApp */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <User size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Teléfono/WhatsApp
          </label>
          <input
            type="text"
            value={formData.clientPhone}
            onChange={(e) => handleChange('clientPhone', e.target.value)}
            placeholder="Ej: +502 1234-5678"
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          />
        </div>

        {/* Grid 2 columnas */}
        <div className="grid grid-cols-2 gap-3">
          {/* Marca */}
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-1">
              <Car size={12} className="text-burnt-orange" strokeWidth={2.5} />
              Marca
            </label>
            <input
              type="text"
              value={formData.vehicleBrand}
              onChange={(e) => handleChange('vehicleBrand', e.target.value)}
              placeholder="Toyota"
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
          </div>

          {/* Modelo */}
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-1">
              <Car size={12} className="text-burnt-orange" strokeWidth={2.5} />
              Modelo
            </label>
            <input
              type="text"
              value={formData.vehicleModel}
              onChange={(e) => handleChange('vehicleModel', e.target.value)}
              placeholder="Corolla"
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
          </div>
        </div>

        {/* Grid 2 columnas */}
        <div className="grid grid-cols-2 gap-3">
          {/* Año */}
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-1">
              <Calendar size={12} className="text-burnt-orange" strokeWidth={2.5} />
              Año
            </label>
            <input
              type="number"
              value={formData.vehicleYear}
              onChange={(e) => handleChange('vehicleYear', e.target.value)}
              placeholder="2020"
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
          </div>

          {/* VIN */}
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-1">
              <Hash size={12} className="text-burnt-orange" strokeWidth={2.5} />
              VIN
            </label>
            <input
              type="text"
              value={formData.vehicleVIN}
              onChange={(e) => handleChange('vehicleVIN', e.target.value)}
              placeholder="1HGBH41JXMN..."
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
