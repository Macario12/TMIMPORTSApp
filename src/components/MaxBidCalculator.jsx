import { useState, useMemo } from 'react';
import { Target, TrendingDown, DollarSign, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { calcCopartFees } from '../data/copartFees';

/**
 * Dado un bid, calcula el costo total en GTQ usando los mismos parámetros que App.jsx
 */
function calcTotalFromBid(bid, params) {
  const { grua, ship, blCost, storageCost, tasa, repairCost, titleType, secure, bidType } = params;

  const fees = calcCopartFees(bid, titleType, secure, bidType);
  const base = bid + fees.buyerFee + fees.gateFee + fees.titlePickupFee +
               fees.environmentalFee + fees.virtualBidFee;
  const iva = base * 0.12;
  const iprima = base * 0.20;
  const totalUSD = base + iva + iprima + grua + ship + blCost + storageCost + repairCost;
  const gastosFijosGTQ = 850 + 800 + 120 + (40 * tasa);
  return (totalUSD * tasa) + gastosFijosGTQ;
}

/**
 * Búsqueda binaria para encontrar el bid máximo dado un presupuesto en GTQ
 */
function findMaxBid(budgetGTQ, params) {
  if (budgetGTQ <= 0) return 0;
  let lo = 0;
  let hi = budgetGTQ / params.tasa; // cota superior generosa
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const cost = calcTotalFromBid(mid, params);
    if (cost < budgetGTQ) lo = mid;
    else hi = mid;
  }
  return Math.floor(lo); // redondear hacia abajo para no pasarse
}

