import { useState, useEffect } from 'react';
import { X, ExternalLink, Star, Heart, Calculator, TrendingUp } from 'lucide-react';
import { isRecommendedVehicle, calcularInversionTotal, formatUSD, formatQuetzales } from '../utils/copartCalculations';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../config/firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';

const VehicleDetailModal = ({ vehicle, onClose }) => {
  const { currentUser } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bidMaximo, setBidMaximo] = useState(vehicle.currentBid || 0);
  const [calculation, setCalculation] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [saving, setSaving] = useState(false);

  const isRecommended = isRecommendedVehicle(vehicle);
  const images = vehicle.images || [];

  // Calcular inversión cuando cambia el bid
  useEffect(() => {
    if (bidMaximo > 0) {
      const calc = calcularInversionTotal(vehicle, bidMaximo);
      setCalculation(calc);
    }
  }, [bidMaximo, vehicle]);

  // Guardar en favoritos
  const handleAddToFavorites = async () => {
    if (!currentUser) {
      alert('Debes iniciar sesión para guardar favoritos');
      return;
    }

    try {
      setSaving(true);
      await setDoc(doc(db, 'favorites', `${currentUser.uid}_${vehicle.lotNumber}`), {
        userId: currentUser.uid,
        vehicle: {
          ...vehicle,
          savedAt: new Date().toISOString()
        }
      });
      setIsFavorite(true);
      alert('Vehículo guardado en favoritos');
    } catch (error) {
      console.error('Error guardando favorito:', error);
      alert('Error al guardar favorito');
    } finally {
      setSaving(false);
    }
  };

  // Guardar cotización
  const handleSaveQuote = async () => {
    if (!currentUser) {
      alert('Debes iniciar sesión para guardar cotizaciones');
      return;
    }

    if (!calculation) {
      alert('Ingresa un bid máximo para calcular');
      return;
    }

    try {
      setSaving(true);
      await addDoc(collection(db, 'quotes'), {
        userId: currentUser.uid,
        vehicle: {
          lotNumber: vehicle.lotNumber,
          vin: vehicle.vin,
          year: vehicle.year,
          make: vehicle.make,
          model: vehicle.model,
          trim: vehicle.trim,
          location: vehicle.location,
          state: vehicle.state,
          titleType: vehicle.titleType,
          odometer: vehicle.odometer,
          primaryDamage: vehicle.primaryDamage,
          images: vehicle.images,
          auctionUrl: vehicle.auctionUrl
        },
        calculation: {
          ...calculation,
          createdAt: new Date().toISOString()
        },
        status: 'pending'
      });
      alert('Cotización guardada exitosamente');
    } catch (error) {
      console.error('Error guardando cotización:', error);
      alert('Error al guardar cotización');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b-2 border-gray-200">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-black text-carbon">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h2>
                {isRecommended && (
                  <span className="bg-traffic-yellow text-carbon px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={12} fill="currentColor" />
                    RECOMENDADO
                  </span>
                )}
              </div>
              <p className="text-gray-600 font-bold">
                {vehicle.trim} • Lote: {vehicle.lotNumber}
              </p>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
            {/* Columna Izquierda: Galería e Info */}
            <div className="space-y-6">
              {/* Galería */}
              <div className="space-y-3">
                <div className="relative h-80 bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200">
                  <img
                    src={images[currentImageIndex] || 'https://via.placeholder.com/800x600/F5F5F5/FF6B00?text=No+Image'}
                    alt={`${vehicle.make} ${vehicle.model}`}
                    className="w-full h-full object-contain"
                  />
                  
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-carbon/80 hover:bg-carbon text-white p-2 rounded-full font-bold"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-carbon/80 hover:bg-carbon text-white p-2 rounded-full font-bold"
                      >
                        →
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-carbon/80 px-3 py-1 rounded-full text-white text-sm font-bold">
                        {currentImageIndex + 1} / {images.length}
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-20 h-20 object-cover rounded cursor-pointer border-2 transition-all ${
                          idx === currentImageIndex
                            ? 'border-burnt-orange'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Especificaciones */}
              <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 space-y-3">
                <h3 className="text-carbon font-black mb-3 flex items-center gap-2">
                  <Calculator size={18} className="text-burnt-orange" strokeWidth={2.5} />
                  Especificaciones
                </h3>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600 font-bold">VIN</p>
                    <p className="text-carbon font-mono font-bold">{vehicle.vin}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-bold">Odómetro</p>
                    <p className="text-carbon font-black">{vehicle.odometer?.toLocaleString()} mi</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-bold">Tipo de Título</p>
                    <p className={`font-black ${
                      vehicle.titleType?.toLowerCase().includes('clean')
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }`}>
                      {vehicle.titleType}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-bold">Ubicación</p>
                    <p className="text-carbon font-black">{vehicle.location}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-bold">Daño Principal</p>
                    <p className="text-red-600 font-bold">{vehicle.primaryDamage || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-bold">Daño Secundario</p>
                    <p className="text-gray-700 font-bold">{vehicle.secondaryDamage || 'N/A'}</p>
                  </div>
                </div>

                <a
                  href={vehicle.auctionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full mt-4 px-4 py-2 bg-burnt-orange hover:bg-burnt-orange/90 text-white rounded-lg transition-colors font-bold"
                >
                  <ExternalLink size={16} />
                  Ver en Copart
                </a>
              </div>
            </div>

            {/* Columna Derecha: Calculadora */}
            <div className="space-y-6">
              {/* Input Bid Máximo */}
              <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
                <h3 className="text-carbon font-black mb-4 flex items-center gap-2">
                  <TrendingUp size={18} className="text-burnt-orange" strokeWidth={2.5} />
                  Simulador de Puja
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-600 text-sm mb-2 block font-bold">
                      Current Bid
                    </label>
                    <p className="text-2xl font-black text-traffic-yellow">
                      {formatUSD(vehicle.currentBid)}
                    </p>
                  </div>

                  <div>
                    <label className="text-gray-600 text-sm mb-2 block font-bold">
                      Tu Bid Máximo (USD)
                    </label>
                    <input
                      type="number"
                      value={bidMaximo}
                      onChange={(e) => setBidMaximo(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-white border-2 border-burnt-orange rounded-lg text-carbon text-xl font-black focus:outline-none focus:border-traffic-yellow transition-colors"
                      placeholder="Ingresa tu bid"
                    />
                  </div>
                </div>
              </div>

              {/* Desglose de Costos */}
              {calculation && (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 space-y-4 animate-fadeIn">
                  <h3 className="text-carbon font-black mb-4">
                    Desglose de Inversión
                  </h3>

                  {/* Subasta */}
                  <div className="space-y-2">
                    <p className="text-burnt-orange font-black text-sm">SUBASTA</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-bold">Bid</span>
                      <span className="text-carbon font-black">{formatUSD(calculation.bid)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-bold">Fees Copart</span>
                      <span className="text-carbon font-black">{formatUSD(calculation.copartFees)}</span>
                    </div>
                    <div className="flex justify-between font-black pt-2 border-t-2 border-gray-200">
                      <span className="text-carbon">Total Subasta</span>
                      <span className="text-carbon">{formatUSD(calculation.totalSubasta)}</span>
                    </div>
                  </div>

                  {/* Logística */}
                  <div className="space-y-2 pt-4 border-t-2 border-gray-200">
                    <p className="text-burnt-orange font-black text-sm">LOGÍSTICA</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-bold">Grúa ({calculation.gruaInfo})</span>
                      <span className="text-carbon font-black">{formatUSD(calculation.grua)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-bold">Flete ({calculation.tamanoVehiculo})</span>
                      <span className="text-carbon font-black">{formatUSD(calculation.flete)}</span>
                    </div>
                    <p className="text-xs text-gray-500 font-bold">{calculation.fleteRuta}</p>
                    <div className="flex justify-between font-black pt-2 border-t-2 border-gray-200">
                      <span className="text-carbon">Total Logística</span>
                      <span className="text-carbon">{formatUSD(calculation.totalLogistica)}</span>
                    </div>
                  </div>

                  {/* Impuestos */}
                  <div className="space-y-2 pt-4 border-t-2 border-gray-200">
                    <p className="text-burnt-orange font-black text-sm">IMPUESTOS</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-bold">Valor SAT</span>
                      <span className="text-carbon font-black">{formatUSD(calculation.valorSAT)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-bold">IVA + IPRIMA (32%)</span>
                      <span className="text-carbon font-black">{formatUSD(calculation.impuestos)}</span>
                    </div>
                  </div>

                  {/* Total Final */}
                  <div className="pt-4 border-t-2 border-traffic-yellow">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-carbon font-black">Total USD</span>
                      <span className="text-xl font-black text-carbon">
                        {formatUSD(calculation.totalUSD)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-traffic-yellow text-carbon p-4 rounded-lg">
                      <span className="font-black">Inversión en Guatemala</span>
                      <span className="text-2xl font-black animate-pulse">
                        {formatQuetzales(calculation.totalQuetzales)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-2 font-bold">
                      Tasa: Q{calculation.tasaCambio}
                    </p>
                  </div>
                </div>
              )}

              {/* Botones de Acción */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToFavorites}
                  disabled={saving || !currentUser}
                  className="flex-1 px-4 py-3 bg-gray-200 hover:bg-gray-300 text-carbon rounded-lg font-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-2 border-gray-300"
                >
                  <Heart size={18} className={isFavorite ? 'fill-red-500 text-red-500' : ''} />
                  {isFavorite ? 'En Favoritos' : 'Guardar'}
                </button>
                
                <button
                  onClick={handleSaveQuote}
                  disabled={saving || !currentUser || !calculation}
                  className="flex-1 px-4 py-3 bg-burnt-orange hover:bg-burnt-orange/90 text-white rounded-lg font-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Guardando...' : 'Cotizar'}
                </button>
              </div>

              {!currentUser && (
                <p className="text-center text-sm text-gray-600 font-bold">
                  Inicia sesión para guardar favoritos y cotizaciones
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailModal;
