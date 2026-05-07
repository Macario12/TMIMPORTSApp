import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';

export default function AddVehicleModal({ onClose }) {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    vin: '',
    lotNumber: '',
    brand: '',
    model: '',
    year: '',
    clientName: '',
    clientPhone: '',
    imageUrl: '',
    currentStatus: 'auctioned',
    // Costos por etapa
    costs: {
      auction: 0,        // Precio de subasta
      pickup: 0,         // Costo de grúa
      portUSA: 0,        // Costos en puerto USA
      transit: 0,        // Costo de flete marítimo
      customs: 0,        // Costos de aduana
      other: 0           // Otros gastos
    }
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCostChange = (costField, value) => {
    setFormData(prev => ({
      ...prev,
      costs: {
        ...prev.costs,
        [costField]: parseFloat(value) || 0
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones
    if (!formData.vin.trim() || !formData.clientName.trim()) {
      alert('VIN y Nombre del Cliente son obligatorios');
      return;
    }

    setSaving(true);

    try {
      // Preparar datos para Supabase (snake_case)
      const vehicleData = {
        vin: formData.vin,
        lot_number: formData.lotNumber,
        brand: formData.brand,
        model: formData.model,
        year: formData.year ? parseInt(formData.year) : null,
        client_name: formData.clientName,
        client_phone: formData.clientPhone,
        image_url: formData.imageUrl,
        current_status: formData.currentStatus,
        costs: formData.costs,
        created_by: currentUser?.id === 'admin-dev-user' ? null : currentUser?.id
      };

      // Guardar en Supabase
      const { data, error } = await supabase
        .from('vehicles')
        .insert([vehicleData])
        .select();

      if (error) throw error;

      console.log('Vehículo guardado en Supabase:', data);

      // Disparar evento para actualizar la lista
      window.dispatchEvent(new Event('vehiclesUpdated'));

      // Cerrar modal
      onClose();
    } catch (error) {
      console.error('Error agregando vehículo:', error);
      alert('Error al agregar el vehículo: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl animate-scaleIn max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-gray-200 flex-shrink-0">
          <h2 className="text-2xl font-black text-carbon">
            Agregar Nuevo Vehículo
          </h2>
          <button
            onClick={onClose}
            type="button"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-600" strokeWidth={2.5} />
          </button>
        </div>

        {/* Form - Scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-4">
          {/* Grid 2 columnas */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* VIN */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                VIN <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.vin}
                onChange={(e) => handleChange('vin', e.target.value)}
                placeholder="1HGBH41JXMN109186"
                required
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>

            {/* Lote */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Número de Lote
              </label>
              <input
                type="text"
                value={formData.lotNumber}
                onChange={(e) => handleChange('lotNumber', e.target.value)}
                placeholder="12345678"
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>
          </div>

          {/* Grid 3 columnas */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Marca */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Marca
              </label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => handleChange('brand', e.target.value)}
                placeholder="Toyota"
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>

            {/* Modelo */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Modelo
              </label>
              <input
                type="text"
                value={formData.model}
                onChange={(e) => handleChange('model', e.target.value)}
                placeholder="Corolla"
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>

            {/* Año */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Año
              </label>
              <input
                type="number"
                value={formData.year}
                onChange={(e) => handleChange('year', e.target.value)}
                placeholder="2020"
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>
          </div>

          {/* Grid 2 columnas */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Cliente */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Nombre del Cliente <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => handleChange('clientName', e.target.value)}
                placeholder="Juan Pérez"
                required
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>

            {/* Teléfono */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Teléfono/WhatsApp
              </label>
              <input
                type="text"
                value={formData.clientPhone}
                onChange={(e) => handleChange('clientPhone', e.target.value)}
                placeholder="+502 1234-5678"
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>
          </div>

          {/* URL Imagen */}
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
              URL de Imagen (Opcional)
            </label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => handleChange('imageUrl', e.target.value)}
              placeholder="https://..."
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
          </div>

          {/* Sección de Costos */}
          <div className="border-t-2 border-gray-200 pt-4 mt-4">
            <h3 className="text-lg font-black text-carbon mb-4">
              Costos por Etapa (USD)
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              {/* Precio de Subasta */}
              <div>
                <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                  💰 Precio de Subasta
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costs.auction}
                  onChange={(e) => handleCostChange('auction', e.target.value)}
                  placeholder="5000.00"
                  className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                />
              </div>

              {/* Costo de Grúa */}
              <div>
                <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                  🚛 Costo de Grúa
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costs.pickup}
                  onChange={(e) => handleCostChange('pickup', e.target.value)}
                  placeholder="350.00"
                  className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                />
              </div>

              {/* Costos Puerto USA */}
              <div>
                <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                  🏭 Costos Puerto USA
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costs.portUSA}
                  onChange={(e) => handleCostChange('portUSA', e.target.value)}
                  placeholder="200.00"
                  className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                />
              </div>

              {/* Flete Marítimo */}
              <div>
                <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                  🚢 Flete Marítimo
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costs.transit}
                  onChange={(e) => handleCostChange('transit', e.target.value)}
                  placeholder="1200.00"
                  className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                />
              </div>

              {/* Costos de Aduana */}
              <div>
                <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                  📋 Costos de Aduana
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costs.customs}
                  onChange={(e) => handleCostChange('customs', e.target.value)}
                  placeholder="800.00"
                  className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                />
              </div>

              {/* Otros Gastos */}
              <div>
                <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                  📦 Otros Gastos
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costs.other}
                  onChange={(e) => handleCostChange('other', e.target.value)}
                  placeholder="150.00"
                  className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                />
              </div>
            </div>

            {/* Total */}
            <div className="mt-4 p-4 bg-burnt-orange/10 border-2 border-burnt-orange rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-600 uppercase">
                  Total Estimado:
                </span>
                <span className="text-2xl font-black text-burnt-orange">
                  ${(
                    formData.costs.auction +
                    formData.costs.pickup +
                    formData.costs.portUSA +
                    formData.costs.transit +
                    formData.costs.customs +
                    formData.costs.other
                  ).toFixed(2)} USD
                </span>
              </div>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-200 text-carbon rounded-lg font-bold hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={20} strokeWidth={2.5} />
              {saving ? 'Agregando...' : 'Agregar Vehículo'}
            </button>
          </div>
          </div>
        </form>
      </div>
    </div>
  );
}
