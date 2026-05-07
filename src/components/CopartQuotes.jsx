import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { FileText, Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { formatUSD, formatQuetzales } from '../utils/copartCalculations';

const CopartQuotes = () => {
  const { currentUser } = useAuth();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuotes();
  }, [currentUser]);

  const loadQuotes = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);
      const q = query(
        collection(db, 'quotes'),
        where('userId', '==', currentUser.uid)
      );
      
      const querySnapshot = await getDocs(q);
      const quotesList = [];
      querySnapshot.forEach((doc) => {
        quotesList.push({ id: doc.id, ...doc.data() });
      });
      
      // Ordenar por fecha más reciente
      quotesList.sort((a, b) => {
        const dateA = new Date(a.calculation?.createdAt || 0);
        const dateB = new Date(b.calculation?.createdAt || 0);
        return dateB - dateA;
      });
      
      setQuotes(quotesList);
    } catch (error) {
      console.error('Error cargando cotizaciones:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (quoteId) => {
    if (!confirm('¿Eliminar esta cotización?')) return;

    try {
      await deleteDoc(doc(db, 'quotes', quoteId));
      setQuotes(prev => prev.filter(q => q.id !== quoteId));
    } catch (error) {
      console.error('Error eliminando cotización:', error);
      alert('Error al eliminar cotización');
    }
  };

  const handleUpdateStatus = async (quoteId, newStatus) => {
    try {
      await updateDoc(doc(db, 'quotes', quoteId), {
        status: newStatus,
        updatedAt: new Date().toISOString()
      });
      
      setQuotes(prev => prev.map(q => 
        q.id === quoteId ? { ...q, status: newStatus } : q
      ));
    } catch (error) {
      console.error('Error actualizando estado:', error);
      alert('Error al actualizar estado');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { icon: Clock, label: 'Pendiente', color: 'bg-yellow-600' },
      approved: { icon: CheckCircle, label: 'Aprobada', color: 'bg-green-600' },
      rejected: { icon: XCircle, label: 'Rechazada', color: 'bg-red-600' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span className={`${config.color} text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
        <Icon size={12} />
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="text-burnt-orange" size={20} strokeWidth={2.5} />
          <h2 className="text-xl font-black text-carbon">Cotizaciones Guardadas</h2>
        </div>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-burnt-orange"></div>
        </div>
      </div>
    );
  }

  if (quotes.length === 0) {
    return (
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="text-burnt-orange" size={20} strokeWidth={2.5} />
          <h2 className="text-xl font-black text-carbon">Cotizaciones Guardadas</h2>
        </div>
        <p className="text-gray-600 text-center py-8 font-bold">
          No tienes cotizaciones guardadas
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="text-burnt-orange" size={20} strokeWidth={2.5} />
        <h2 className="text-xl font-black text-carbon">Cotizaciones Guardadas</h2>
        <span className="ml-auto bg-burnt-orange text-white px-3 py-1 rounded-full text-sm font-black">
          {quotes.length}
        </span>
      </div>

      <div className="space-y-4">
        {quotes.map((quote) => {
          const vehicle = quote.vehicle;
          const calc = quote.calculation;
          
          return (
            <div
              key={quote.id}
              className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 hover:border-burnt-orange transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-carbon font-black mb-1">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </h3>
                  <p className="text-gray-600 text-sm font-bold">
                    Lote: {vehicle.lotNumber} • {vehicle.location}
                  </p>
                </div>
                {getStatusBadge(quote.status)}
              </div>

              {/* Resumen de costos */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 text-sm">
                <div>
                  <p className="text-gray-600 font-bold">Bid</p>
                  <p className="text-carbon font-black">{formatUSD(calc.bid)}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-bold">Logística</p>
                  <p className="text-carbon font-black">{formatUSD(calc.totalLogistica)}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-bold">Impuestos</p>
                  <p className="text-carbon font-black">{formatUSD(calc.impuestos)}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-bold">Total GTQ</p>
                  <p className="text-traffic-yellow font-black">{formatQuetzales(calc.totalQuetzales)}</p>
                </div>
              </div>

              {/* Acciones */}
              <div className="flex items-center gap-2 pt-3 border-t-2 border-gray-200">
                <button
                  onClick={() => handleUpdateStatus(quote.id, 'approved')}
                  className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors font-bold"
                  disabled={quote.status === 'approved'}
                >
                  Aprobar
                </button>
                <button
                  onClick={() => handleUpdateStatus(quote.id, 'rejected')}
                  className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors font-bold"
                  disabled={quote.status === 'rejected'}
                >
                  Rechazar
                </button>
                <button
                  onClick={() => handleDelete(quote.id)}
                  className="ml-auto p-2 text-gray-600 hover:text-red-600 transition-colors"
                  title="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-2 font-bold">
                Creada: {new Date(calc.createdAt).toLocaleDateString('es-GT', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CopartQuotes;
