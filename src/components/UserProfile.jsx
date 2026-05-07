import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Lock, Save, AlertCircle, CheckCircle } from 'lucide-react';

const UserProfile = () => {
  const { currentUser, userProfile, updateUserProfile, changeEmail, changePassword } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states
  const [profileData, setProfileData] = useState({
    displayName: currentUser?.displayName || ''
  });

  const [emailData, setEmailData] = useState({
    newEmail: currentUser?.email || '',
    currentPassword: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await updateUserProfile({
        displayName: profileData.displayName
      });
      setSuccess('Perfil actualizado exitosamente');
    } catch (err) {
      console.error(err);
      setError('Error al actualizar perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleChangeEmail = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (emailData.newEmail === currentUser?.email) {
        setError('El nuevo email es igual al actual');
        setLoading(false);
        return;
      }

      await changeEmail(emailData.newEmail, emailData.currentPassword);
      setSuccess('Email actualizado exitosamente');
      setEmailData({ ...emailData, currentPassword: '' });
    } catch (err) {
      console.error(err);
      
      switch (err.code) {
        case 'auth/wrong-password':
          setError('Contraseña incorrecta');
          break;
        case 'auth/email-already-in-use':
          setError('Este email ya está en uso');
          break;
        case 'auth/invalid-email':
          setError('Email inválido');
          break;
        case 'auth/requires-recent-login':
          setError('Por seguridad, cierra sesión y vuelve a iniciar sesión');
          break;
        default:
          setError('Error al cambiar email');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        setError('Las contraseñas no coinciden');
        setLoading(false);
        return;
      }

      if (passwordData.newPassword.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres');
        setLoading(false);
        return;
      }

      await changePassword(passwordData.currentPassword, passwordData.newPassword);
      setSuccess('Contraseña actualizada exitosamente');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err) {
      console.error(err);
      
      switch (err.code) {
        case 'auth/wrong-password':
          setError('Contraseña actual incorrecta');
          break;
        case 'auth/weak-password':
          setError('La contraseña es muy débil');
          break;
        case 'auth/requires-recent-login':
          setError('Por seguridad, cierra sesión y vuelve a iniciar sesión');
          break;
        default:
          setError('Error al cambiar contraseña');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200">
      <h2 className="text-2xl font-black text-carbon mb-6">Mi Perfil</h2>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b-2 border-gray-200">
        <button
          onClick={() => {
            setActiveTab('profile');
            setError('');
            setSuccess('');
          }}
          className={`px-4 py-2 font-bold transition-colors ${
            activeTab === 'profile'
              ? 'text-burnt-orange border-b-2 border-burnt-orange'
              : 'text-gray-600 hover:text-carbon'
          }`}
        >
          Perfil
        </button>
        <button
          onClick={() => {
            setActiveTab('email');
            setError('');
            setSuccess('');
          }}
          className={`px-4 py-2 font-bold transition-colors ${
            activeTab === 'email'
              ? 'text-burnt-orange border-b-2 border-burnt-orange'
              : 'text-gray-600 hover:text-carbon'
          }`}
        >
          Email
        </button>
        <button
          onClick={() => {
            setActiveTab('password');
            setError('');
            setSuccess('');
          }}
          className={`px-4 py-2 font-bold transition-colors ${
            activeTab === 'password'
              ? 'text-burnt-orange border-b-2 border-burnt-orange'
              : 'text-gray-600 hover:text-carbon'
          }`}
        >
          Contraseña
        </button>
      </div>

      {/* Messages */}
      {success && (
        <div className="mb-4 p-3 bg-green-50 border-2 border-green-200 rounded-lg flex items-center gap-2 text-green-700 text-sm font-semibold">
          <CheckCircle size={18} strokeWidth={2.5} />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-50 border-2 border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm font-semibold">
          <AlertCircle size={18} strokeWidth={2.5} />
          <span>{error}</span>
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Nombre Completo
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="text"
                value={profileData.displayName}
                onChange={(e) => setProfileData({ ...profileData, displayName: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon font-semibold focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all"
                placeholder="Tu nombre"
              />
            </div>
          </div>

          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Email Actual
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="email"
                value={currentUser?.email || ''}
                disabled
                className="w-full pl-11 pr-4 py-3 bg-gray-100 border-2 border-gray-200 rounded-lg text-gray-500 cursor-not-allowed font-semibold"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1 font-semibold">
              Para cambiar tu email, ve a la pestaña "Email"
            </p>
          </div>

          {userProfile?.createdAt && (
            <div>
              <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
                Miembro desde
              </label>
              <p className="text-carbon font-bold">
                {new Date(userProfile.createdAt).toLocaleDateString('es-GT', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-burnt-orange/30"
          >
            <Save size={18} strokeWidth={2.5} />
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      )}

      {/* Email Tab */}
      {activeTab === 'email' && (
        <form onSubmit={handleChangeEmail} className="space-y-4">
          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Nuevo Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="email"
                required
                value={emailData.newEmail}
                onChange={(e) => setEmailData({ ...emailData, newEmail: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon font-semibold focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all"
                placeholder="nuevo@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Contraseña Actual
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="password"
                required
                value={emailData.currentPassword}
                onChange={(e) => setEmailData({ ...emailData, currentPassword: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon font-semibold focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1 font-semibold">
              Por seguridad, necesitamos verificar tu contraseña
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-burnt-orange/30"
          >
            <Save size={18} strokeWidth={2.5} />
            {loading ? 'Actualizando...' : 'Cambiar Email'}
          </button>
        </form>
      )}

      {/* Password Tab */}
      {activeTab === 'password' && (
        <form onSubmit={handleChangePassword} className="space-y-4">
          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Contraseña Actual
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="password"
                required
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon font-semibold focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Nueva Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="password"
                required
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon font-semibold focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1 font-semibold">
              Mínimo 6 caracteres
            </p>
          </div>

          <div>
            <label className="block text-carbon text-sm font-bold mb-2 uppercase tracking-wide">
              Confirmar Nueva Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={2.5} />
              <input
                type="password"
                required
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-carbon font-semibold focus:border-burnt-orange focus:ring-2 focus:ring-burnt-orange/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-burnt-orange/30"
          >
            <Save size={18} strokeWidth={2.5} />
            {loading ? 'Actualizando...' : 'Cambiar Contraseña'}
          </button>
        </form>
      )}
    </div>
  );
};

export default UserProfile;
