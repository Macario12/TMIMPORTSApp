import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Heart, ExternalLink, Trash2, Calculator } from 'lucide-react';
import { formatUSD } from '../utils/copartCalculations';

const CopartFavorites = () => {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, [currentUser]);

  const loadFavorites = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);
      const q = query(
        collection(db, 'favorites'),
        where('userId', '==', currentUser.uid)
      );
      
      const querySnapshot = await getDocs(q);
      const favs = [];
      querySnapshot.forEach((doc) => {
        favs.push({ id: doc.id, ...doc.data() });
      });
      
      setFavorites(favs);
    } catch (error) {
      console.error('Error cargando favoritos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (favoriteId) => {
    if (!confirm('¿Eliminar este vehículo de favoritos?')) return;

    try {
      await deleteDoc(doc(db, 'favorites', favoriteId));
      setFavorites(prev => prev.filter(f => f.id !== favoriteId));
    } catch (error) {
      console.error('Error eliminando favorito:', error);
      alert('Error al eliminar favorito');
    }
  };

  if (loading) {
    return (
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="text-burnt-orange" size={20} strokeWidth={2.5} />
          <h2 className="text-xl font-black text-carbon">Vehículos Favoritos</h2>
        </div>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-burnt-orange"></div>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="text-burnt-orange" size={20} strokeWidth={2.5} />
          <h2 className="text-xl font-black text-carbon">Vehículos Favoritos</h2>
        </div>
        <p className="text-gray-600 text-center py-8 font-bold">
          No tienes vehículos guardados en favoritos
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Heart className="text-burnt-orange" size={20} strokeWidth={2.5} />
        <h2 className="text-xl font-black text-carbon">Vehículos Favoritos</h2>
        <span className="ml-auto bg-burnt-orange text-white px-3 py-1 rounded-full text-sm font-black">
          {favorites.length}
        </span>
      </div>

      <div className="space-y-4">
        {favorites.map((fav) => {
          const vehicle = fav.vehicle;
          return (
            <div
              key={fav.id}
              className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 hover:border-burnt-orange transition-colors"
            >
              <div className="flex gap-4">
                {/* Imagen */}
                <img
                  src={vehicle.images?.[0] || 'https://via.placeholder.com/150x100/F5F5F5/FF6B00?text=No+Image'}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  className="w-32 h-24 object-cover rounded border-2 border-gray-200"
                />

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-carbon font-black mb-1">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </h3>
                  <p className="text-gray-600 text-sm font-bold mb-2">{vehicle.location}</p>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 font-bold">Current Bid: </span>
                      <span className="text-traffic-yellow font-black">
                        {formatUSD(vehicle.currentBid)}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600 font-bold">Lote: </span>
                      <span className="text-carbon font-mono font-black">{vehicle.lotNumber}</span>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex flex-col gap-2">
                  <a
                    href={vehicle.auctionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-burnt-orange hover:bg-burnt-orange/90 text-white rounded transition-colors"
                    title="Ver en Copart"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <button
                    onClick={() => handleDelete(fav.id)}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CopartFavorites;
