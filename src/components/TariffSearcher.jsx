import { useState, useMemo } from 'react';
import { Search, MapPin, DollarSign, Ship, ArrowRight } from 'lucide-react';
import { tarifasGruas } from '../data/tarifasGruas';
import { tarifasFletes } from '../data/tarifasFletes';

// Función para normalizar texto (sin tildes, minúsculas)
const normalizeText = (text) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

export default function TariffSearcher({ onApplyToCalculator }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Obtener todas las ubicaciones únicas con useMemo para optimización
  const allLocations = useMemo(() => {
    const locations = [];
    
    Object.entries(tarifasGruas).forEach(([estado, ciudades]) => {
      ciudades.forEach((item) => {
        locations.push({
          estado,
          ciudad: item.ciudad,
          patio: item.patio,
          precio: item.precio,
          searchKey: normalizeText(`${estado} ${item.ciudad} ${item.patio}`)
        });
      });
    });
    
    return locations;
  }, []);

  // Filtrar resultados basados en la búsqueda
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const normalizedQuery = normalizeText(searchQuery);
    
    return allLocations.filter(location => 
      location.searchKey.includes(normalizedQuery)
    );
  }, [searchQuery, allLocations]);

  // Obtener sugerencias únicas de ciudades y estados
  const suggestions = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    
    const normalizedQuery = normalizeText(searchQuery);
    const uniqueSuggestions = new Set();
    
    allLocations.forEach(location => {
      if (location.searchKey.includes(normalizedQuery)) {
        uniqueSuggestions.add(`${location.ciudad}, ${location.estado}`);
      }
    });
    
    return Array.from(uniqueSuggestions).slice(0, 8);
  }, [searchQuery, allLocations]);

  // Verificar si la ciudad tiene puerto de origen para fletes
  const getShippingInfo = (ciudad) => {
    const ciudadesConPuerto = {
      'Los Angeles': 'California',
      'Long Beach': 'California',
      'Miami North': 'Florida',
      'Miami Central': 'Florida',
      'Miami South': 'Florida'
    };
    
    return ciudadesConPuerto[ciudad] || null;
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setShowSuggestions(true);
    setSelectedLocation(null);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    
    // Filtrar resultados para la ubicación seleccionada
    const [ciudad] = suggestion.split(', ');
    const results = filteredResults.filter(r => r.ciudad === ciudad);
    
    if (results.length > 0) {
      setSelectedLocation({
        ciudad: results[0].ciudad,
        estado: results[0].estado,
        patios: results
      });
    }
  };

  const handleApplyToCalculator = (result) => {
    if (onApplyToCalculator) {
      onApplyToCalculator({
        estado: result.estado,
        ciudad: `${result.ciudad} - ${result.patio}`,
        grua: typeof result.precio === 'number' ? result.precio : 0,
        gruaCotizar: result.precio === 'Cotizar'
      });
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 shadow-lg">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-carbon mb-2 flex items-center gap-2">
          <Search className="text-burnt-orange" size={28} />
          Buscador de Tarifas Global
        </h2>
        <p className="text-sm text-gray-600">
          Busca por ciudad o estado para encontrar tarifas de grúa y flete marítimo
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="relative">
          <Search 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" 
            size={20} 
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Escribe una ciudad o estado (ej: Los Angeles, California, Miami...)"
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.3)] focus:outline-none"
          />
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-64 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-4 py-3 hover:bg-orange-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center gap-2"
              >
                <MapPin size={16} className="text-burnt-orange" />
                <span className="text-sm text-carbon">{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Grid */}
      {selectedLocation && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-lg font-semibold text-carbon">
            <MapPin className="text-burnt-orange" size={20} />
            Resultados para: {selectedLocation.ciudad}, {selectedLocation.estado}
          </div>

          {/* Grúa Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedLocation.patios.map((result, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-xl hover:border-burnt-orange transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-carbon text-base mb-1">
                      {result.ciudad}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin size={12} />
                      {result.estado}
                    </p>
                  </div>
                  <div className="bg-orange-50 px-2 py-1 rounded text-xs font-semibold text-burnt-orange">
                    {result.patio}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="text-burnt-orange" size={20} />
                    <span className="text-2xl font-extrabold text-burnt-orange">
                      {typeof result.precio === 'number' 
                        ? `$${result.precio.toFixed(2)}`
                        : result.precio
                      }
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Costo de Grúa (USD)</p>
                </div>

                <button
                  onClick={() => handleApplyToCalculator(result)}
                  className="w-full bg-burnt-orange text-white py-2.5 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  Aplicar a Calculadora
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Shipping Info Table */}
          {getShippingInfo(selectedLocation.ciudad) && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200 p-6 mt-6">
              <div className="flex items-center gap-2 mb-4">
                <Ship className="text-blue-600" size={24} />
                <h3 className="text-lg font-bold text-carbon">
                  Tarifas de Flete Marítimo desde {getShippingInfo(selectedLocation.ciudad)}
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-blue-300">
                      <th className="text-left py-3 px-4 font-bold text-carbon">Tamaño</th>
                      <th className="text-left py-3 px-4 font-bold text-carbon">Medidas</th>
                      <th className="text-right py-3 px-4 font-bold text-carbon">Precio (USD)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(tarifasFletes).map(([tipo, data]) => {
                      const region = getShippingInfo(selectedLocation.ciudad);
                      const rutaKey = Object.keys(data.rutas).find(r => r.startsWith(region));
                      const precio = rutaKey ? data.rutas[rutaKey] : null;

                      if (!precio) return null;

                      return (
                        <tr key={tipo} className="border-b border-blue-100 hover:bg-blue-50 transition-colors">
                          <td className="py-3 px-4 font-semibold text-carbon">{tipo}</td>
                          <td className="py-3 px-4 text-gray-600 text-xs">{data.medidas}</td>
                          <td className="py-3 px-4 text-right font-bold text-burnt-orange">
                            ${precio.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-gray-600 mt-4 italic">
                💡 Estos precios son para referencia. Selecciona el tamaño de tu vehículo en la calculadora para aplicar el flete correcto.
              </p>
            </div>
          )}
        </div>
      )}

      {/* No Results Message */}
      {searchQuery && filteredResults.length === 0 && !showSuggestions && (
        <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
          <Search className="mx-auto mb-4 text-gray-400" size={48} />
          <h3 className="text-lg font-bold text-carbon mb-2">
            Ubicación no encontrada
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            No encontramos resultados para "{searchQuery}"
          </p>
          <p className="text-sm text-burnt-orange font-semibold">
            📞 Contacta a soporte para una tarifa personalizada
          </p>
        </div>
      )}

      {/* Initial State */}
      {!searchQuery && !selectedLocation && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <Search className="mx-auto mb-4 text-gray-300" size={48} />
          <p className="text-gray-500 text-sm">
            Comienza escribiendo una ciudad o estado para buscar tarifas
          </p>
        </div>
      )}
    </div>
  );
}
