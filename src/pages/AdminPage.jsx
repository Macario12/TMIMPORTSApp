import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Search, Plus, RefreshCw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, isSupabaseConfigured } from '../config/supabase';
import Navbar from '../components/Navbar';
import VehicleTable from '../components/admin/VehicleTable';
import VehicleDetailModal from '../components/admin/VehicleDetailModal';
import AddVehicleModal from '../components/admin/AddVehicleModal';

export default function AdminPage() {
  const { currentUser, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Verificar si el usuario es admin
  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    // Verificar custom claim de admin
    if (!isAdmin) {
      alert('Acceso denegado. Solo administradores pueden acceder a esta página.');
      navigate('/');
    }
  }, [currentUser, isAdmin, navigate]);

  // Cargar vehículos en tiempo real desde Supabase
  useEffect(() => {
    if (!currentUser || !isAdmin) return;

    const loadVehicles = async () => {
      // Si Supabase no está configurado, mostrar mensaje
      if (!isSupabaseConfigured()) {
        console.info('ℹ️ Supabase no configurado. Configura .env para usar la base de datos.');
        setVehicles([]);
        setFilteredVehicles([]);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('vehicles')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Convertir snake_case a camelCase para compatibilidad
        const vehiclesData = data.map(v => ({
          id: v.id,
          vin: v.vin,
          lotNumber: v.lot_number,
          brand: v.brand,
          model: v.model,
          year: v.year,
          clientName: v.client_name,
          clientPhone: v.client_phone,
          imageUrl: v.image_url,
          currentStatus: v.current_status,
          costs: v.costs,
          createdAt: v.created_at,
          lastUpdate: v.last_update,
          createdBy: v.created_by
        }));

        setVehicles(vehiclesData);
        setFilteredVehicles(vehiclesData);
        setLoading(false);
      } catch (error) {
        console.error('Error cargando vehículos:', error);
        setVehicles([]);
        setFilteredVehicles([]);
        setLoading(false);
      }
    };

    loadVehicles();

    // Solo suscribirse a realtime si Supabase está configurado
    if (!isSupabaseConfigured()) {
      return;
    }

    // Suscribirse a cambios en tiempo real
    const channel = supabase
      .channel('vehicles-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'vehicles'
        },
        () => {
          loadVehicles();
        }
      )
      .subscribe();

    // Escuchar evento personalizado de actualización
    const handleVehiclesUpdate = () => {
      loadVehicles();
    };

    window.addEventListener('vehiclesUpdated', handleVehiclesUpdate);

    return () => {
      channel.unsubscribe();
      window.removeEventListener('vehiclesUpdated', handleVehiclesUpdate);
    };
  }, [currentUser, isAdmin]);

  // Filtrar vehículos por búsqueda
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredVehicles(vehicles);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = vehicles.filter(vehicle =>
      vehicle.vin?.toLowerCase().includes(term) ||
      vehicle.lotNumber?.toLowerCase().includes(term) ||
      vehicle.clientName?.toLowerCase().includes(term) ||
      vehicle.brand?.toLowerCase().includes(term) ||
      vehicle.model?.toLowerCase().includes(term)
    );
    setFilteredVehicles(filtered);
  }, [searchTerm, vehicles]);

  if (!currentUser || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-smoke-white">
      {/* Navbar integrado */}
      <Navbar activeTab="admin" setActiveTab={() => {}} />

      {/* Contenido del Admin */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="bg-burnt-orange p-3 rounded-xl shadow-lg shadow-burnt-orange/30">
                <Shield className="text-white" size={32} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black text-carbon leading-none">
                  Panel de Administración
                </h1>
                <p className="text-gray-600 font-bold mt-2">
                  Gestión de seguimiento de vehículos
                </p>
              </div>
            </div>

            {/* Botón Agregar Vehículo */}
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30"
            >
              <Plus size={20} strokeWidth={2.5} />
              <span className="hidden md:inline">Agregar Vehículo</span>
            </button>
          </div>
        </div>

        {/* Buscador Global */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-6 mb-8 animate-slideIn">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por VIN, Lote, Cliente, Marca o Modelo..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              />
            </div>
            <button
              onClick={() => setSearchTerm('')}
              className="px-4 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <RefreshCw size={18} strokeWidth={2.5} />
              <span className="hidden md:inline">Limpiar</span>
            </button>
          </div>

          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
              <p className="text-xs font-bold text-gray-600 uppercase mb-1">Total Vehículos</p>
              <p className="text-2xl font-black text-carbon">{vehicles.length}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
              <p className="text-xs font-bold text-blue-600 uppercase mb-1">En Tránsito</p>
              <p className="text-2xl font-black text-blue-600">
                {vehicles.filter(v => ['pickup', 'port_usa', 'transit'].includes(v.currentStatus)).length}
              </p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4 border-2 border-yellow-200">
              <p className="text-xs font-bold text-yellow-600 uppercase mb-1">En Aduana</p>
              <p className="text-2xl font-black text-yellow-600">
                {vehicles.filter(v => v.currentStatus === 'customs').length}
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
              <p className="text-xs font-bold text-green-600 uppercase mb-1">Listos</p>
              <p className="text-2xl font-black text-green-600">
                {vehicles.filter(v => v.currentStatus === 'ready').length}
              </p>
            </div>
          </div>
        </div>

        {/* Tabla de Vehículos */}
        {loading ? (
          <div className="bg-white border-2 border-gray-200 rounded-xl p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-burnt-orange mx-auto mb-4"></div>
            <p className="text-gray-600 font-bold">Cargando vehículos...</p>
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="bg-white border-2 border-gray-200 rounded-xl p-12 text-center">
            <Shield className="mx-auto mb-4 text-gray-400" size={48} />
            <h3 className="text-xl font-black text-carbon mb-2">
              {searchTerm ? 'No se encontraron vehículos' : 'No hay vehículos registrados'}
            </h3>
            <p className="text-gray-600 font-semibold mb-6">
              {searchTerm 
                ? 'Intenta con otro término de búsqueda'
                : 'Comienza agregando tu primer vehículo al sistema'
              }
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30"
              >
                <Plus size={20} strokeWidth={2.5} />
                Agregar Primer Vehículo
              </button>
            )}
          </div>
        ) : (
          <VehicleTable
            vehicles={filteredVehicles}
            onSelectVehicle={setSelectedVehicle}
          />
        )}
      </div>

      {/* Modal de Detalle del Vehículo */}
      {selectedVehicle && (
        <VehicleDetailModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
          onUpdate={(updatedVehicle) => {
            // Actualizar el vehículo en la lista local
            setVehicles(prev => 
              prev.map(v => v.id === updatedVehicle.id ? updatedVehicle : v)
            );
            setSelectedVehicle(null);
          }}
        />
      )}

      {/* Modal Agregar Vehículo */}
      {showAddModal && (
        <AddVehicleModal
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
