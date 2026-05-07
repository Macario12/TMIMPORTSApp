import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../config/supabase';
import { FileText, Search, Package, LogOut, User, Calendar, DollarSign, Car, Heart, Settings } from 'lucide-react';
import VehicleTimeline from '../components/VehicleTimeline';
import CopartFavorites from '../components/CopartFavorites';
import CopartQuotes from '../components/CopartQuotes';
import UserProfile from '../components/UserProfile';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('tracking');
  const [quotes, setQuotes] = useState([]);
  const [searchVIN, setSearchVIN] = useState('');
  const [vehicleTracking, setVehicleTracking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState('');

  // Cargar cotizaciones del usuario desde Supabase
  useEffect(() => {
    loadQuotes();
  }, [currentUser]);

  const loadQuotes = async () => {
    if (!currentUser) return;

    try {
      const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Convertir snake_case a camelCase
      const quotesData = data.map(quote => ({
        id: quote.id,
        userId: quote.user_id,
        clientName: quote.client_name,
        clientPhone: quote.client_phone,
        vehicleBrand: quote.vehicle_brand,
        vehicleModel: quote.vehicle_model,
        vehicleYear: quote.vehicle_year,
        vehicleVin: quote.vehicle_vin,
        costs: quote.costs,
        total: quote.total,
        createdAt: quote.created_at
      }));

      setQuotes(quotesData);
    } catch (error) {
      console.error('Error loading quotes:', error);
      setQuotes([]);
    }
  };

  const handleSearchVehicle = async () => {
    if (!searchVIN.trim()) {
      setSearchError('Por favor ingresa un VIN o número de lote');
      return;
    }

    setLoading(true);
    setSearchError('');
    setVehicleTracking(null);

    try {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .or(`vin.ilike.%${searchVIN}%,lot_number.ilike.%${searchVIN}%`)
        .limit(1)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          setSearchError('Vehículo no encontrado. Verifica el VIN o número de lote.');
        } else {
          throw error;
        }
        return;
      }

      if (data) {
        // Convertir snake_case a camelCase
        setVehicleTracking({
          id: data.id,
          vin: data.vin,
          lotNumber: data.lot_number,
          brand: data.brand,
          model: data.model,
          year: data.year,
          clientName: data.client_name,
          clientPhone: data.client_phone,
          imageUrl: data.image_url,
          currentStatus: data.current_status,
          costs: data.costs,
          createdAt: data.created_at,
          lastUpdate: data.last_update
        });
      } else {
        setSearchError('Vehículo en proceso de registro. Intenta nuevamente más tarde.');
      }
    } catch (error) {
      console.error('Error searching vehicle:', error);
      setSearchError('Error al buscar el vehículo. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    console.log('Logout clicked'); // Debug
    try {
      console.log('Calling logout...'); // Debug
      await logout();
      console.log('Logout successful, navigating...'); // Debug
      
      // Usar window.location en lugar de navigate para forzar recarga
      window.location.href = '/login';
    } catch (error) {
      console.error('Error logging out:', error);
      alert('Error al cerrar sesión: ' + error.message);
      // Forzar logout incluso si hay error
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen bg-smoke-white">
      {/* Navbar integrado */}
      <Navbar activeTab="dashboard" setActiveTab={() => {}} />

      {/* Contenido del Dashboard */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-carbon mb-2">
            Mi Dashboard
          </h1>
          <p className="text-gray-600 font-semibold">
            Bienvenido, {currentUser?.email}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveSection('tracking')}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap border-2
              ${activeSection === 'tracking'
                ? 'bg-burnt-orange text-white border-burnt-orange shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-burnt-orange'
              }
            `}
          >
            <Package size={20} strokeWidth={2.5} />
            Rastreo de Vehículo
          </button>

          <button
            onClick={() => setActiveSection('quotes')}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap border-2
              ${activeSection === 'quotes'
                ? 'bg-burnt-orange text-white border-burnt-orange shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-burnt-orange'
              }
            `}
          >
            <FileText size={20} strokeWidth={2.5} />
            Mis Cotizaciones
          </button>

          <button
            onClick={() => setActiveSection('copart-favorites')}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap border-2
              ${activeSection === 'copart-favorites'
                ? 'bg-burnt-orange text-white border-burnt-orange shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-burnt-orange'
              }
            `}
          >
            <Heart size={20} strokeWidth={2.5} />
            Favoritos Copart
          </button>

          <button
            onClick={() => setActiveSection('copart-quotes')}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap border-2
              ${activeSection === 'copart-quotes'
                ? 'bg-burnt-orange text-white border-burnt-orange shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-burnt-orange'
              }
            `}
          >
            <Car size={20} strokeWidth={2.5} />
            Cotizaciones Copart
          </button>

          <button
            onClick={() => setActiveSection('profile')}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap border-2
              ${activeSection === 'profile'
                ? 'bg-burnt-orange text-white border-burnt-orange shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:border-burnt-orange'
              }
            `}
          >
            <Settings size={20} strokeWidth={2.5} />
            Mi Perfil
          </button>
        </div>

        {/* Sección de Rastreo */}
        {activeSection === 'tracking' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-black text-carbon mb-2">
                Rastreo de Vehículo
              </h2>
              <p className="text-gray-600 font-semibold">
                Consulta el estado de tu vehículo en tiempo real
              </p>
            </div>

            {/* Buscador */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border-2 border-gray-200">
              <label className="block font-bold text-carbon mb-3 text-sm uppercase tracking-wide">
                Buscar por VIN o Número de Lote
              </label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
                  <input
                    type="text"
                    value={searchVIN}
                    onChange={(e) => {
                      setSearchVIN(e.target.value.toUpperCase());
                      setSearchError('');
                    }}
                    placeholder="Ej: JHMGEB8H58C024714"
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all font-mono font-bold"
                  />
                </div>
                <button
                  onClick={handleSearchVehicle}
                  disabled={loading}
                  className="px-8 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-burnt-orange/30"
                >
                  {loading ? 'Buscando...' : 'Buscar'}
                </button>
              </div>

              {searchError && (
                <div className="mt-4 p-3 bg-yellow-50 border-2 border-yellow-200 rounded-lg text-yellow-800 text-sm font-semibold">
                  {searchError}
                </div>
              )}
            </div>

            {/* Timeline */}
            {vehicleTracking && (
              <div>
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border-2 border-gray-200">
                  <h3 className="text-xl font-black text-carbon mb-4">
                    Información del Vehículo
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs font-bold text-gray-600 mb-1 uppercase">VIN</p>
                      <p className="font-mono font-black text-carbon">{vehicleTracking.vin}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-600 mb-1 uppercase">Vehículo</p>
                      <p className="font-black text-carbon">
                        {vehicleTracking.brand} {vehicleTracking.model} {vehicleTracking.year}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-600 mb-1 uppercase">Cliente</p>
                      <p className="font-black text-carbon">{vehicleTracking.clientName}</p>
                    </div>
                  </div>
                </div>

                <VehicleTimeline
                  currentStatus={vehicleTracking.currentStatus}
                  estimatedDate={vehicleTracking.estimatedDelivery}
                  lastUpdate={vehicleTracking.lastUpdate}
                />
              </div>
            )}

            {/* Estado inicial */}
            {!vehicleTracking && !searchError && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center border-2 border-gray-200">
                <Package className="mx-auto mb-4 text-gray-400" size={64} strokeWidth={2} />
                <h3 className="text-xl font-black text-carbon mb-2">
                  Busca tu vehículo
                </h3>
                <p className="text-gray-600 font-semibold">
                  Ingresa el VIN o número de lote para ver el estado de tu importación
                </p>
              </div>
            )}
          </div>
        )}

        {/* Sección de Cotizaciones */}
        {activeSection === 'quotes' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-black text-carbon mb-2">
                Historial de Cotizaciones
              </h2>
              <p className="text-gray-600 font-semibold">
                Todas tus cotizaciones guardadas en un solo lugar
              </p>
            </div>

            {quotes.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center border-2 border-gray-200">
                <FileText className="mx-auto mb-4 text-gray-400" size={64} strokeWidth={2} />
                <h3 className="text-xl font-black text-carbon mb-2">
                  No tienes cotizaciones guardadas
                </h3>
                <p className="text-gray-600 font-semibold mb-6">
                  Crea tu primera cotización desde la calculadora
                </p>
                <button
                  onClick={() => navigate('/')}
                  className="px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-burnt-orange/30"
                >
                  Ir a Calculadora
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-burnt-orange"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Car className="text-burnt-orange" size={24} strokeWidth={2.5} />
                        <div>
                          <h3 className="font-black text-carbon text-lg">
                            {quote.vehicleBrand} {quote.vehicleModel}
                          </h3>
                          <p className="text-sm text-gray-500 font-semibold">
                            {quote.vehicleYear}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 font-semibold">
                        <User size={16} strokeWidth={2.5} />
                        <span>{quote.clientName}</span>
                      </div>

                      {quote.vehicleVIN && (
                        <div className="flex items-center gap-2 text-sm text-gray-600 font-semibold">
                          <Package size={16} strokeWidth={2.5} />
                          <span className="font-mono">{quote.vehicleVIN}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-sm text-gray-600 font-semibold">
                        <Calendar size={16} strokeWidth={2.5} />
                        <span>
                          {new Date(quote.createdAt).toLocaleDateString('es-GT')}
                        </span>
                      </div>
                    </div>

                    <div className="border-t-2 border-gray-200 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 font-bold">Total:</span>
                        <div className="flex items-center gap-1">
                          <DollarSign className="text-burnt-orange" size={20} strokeWidth={2.5} />
                          <span className="text-2xl font-black text-burnt-orange">
                            Q {quote.total?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Sección de Favoritos Copart */}
        {activeSection === 'copart-favorites' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-black text-carbon mb-2">
                Vehículos Favoritos de Copart
              </h2>
              <p className="text-gray-600 font-semibold">
                Tus vehículos guardados del catálogo Copart
              </p>
            </div>
            <CopartFavorites />
          </div>
        )}

        {/* Sección de Cotizaciones Copart */}
        {activeSection === 'copart-quotes' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-black text-carbon mb-2">
                Cotizaciones de Copart
              </h2>
              <p className="text-gray-600 font-semibold">
                Todas tus cotizaciones del catálogo Copart
              </p>
            </div>
            <CopartQuotes />
          </div>
        )}

        {/* Sección de Perfil */}
        {activeSection === 'profile' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-black text-carbon mb-2">
                Configuración de Perfil
              </h2>
              <p className="text-gray-600 font-semibold">
                Administra tu información personal y seguridad
              </p>
            </div>
            <UserProfile />
          </div>
        )}
      </div>
    </div>
  );
}