export default function MaxBidCalculator({ formData }) {
  const [salePrice, setSalePrice] = useState('');
  const [margin, setMargin] = useState('');
  const [showInfo, setShowInfo] = useState(false);

  const tasa = parseFloat(formData.tasaCambio) || 7.85;
  const grua = parseFloat(formData.grua) || 0;
  const ship = parseFloat(formData.ship) || 0;
  const blCost = parseFloat(formData.blCost) || 20;
  const storageCost = parseFloat(formData.storageCost) || 50;
  const repairCost = parseFloat(formData.repairCost) || 0;
  const titleType = formData.copartTitleType || 'clean';
  const secure = formData.copartPaymentSecure !== false;
  const bidType = formData.copartBidType || 'prebid';

  const params = { grua, ship, blCost, storageCost, tasa, repairCost, titleType, secure, bidType };

  const result = useMemo(() => {
    const sale = parseFloat(salePrice) || 0;
    const marginPct = parseFloat(margin) || 0;
    if (sale <= 0) return null;

    const marginGTQ = sale * (marginPct / 100);
    const budgetGTQ = sale - marginGTQ;
    const maxBid = findMaxBid(budgetGTQ, params);
    const actualCost = calcTotalFromBid(maxBid, params);
    const actualProfit = sale - actualCost;
    const actualProfitPct = sale > 0 ? (actualProfit / sale) * 100 : 0;

    // Desglose con el bid máximo
    const fees = calcCopartFees(maxBid, titleType, secure, bidType);
    const base = maxBid + fees.buyerFee + fees.gateFee + fees.titlePickupFee +
                 fees.environmentalFee + fees.virtualBidFee;
    const iva = base * 0.12;
    const iprima = base * 0.20;

    return {
      maxBid,
      budgetGTQ,
      marginGTQ,
      actualCost,
      actualProfit,
      actualProfitPct,
      fees,
      iva,
      iprima,
      base,
    };
  }, [salePrice, margin, grua, ship, blCost, storageCost, tasa, repairCost, titleType, secure, bidType]);

  const isValid = result && result.maxBid > 0;

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 hover:border-burnt-orange transition-all duration-300 hover:shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-burnt-orange/10 p-2.5 rounded-lg border border-burnt-orange/20">
            <Target className="text-burnt-orange" size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="text-lg font-black text-carbon">Calculadora de Bid Máximo</h3>
            <p className="text-xs text-gray-600 font-bold">¿Cuánto puedo ofertar para ganar?</p>
          </div>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="¿Cómo funciona?"
        >
          <Info size={18} className="text-gray-400" strokeWidth={2.5} />
        </button>
      </div>

      {/* Info expandible */}
      {showInfo && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800 font-semibold leading-relaxed">
          Ingresa el precio al que quieres vender el vehículo en Guatemala y tu margen de ganancia deseado.
          El sistema calcula el bid máximo que puedes hacer en Copart para no pasarte de tu presupuesto,
          tomando en cuenta todos los fees de Copart, grúa, flete, BL, bodega, IVA e IPRIMA.
          Usa los mismos parámetros configurados en la calculadora principal.
        </div>
      )}

      {/* Inputs */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
            Precio de Venta (GTQ)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-black text-burnt-orange">Q</span>
            <input
              type="number"
              value={salePrice}
              onChange={e => setSalePrice(e.target.value)}
              placeholder="85,000"
              className="w-full pl-8 pr-3 py-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
          </div>
          <p className="text-xs text-gray-400 mt-1 font-semibold">Precio al que venderás en GT</p>
        </div>

        <div>
          <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
            Margen de Ganancia (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={margin}
              onChange={e => setMargin(e.target.value)}
              placeholder="15"
              min="0"
              max="99"
              className="w-full pl-3 pr-8 py-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-black text-burnt-orange">%</span>
          </div>
          <p className="text-xs text-gray-400 mt-1 font-semibold">Ganancia deseada sobre venta</p>
        </div>
      </div>

      {/* Resultado */}
      {!isValid && (
        <div className="text-center py-8 text-gray-400">
          <Target size={40} className="mx-auto mb-2 opacity-30" strokeWidth={1.5} />
          <p className="text-sm font-bold">Ingresa el precio de venta para calcular</p>
        </div>
      )}

      {isValid && (
        <div className="space-y-4">
          {/* BID MÁXIMO — resultado principal */}
          <div className="bg-gradient-to-br from-carbon to-gray-800 rounded-xl p-5 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }} />
            <div className="relative">
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Bid Máximo en Copart</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-gray-400 text-xl font-black">$</span>
                <span className="text-5xl font-black text-white">
                  {result.maxBid.toLocaleString('en-US')}
                </span>
                <span className="text-gray-400 text-sm font-bold self-end mb-1">USD</span>
              </div>
              <p className="text-gray-400 text-xs font-semibold mt-2">
                No ofertes más de este valor para mantener tu margen
              </p>
            </div>
          </div>

          {/* Resumen financiero */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 text-center">
              <p className="text-xs font-bold text-green-700 uppercase mb-1">Ganancia</p>
              <p className="text-base font-black text-green-700">
                Q {result.actualProfit.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-green-600 font-bold">{result.actualProfitPct.toFixed(1)}%</p>
            </div>
            <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-3 text-center">
              <p className="text-xs font-bold text-orange-700 uppercase mb-1">Costo Total</p>
              <p className="text-base font-black text-orange-700">
                Q {result.actualCost.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-orange-600 font-bold">GTQ</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3 text-center">
              <p className="text-xs font-bold text-blue-700 uppercase mb-1">Presupuesto</p>
              <p className="text-base font-black text-blue-700">
                Q {result.budgetGTQ.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-blue-600 font-bold">máx. costo</p>
            </div>
          </div>

          {/* Desglose con ese bid */}
          <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
            <p className="text-xs font-black text-gray-500 uppercase tracking-wide mb-3">
              Desglose con bid de ${result.maxBid.toLocaleString('en-US')}
            </p>
            <div className="space-y-2">
              {[
                ['Fees Copart', result.fees.total],
                ['Grúa Terrestre', grua],
                ['Flete Marítimo', ship],
                ['BL + Bodega', blCost + storageCost],
                ['IVA 12%', result.iva],
                ['IPRIMA 20%', result.iprima],
                repairCost > 0 ? ['Reparaciones', repairCost] : null,
                ['Gastos Fijos GT', (850 + 800 + 120) / tasa + 40],
              ].filter(Boolean).map(([label, val]) => (
                <div key={label} className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 font-semibold">{label}</span>
                  <span className="font-black text-carbon">
                    ${typeof val === 'number' ? val.toFixed(2) : '0.00'}
                  </span>
                </div>
              ))}
              <div className="border-t-2 border-gray-300 pt-2 flex justify-between items-center">
                <span className="text-xs font-black text-gray-500 uppercase">Total USD</span>
                <span className="font-black text-burnt-orange">
                  ${((result.actualCost - 1600) / tasa).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Advertencia si margen es 0 */}
          {parseFloat(margin) === 0 && (
            <div className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <span className="text-yellow-600 text-sm">⚠️</span>
              <p className="text-xs text-yellow-800 font-semibold">
                Con 0% de margen, el bid máximo cubre exactamente los costos sin ganancia.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
