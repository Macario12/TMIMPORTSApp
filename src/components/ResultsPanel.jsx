import { useEffect, useState } from 'react';
import { DollarSign, TrendingUp, Package, FileText, AlertCircle, Wrench, X, ChevronRight } from 'lucide-react';

const GASTOS_FIJOS_GTQ = [
  { label: 'Honorarios Agente Aduanero', value: 850, currency: 'GTQ' },
  { label: 'Almacenadora COALSA',         value: 800, currency: 'GTQ' },
  { label: 'Primeras Placas',             value: 120, currency: 'GTQ' },
];
const COMISION_TRANSFERENCIA_USD = 40; // se convierte con la tasa actual

function calcGastosFijos(tasa) {
  const comisionGTQ = COMISION_TRANSFERENCIA_USD * tasa;
  const items = [
    ...GASTOS_FIJOS_GTQ,
    { label: `Comisión Transferencia Intl. ($${COMISION_TRANSFERENCIA_USD} USD)`, value: comisionGTQ, currency: 'GTQ' },
  ];
  const total = items.reduce((s, g) => s + g.value, 0);
  return { items, total };
}

// Modal gastos fijos
function GastosFijosModal({ tasa, onClose }) {
  const { items, total } = calcGastosFijos(tasa);
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-scaleIn">
        <div className="flex items-center justify-between p-5 border-b-2 border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <FileText className="text-green-600" size={20} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-black text-carbon text-base">Gastos Fijos Guatemala</h3>
              <p className="text-xs text-gray-500 font-semibold">Desglose detallado</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} className="text-gray-500" strokeWidth={2.5} />
          </button>
        </div>
        <div className="p-5 space-y-3">
          {items.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-sm font-bold text-gray-600">{label}</span>
              <span className="text-sm font-black text-carbon">Q {value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          ))}
        </div>
        <div className="mx-5 mb-5 bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-between">
          <span className="font-black text-carbon text-sm uppercase">Total Gastos Fijos</span>
          <span className="font-black text-green-700 text-xl">Q {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>
    </div>
  );
}

