import { DollarSign, FileText, Wrench, ExternalLink, TrendingUp } from 'lucide-react';

export default function AuctionValuesCard({ formData, handleChange }) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 hover:border-burnt-orange transition-all duration-300 hover:shadow-xl animate-slideIn" style={{ animationDelay: '0.1s' }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-burnt-orange/10 p-2.5 rounded-lg border border-burnt-orange/20">
          <DollarSign className="text-burnt-orange" size={20} strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="text-lg font-black text-carbon">
            Valores de Subasta
          </h3>
          <p className="text-xs text-gray-600 font-bold">
            Precios y costos del vehículo
          </p>
        </div>
      </div>

      {/* Campos */}
      <div className="space-y-4">
        {/* Precio Subasta */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <DollarSign size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Precio Final de Subasta (USD)
          </label>
          <input
            type="number"
            value={formData.subastaPrice}
            onChange={(e) => handleChange('subastaPrice', e.target.value)}
            placeholder="0.00"
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          />
        </div>

        {/* Link Subasta */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <ExternalLink size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Link de Subasta (Opcional)
          </label>
          <input
            type="url"
            value={formData.auctionLink}
            onChange={(e) => handleChange('auctionLink', e.target.value)}
            placeholder="https://www.copart.com/lot/..."
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          />
          <p className="text-xs text-gray-500 mt-1.5 font-semibold italic">
            Este link aparecerá en el PDF para referencia
          </p>
        </div>

        {/* Costo Reparación */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <Wrench size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Costo de Reparación (USD)
          </label>
          <input
            type="number"
            value={formData.repairCost || 0}
            onChange={(e) => handleChange('repairCost', e.target.value)}
            placeholder="0.00"
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
          />
          <p className="text-xs text-gray-500 mt-1.5 font-semibold italic">
            Se sumará al total final en Quetzales
          </p>
        </div>

        {/* Tipo de Título */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <FileText size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Tipo de Título
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleChange('copartTitleType', 'clean')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border-2 transition-all ${
                (formData.copartTitleType || 'clean') === 'clean'
                  ? 'bg-burnt-orange text-white border-burnt-orange'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-burnt-orange'
              }`}
            >
              ✅ Título Limpio
              <span className="block text-[10px] font-semibold opacity-80">Gate Fee $79</span>
            </button>
            <button
              type="button"
              onClick={() => handleChange('copartTitleType', 'salvage')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border-2 transition-all ${
                formData.copartTitleType === 'salvage'
                  ? 'bg-burnt-orange text-white border-burnt-orange'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-burnt-orange'
              }`}
            >
              ⚠️ Salvamento
              <span className="block text-[10px] font-semibold opacity-80">Gate Fee $95</span>
            </button>
          </div>
        </div>

        {/* Tipo de Pago Copart */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <DollarSign size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Tipo de Pago en Copart
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleChange('copartPaymentSecure', true)}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border-2 transition-all ${
                formData.copartPaymentSecure !== false
                  ? 'bg-burnt-orange text-white border-burnt-orange'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-burnt-orange'
              }`}
            >
              🔒 Seguro
              <span className="block text-[10px] font-semibold opacity-80">Wire / Intl. Transfer</span>
            </button>
            <button
              type="button"
              onClick={() => handleChange('copartPaymentSecure', false)}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border-2 transition-all ${
                formData.copartPaymentSecure === false
                  ? 'bg-burnt-orange text-white border-burnt-orange'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-burnt-orange'
              }`}
            >
              📱 No Seguro
              <span className="block text-[10px] font-semibold opacity-80">Apple / Google Pay</span>
            </button>
          </div>
        </div>

        {/* Tipo de Oferta Virtual */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <TrendingUp size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Tipo de Oferta Virtual
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleChange('copartBidType', 'prebid')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border-2 transition-all ${
                (formData.copartBidType || 'prebid') === 'prebid'
                  ? 'bg-burnt-orange text-white border-burnt-orange'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-burnt-orange'
              }`}
            >
              🕐 Pre-Oferta
              <span className="block text-[10px] font-semibold opacity-80">Antes de la subasta</span>
            </button>
            <button
              type="button"
              onClick={() => handleChange('copartBidType', 'live')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border-2 transition-all ${
                formData.copartBidType === 'live'
                  ? 'bg-burnt-orange text-white border-burnt-orange'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-burnt-orange'
              }`}
            >
              🔴 En Vivo
              <span className="block text-[10px] font-semibold opacity-80">Durante la subasta</span>
            </button>
          </div>
        </div>

        {/* Gastos Adicionales: BL y Almacenamiento */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-1">
              <FileText size={12} className="text-burnt-orange" strokeWidth={2.5} />
              BL (USD)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.blCost}
              onChange={(e) => handleChange('blCost', e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
            <p className="text-xs text-gray-400 mt-1 font-semibold italic">Bill of Lading</p>
          </div>
          <div>
            <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-1">
              <Wrench size={12} className="text-burnt-orange" strokeWidth={2.5} />
              Bodega (USD)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.storageCost}
              onChange={(e) => handleChange('storageCost', e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
            <p className="text-xs text-gray-400 mt-1 font-semibold italic">Almacenamiento</p>
          </div>
        </div>

        {/* Tasa de Cambio */}
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
            <TrendingUp size={14} className="text-burnt-orange" strokeWidth={2.5} />
            Tasa de Cambio (Q por USD)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-black text-burnt-orange">Q</span>
            <input
              type="number"
              step="0.01"
              min="1"
              value={formData.tasaCambio}
              onChange={(e) => handleChange('tasaCambio', e.target.value)}
              placeholder="7.85"
              className="w-full pl-8 pr-3 py-3 border-2 border-burnt-orange/40 rounded-lg text-sm bg-orange-50 transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-bold"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1.5 font-semibold italic">
            Por defecto Q 7.85 — ajusta según el tipo de cambio actual
          </p>
        </div>
      </div>
    </div>
  );
}
