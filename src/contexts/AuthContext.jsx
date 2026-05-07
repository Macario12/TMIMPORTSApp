import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // Cargar perfil de usuario desde Supabase
  const loadUserProfile = async (userId) => {
    // Si es usuario mock, no intentar cargar de Supabase
    if (userId === 'admin-dev-user') {
      console.log('Mock admin user detected, skipping profile load');
      return;
    }

    try {
      console.log('🔍 Loading profile for user:', userId);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('❌ Error loading user profile:', error);
        console.error('Error details:', {
          message: error.message,
          code: error.code,
          details: error.details
        });
        setUserProfile(null);
        setIsAdmin(false);
        return;
      }

      console.log('✅ Profile loaded successfully:', data);
      console.log('👤 User role:', data?.role);
      console.log('🔐 Is admin?', data?.role === 'admin');
      
      setUserProfile(data);
      const adminStatus = data?.role === 'admin';
      setIsAdmin(adminStatus);
      
      console.log('✨ State updated - isAdmin:', adminStatus);
    } catch (error) {
      console.error('❌ Exception loading user profile:', error);
      setUserProfile(null);
      setIsAdmin(false);
    }
  };

  // Registrar usuario
  const signup = async (email, password, displayName) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName
        }
      }
    });

    if (error) throw error;
    return data;
  };

  // Login con email y password
  const login = async (email, password) => {
    // Credenciales de admin hardcodeadas para desarrollo
    if (email === 'admin' && password === 'admin') {
      const mockAdminUser = {
        id: 'admin-dev-user',
        email: 'admin@tmimports.com',
        user_metadata: {
          display_name: 'Admin TM Imports'
        }
      };
      
      setCurrentUser(mockAdminUser);
      setIsAdmin(true);
      setUserProfile({
        id: 'admin-dev-user',
        email: 'admin@tmimports.com',
        display_name: 'Admin TM Imports',
        role: 'admin'
      });
      
      return { user: mockAdminUser };
    }

    // Login normal con Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    
    // Cargar perfil inmediatamente después del login
    if (data.user) {
      console.log('Login successful, loading profile for:', data.user.id);
      await loadUserProfile(data.user.id);
    }
    
    return data;
  };

  // Login con Google
  const loginWithGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`
      }
    });

    if (error) throw error;
    return data;
  };

  // Logout
  const logout = async () => {
    console.log('🚪 Logout iniciado...');
    console.log('Usuario actual:', currentUser?.id);
    
    try {
      // Si es usuario mock, limpiar manualmente
      if (currentUser && currentUser.id === 'admin-dev-user') {
        console.log('👤 Usuario mock detectado, limpiando estado...');
        setCurrentUser(null);
        setIsAdmin(false);
        setUserProfile(null);
        console.log('✅ Estado limpiado (mock)');
        return;
      }

      // Logout normal con Supabase
      console.log('🔐 Cerrando sesión en Supabase...');
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('❌ Error en signOut:', error);
        throw error;
      }
      
      console.log('✅ Sesión cerrada en Supabase');
      
      // Limpiar estado local
      setCurrentUser(null);
      setUserProfile(null);
      setIsAdmin(false);
      
      console.log('✅ Estado local limpiado');
    } catch (error) {
      console.error('❌ Error en logout:', error);
      // Forzar limpieza incluso si hay error
      setCurrentUser(null);
      setUserProfile(null);
      setIsAdmin(false);
      console.log('⚠️ Estado forzado a limpio después de error');
    }
  };

  // Resetear contraseña
  const resetPassword = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });

    if (error) throw error;
  };

  // Actualizar perfil
  const updateUserProfile = async (updates) => {
    if (!currentUser) throw new Error('No user logged in');

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', currentUser.id);

    if (error) throw error;

    // Recargar perfil
    await loadUserProfile(currentUser.id);
  };

  // Cambiar email
  const changeEmail = async (newEmail) => {
    const { error } = await supabase.auth.updateUser({
      email: newEmail
    });

    if (error) throw error;
  };

  // Cambiar contraseña
  const changePassword = async (newPassword) => {
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) throw error;
  };

  // Observar cambios en la autenticación
  useEffect(() => {
    let mounted = true;
    let authInitialized = false;

    // Timeout de seguridad
    const timeoutId = setTimeout(() => {
      if (mounted && !authInitialized) {
        console.warn('Auth loading timeout - showing app');
        setLoading(false);
      }
    }, 2000);

    // Obtener sesión actual
    const initAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (!mounted) return;

        if (error) {
          console.warn('Error getting session:', error.message);
        } else if (session?.user) {
          setCurrentUser(session.user);
          await loadUserProfile(session.user.id);
        }
        
        authInitialized = true;
        clearTimeout(timeoutId);
        setLoading(false);
      } catch (error) {
        console.warn('Error initializing auth:', error);
        if (mounted) {
          authInitialized = true;
          setLoading(false);
        }
      }
    };

    initAuth();

    // Escuchar cambios de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        
        console.log('🔔 Auth event:', event);
        
        if (event === 'SIGNED_IN' && session?.user) {
          console.log('✅ User signed in:', session.user.id);
          setCurrentUser(session.user);
          // Cargar perfil con un pequeño delay para asegurar que la DB esté lista
          setTimeout(async () => {
            await loadUserProfile(session.user.id);
          }, 100);
        } else if (event === 'SIGNED_OUT') {
          console.log('👋 User signed out');
          setCurrentUser(null);
          setUserProfile(null);
          setIsAdmin(false);
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          console.log('🔄 Token refreshed for user:', session.user.id);
          // Re-cargar perfil cuando se refresca el token
          await loadUserProfile(session.user.id);
        }
      }
    );

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
      subscription.unsubscribe();
    };
  }, []);

  const value = {
    currentUser,
    userProfile,
    isAdmin,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    updateUserProfile,
    changeEmail,
    changePassword,
    loadUserProfile, // Exponer para uso manual si es necesario
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div className="min-h-screen bg-smoke-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-burnt-orange mx-auto mb-4"></div>
            <p className="text-carbon font-bold text-lg">Cargando TM Imports...</p>
            <p className="text-gray-600 text-sm mt-2">Inicializando sistema</p>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