// Modal fees Copart
function CopartFeesModal({ results, onClose }) {
  const fees = [
    { label: 'Virtual Bid Fee', value: results.copartVirtualBidFee },
    { label: 'Buyer Fee', value: results.copartBuyerFee },
    { label: 'Gate Fee', value: results.copartGateFee },
    { label: 'Title Pickup Fee', value: results.copartTitlePickupFee },
    { label: 'Environmental Fee', value: results.copartEnvFee },
  ];
  const total = fees.reduce((s, f) => s + (f.value || 0), 0);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-scaleIn">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b-2 border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <DollarSign className="text-yellow-600" size={20} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-black text-carbon text-base">Fees de Copart</h3>
              <p className="text-xs text-gray-500 font-semibold">Desglose detallado</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" strokeWidth={2.5} />
          </button>
        </div>

        {/* Detalle */}
        <div className="p-5 space-y-3">
          {fees.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-sm font-bold text-gray-600">{label}</span>
              <span className={`text-sm font-black ${value === 0 ? 'text-gray-400' : 'text-carbon'}`}>
                {value === 0 ? 'FREE' : `$${value.toFixed(2)}`}
              </span>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="mx-5 mb-5 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 flex items-center justify-between">
          <span className="font-black text-carbon text-sm uppercase">Total Copart</span>
          <span className="font-black text-yellow-700 text-xl">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPanel({ results, repairCost = 0 }) {
  const [displayTotal, setDisplayTotal] = useState(0);
  const [showCopartModal, setShowCopartModal] = useState(false);
  const [showGastosModal, setShowGastosModal] = useState(false);

  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const increment = results.total / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayTotal(results.total);
        clearInterval(timer);
      } else {
        setDisplayTotal(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [results.total]);

  const totalCopart = (results.copartBuyerFee || 0) + (results.copartGateFee || 0) +
    (results.copartTitlePickupFee || 0) + (results.copartEnvFee || 0) + (results.copartVirtualBidFee || 0);

  const costItems = [
    { icon: Package, label: 'Grúa Terrestre',      value: results.grua,       color: 'text-blue-500',   bgColor: 'bg-blue-50',   borderColor: 'border-blue-200' },
    { icon: Package, label: 'Flete Marítimo',       value: results.ship,       color: 'text-cyan-500',   bgColor: 'bg-cyan-50',   borderColor: 'border-cyan-200' },
    { icon: FileText, label: 'IVA 12% (s/ base)',   value: results.iva,        color: 'text-purple-500', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' },
    { icon: FileText, label: 'IPRIMA 20% (s/ base)',value: results.iprima,     color: 'text-pink-500',   bgColor: 'bg-pink-50',   borderColor: 'border-pink-200' },
  ];

  if (repairCost > 0) costItems.push({
    icon: Wrench, label: 'Reparaciones', value: repairCost,
    color: 'text-orange-500', bgColor: 'bg-orange-50', borderColor: 'border-orange-200'
  });

  if (results.blCost > 0) costItems.push({
    icon: FileText, label: 'BL (Bill of Lading)', value: results.blCost,
    color: 'text-indigo-500', bgColor: 'bg-indigo-50', borderColor: 'border-indigo-200'
  });

  if (results.storageCost > 0) costItems.push({
    icon: Package, label: 'Almacenamiento Bodega', value: results.storageCost,
    color: 'text-teal-500', bgColor: 'bg-teal-50', borderColor: 'border-teal-200'
  });

  return (
    <>
      {showCopartModal && (
        <CopartFeesModal results={results} onClose={() => setShowCopartModal(false)} />
      )}
      {showGastosModal && (
        <GastosFijosModal tasa={results.tasa || 7.85} onClose={() => setShowGastosModal(false)} />
      )}

      <div className="space-y-6 animate-fadeIn">
        <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-burnt-orange/10 p-2.5 rounded-lg border border-burnt-orange/20">
              <TrendingUp className="text-burnt-orange" size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-carbon">Desglose de Costos</h2>
              <p className="text-sm text-gray-600 font-bold">Cálculo detallado en tiempo real</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Items normales */}
            {costItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`group bg-gray-50 border-2 ${item.borderColor} rounded-lg p-4 hover:border-burnt-orange hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`${item.bgColor} p-2 rounded-lg border ${item.borderColor}`}>
                      <Icon className={item.color} size={16} strokeWidth={2.5} />
                    </div>
                    <span className="text-xs font-black text-gray-500 bg-white px-2 py-0.5 rounded-full">USD</span>
                  </div>
                  <p className="text-xs font-bold text-gray-600">{item.label}</p>
                  <p className="text-lg font-black text-carbon">
                    ${item.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              );
            })}

            {/* Tarjeta Copart consolidada — clickeable */}
            <button
              onClick={() => setShowCopartModal(true)}
              className="group bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 hover:border-yellow-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-left col-span-1"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="bg-yellow-100 p-2 rounded-lg border border-yellow-200">
                  <DollarSign className="text-yellow-600" size={16} strokeWidth={2.5} />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black text-gray-500 bg-white px-2 py-0.5 rounded-full">USD</span>
                  <ChevronRight size={14} className="text-yellow-500 group-hover:translate-x-0.5 transition-transform" strokeWidth={2.5} />
                </div>
              </div>
              <p className="text-xs font-bold text-yellow-700">Fees Copart</p>
              <p className="text-lg font-black text-carbon">
                ${totalCopart.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-yellow-600 font-bold mt-1">Ver detalle →</p>
            </button>

            {/* Gastos Fijos GTQ — clickeable */}
            <button
              onClick={() => setShowGastosModal(true)}
              className="group bg-green-50 border-2 border-green-200 rounded-lg p-4 hover:border-green-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-left"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="bg-green-100 p-2 rounded-lg border border-green-200">
                  <FileText className="text-green-600" size={16} strokeWidth={2.5} />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black text-gray-500 bg-white px-2 py-0.5 rounded-full">GTQ</span>
                  <ChevronRight size={14} className="text-green-500 group-hover:translate-x-0.5 transition-transform" strokeWidth={2.5} />
                </div>
              </div>
              <p className="text-xs font-bold text-green-700">Gastos Fijos GT</p>
              <p className="text-lg font-black text-carbon">
                Q {calcGastosFijos(results.tasa || 7.85).total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-green-600 font-bold mt-1">Ver detalle →</p>
            </button>
          </div>
        </div>

        {/* Total Card */}
        <div className="relative bg-gradient-to-br from-burnt-orange via-burnt-orange to-orange-600 rounded-2xl p-5 sm:p-8 shadow-2xl shadow-burnt-orange/40 overflow-hidden border-4 border-burnt-orange animate-scaleIn" style={{ animationDelay: '0.3s' }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-4">
              <DollarSign className="text-white" size={18} strokeWidth={3} />
              <span className="text-white text-xs font-black tracking-wider uppercase">Inversión Total</span>
            </div>

            <div className="mb-6">
              <p className="text-white/80 text-sm font-bold mb-2">Total en Guatemala</p>
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white drop-shadow-2xl leading-none">
                Q {displayTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <p className="text-white/70 text-xs font-bold mt-3">✓ Incluye todos los costos de importación</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t-2 border-white/20">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <p className="text-white/70 text-xs font-bold mb-1">Tasa de Cambio</p>
                <p className="text-white text-xl font-black">Q {(results.tasa || 7.85).toFixed(2)}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <p className="text-white/70 text-xs font-bold mb-1">Base Imponible</p>
                <p className="text-white text-xl font-black">${(results.baseImponible || 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-traffic-yellow to-transparent" />
        </div>

        {/* Nota */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
          <div className="flex gap-3">
            <AlertCircle className="text-blue-500 flex-shrink-0" size={20} strokeWidth={2.5} />
            <div>
              <p className="text-sm font-bold text-blue-900 mb-1">Estimación Profesional</p>
              <p className="text-xs text-blue-700 font-semibold">
                Los costos pueden variar según condiciones específicas del vehículo y trámites aduanales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
