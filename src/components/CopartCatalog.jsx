import { useState, useEffect } from 'react';
import { Search, Filter, Star, Car } from 'lucide-react';
import { searchCopartVehicles, getMockVehicles } from '../services/copartService';
import VehicleCard from './VehicleCard';
import VehicleDetailModal from './VehicleDetailModal';

const CopartCatalog = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filtros de búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [vin, setVin] = useState('');
  const [showRecommendedOnly, setShowRecommendedOnly] = useState(false);

  // Cargar vehículos de ejemplo al inicio
  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    const mockData = getMockVehicles();
    setVehicles(mockData.data);
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const hasApiKey = import.meta.env.VITE_APIFY_API_TOKEN;
      
      if (!hasApiKey) {
        const mockData = getMockVehicles();
        setVehicles(mockData.data);
      } else {
        const result = await searchCopartVehicles({
          searchTerm,
          lotNumber,
          vin,
          maxResults: 50
        });
        
        if (result.success) {
          setVehicles(result.data);
        } else {
          console.error('Error en búsqueda:', result.error);
          loadMockData();
        }
      }
    } catch (error) {
      console.error('Error buscando vehículos:', error);
      loadMockData();
    } finally {
      setLoading(false);
    }
  };

  const filteredVehicles = showRecommendedOnly
    ? vehicles.filter(v => v.titleType?.toLowerCase().includes('clean'))
    : vehicles;

  return (
    <div className="min-h-screen bg-smoke-white">
      {/* Header */}
      <div className="bg-white border-b-2 border-burnt-orange/20 shadow-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Título */}
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-burnt-orange/10 p-2.5 rounded-lg border border-burnt-orange/20">
              <Car className="text-burnt-orange" size={28} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-carbon">
                Catálogo <span className="text-burnt-orange">Copart</span>
              </h1>
              <p className="text-sm text-gray-600 font-bold">
                Encuentra tu próximo vehículo
              </p>
            </div>
          </div>
          
          {/* Barra de búsqueda */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="text"
                placeholder="Buscar por marca, modelo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon placeholder-gray-400 focus:outline-none focus:border-burnt-orange transition-colors font-semibold"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon hover:border-burnt-orange transition-colors flex items-center gap-2 font-bold"
            >
              <Filter size={20} strokeWidth={2.5} />
              Filtros
            </button>
            
            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-8 py-3 bg-burnt-orange text-white rounded-lg font-black hover:bg-burnt-orange/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-burnt-orange/30"
            >
              {loading ? 'Buscando...' : 'Buscar'}
            </button>
          </div>

          {/* Filtros expandibles */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border-2 border-gray-200 space-y-3 animate-slideDown">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Número de Lote"
                  value={lotNumber}
                  onChange={(e) => setLotNumber(e.target.value)}
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg text-carbon placeholder-gray-400 focus:outline-none focus:border-burnt-orange font-semibold"
                />
                <input
                  type="text"
                  placeholder="VIN"
                  value={vin}
                  onChange={(e) => setVin(e.target.value)}
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg text-carbon placeholder-gray-400 focus:outline-none focus:border-burnt-orange font-semibold"
                />
              </div>
              
              <label className="flex items-center gap-2 text-carbon cursor-pointer font-bold">
                <input
                  type="checkbox"
                  checked={showRecommendedOnly}
                  onChange={(e) => setShowRecommendedOnly(e.target.checked)}
                  className="w-4 h-4 accent-burnt-orange"
                />
                <Star size={16} className="text-traffic-yellow" fill="currentColor" strokeWidth={2.5} />
                Solo vehículos recomendados (Clean Title)
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Grid de resultados */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-burnt-orange"></div>
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-lg">
            <Car className="mx-auto mb-4 text-gray-300" size={64} strokeWidth={1.5} />
            <p className="text-carbon text-lg font-bold">No se encontraron vehículos</p>
            <p className="text-gray-500 mt-2 font-semibold">Intenta con otros términos de búsqueda</p>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6 font-bold">
              {filteredVehicles.length} vehículo{filteredVehicles.length !== 1 ? 's' : ''} encontrado{filteredVehicles.length !== 1 ? 's' : ''}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.lotNumber}
                  vehicle={vehicle}
                  onClick={() => setSelectedVehicle(vehicle)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Modal de detalle */}
      {selectedVehicle && (
        <VehicleDetailModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      )}
    </div>
  );
};

export default CopartCatalog;
