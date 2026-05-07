import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Key, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { setAdminRole, refreshUserToken } from '../utils/adminHelper';

export default function SetupAdminPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [secretKey, setSecretKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSetupAdmin = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      setError('Debes iniciar sesión primero');
      return;
    }

    if (!secretKey.trim()) {
      setError('Ingresa la clave secreta');
      return;
    }

    try {
      setLoading(true);

      // Llamar a Cloud Function con secret key
      await setAdminRole(currentUser.uid, secretKey);

      // Refrescar token para obtener nuevos claims
      await refreshUserToken(currentUser);

      alert('¡Rol de admin asignado correctamente! Redirigiendo al panel de administración...');
      
      // Esperar un momento para que se actualicen los claims
      setTimeout(() => {
        window.location.href = '/admin'; // Force reload para actualizar claims
      }, 1000);
    } catch (error) {
      console.error('Error:', error);
      
      if (error.code === 'functions/permission-denied') {
        setError('Clave secreta incorrecta');
      } else if (error.code === 'functions/unauthenticated') {
        setError('Debes iniciar sesión primero');
      } else {
        setError('Error al asignar rol de admin. Verifica que las Cloud Functions estén desplegadas.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="bg-smoke-white min-h-screen py-8 px-4 md:px-6 pb-24 md:pb-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center">
            <AlertCircle className="mx-auto mb-4 text-yellow-500" size={48} />
            <h2 className="text-2xl font-black text-carbon mb-4">
              Sesión Requerida
            </h2>
            <p className="text-gray-600 font-semibold mb-6">
              Debes iniciar sesión antes de configurar el rol de administrador
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30"
            >
              Ir a Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-smoke-white min-h-screen py-8 px-4 md:px-6 pb-24 md:pb-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white border-2 border-gray-200 rounded-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-burnt-orange p-4 rounded-xl shadow-lg shadow-burnt-orange/30 inline-block mb-4">
              <Shield className="text-white" size={48} strokeWidth={2.5} />
            </div>
            <h1 className="text-3xl font-black text-carbon mb-2">
              Configurar Primer Admin
            </h1>
            <p className="text-gray-600 font-semibold">
              Ingresa la clave secreta para obtener acceso de administrador
            </p>
          </div>

          {/* Info del usuario actual */}
          <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 mb-6">
            <p className="text-xs font-bold text-gray-600 uppercase mb-1">
              Usuario Actual
            </p>
            <p className="text-sm font-black text-carbon">
              {currentUser.email}
            </p>
            <p className="text-xs text-gray-600 font-semibold mt-1">
              UID: {currentUser.uid}
            </p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSetupAdmin} className="space-y-6">
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide flex items-center gap-2">
                <Key size={14} className="text-burnt-orange" strokeWidth={2.5} />
                Clave Secreta
              </label>
              <input
                type="password"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                placeholder="Ingresa la clave secreta"
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="text-red-500 flex-shrink-0" size={20} strokeWidth={2.5} />
                  <p className="text-sm font-bold text-red-900">{error}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Configurando...' : 'Configurar Admin'}
            </button>
          </form>

          {/* Información adicional */}
          <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle className="text-blue-500 flex-shrink-0" size={20} strokeWidth={2.5} />
              <div>
                <p className="text-sm font-bold text-blue-900 mb-1">
                  Información Importante
                </p>
                <ul className="text-xs text-blue-700 font-semibold space-y-1">
                  <li>• Esta página solo se usa una vez para el primer admin</li>
                  <li>• La clave secreta está en el código de Cloud Functions</li>
                  <li>• Después puedes asignar más admins desde el panel</li>
                  <li>• Requiere que las Cloud Functions estén desplegadas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
