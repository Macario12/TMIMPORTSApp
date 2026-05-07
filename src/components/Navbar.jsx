import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Search, MessageSquare, Menu, X, LogIn, User, Car, FileText, Shield, Key } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { currentUser, isAdmin, userProfile, loadUserProfile, logout } = useAuth();
  const navigate = useNavigate();

  // Cerrar menú de usuario al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuOpen && !event.target.closest('.user-menu-container')) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

  // Debug: Ver estado de auth
  console.log('🔍 Navbar Debug:', {
    currentUser: currentUser?.id,
    email: currentUser?.email,
    isAdmin,
    userProfile: userProfile?.role
  });

  const navItems = [
    { id: 'calculator', icon: Calculator, label: 'Calculadora', path: '/' },
    { id: 'quotes', icon: FileText, label: 'Cotizaciones', path: '/quotes' },
    { id: 'copart', icon: Car, label: 'Catálogo Copart', path: '/copart' },
    { id: 'searcher', icon: Search, label: 'Tarifas', path: '/searcher' },
    { id: 'contact', icon: MessageSquare, label: 'Contacto', path: '/contact' }
  ];

  // Agregar tabs de admin si el usuario es admin
  if (isAdmin) {
    navItems.push(
      { id: 'admin', icon: Shield, label: 'Admin Panel', path: '/admin' }
    );
  }

  // NO agregar Setup Admin si ya es admin
  // Solo mostrar si está autenticado pero NO es admin
  // if (currentUser && !isAdmin) {
  //   navItems.push(
  //     { id: 'setup-admin', icon: Key, label: 'Setup Admin', path: '/setup-admin' }
  //   );
  // }

  const handleNavClick = (tabId, path) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    console.log('🚪 Logout iniciado desde Navbar');
    try {
      setUserMenuOpen(false);
      await logout();
      console.log('✅ Logout exitoso, redirigiendo...');
      // Usar window.location para forzar recarga completa
      window.location.href = '/login';
    } catch (error) {
      console.error('❌ Error en logout:', error);
      // Forzar redirección incluso si hay error
      window.location.href = '/login';
    }
  };

  return (
    <>
      {/* Desktop Navbar - Sticky con diseño técnico */}
      <nav className="bg-carbon border-b border-burnt-orange/20 shadow-xl sticky top-0 z-50 backdrop-blur-sm bg-carbon/95">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo - Diseño técnico robusto */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick('calculator', '/')}
            >
              <div className="bg-burnt-orange p-2.5 rounded-lg shadow-lg group-hover:shadow-burnt-orange/50 transition-all duration-300 group-hover:scale-105">
                <Calculator className="text-white" size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight leading-none">
                  TM IMPORTS
                </h1>
                <p className="text-[10px] text-burnt-orange font-bold tracking-widest uppercase">
                  Import Solutions
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id, item.path)}
                    className={`
                      flex items-center gap-2 px-4 py-2.5 rounded-lg font-bold text-sm
                      transition-all duration-300 relative group
                      ${isActive 
                        ? 'bg-burnt-orange text-white shadow-lg shadow-burnt-orange/30' 
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }
                    `}
                  >
                    <Icon size={18} strokeWidth={2.5} />
                    <span className="font-bold">{item.label}</span>
                    
                    {/* Active Indicator */}
                    {isActive && (
                      <div className="absolute -bottom-[17px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-burnt-orange" />
                    )}
                  </button>
                );
              })}

              {/* Auth Button / User Menu */}
              {currentUser ? (
                <div className="relative user-menu-container">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm bg-burnt-orange text-white hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30 ml-2 border border-burnt-orange/50"
                  >
                    <User size={18} strokeWidth={2.5} />
                    <span>{currentUser.email?.split('@')[0]}</span>
                  </button>
                  
                  {/* Dropdown Menu */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border-2 border-gray-200 py-2 z-50">
                      <button
                        onClick={() => {
                          navigate('/dashboard');
                          setUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-100 font-semibold"
                      >
                        <User size={16} strokeWidth={2.5} />
                        Mi Dashboard
                      </button>
                      <div className="border-t border-gray-200 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-red-600 hover:bg-red-50 font-semibold"
                      >
                        <LogIn size={16} strokeWidth={2.5} className="rotate-180" />
                        Cerrar Sesión
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm bg-burnt-orange text-white hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30 ml-2 border border-burnt-orange/50"
                >
                  <LogIn size={18} strokeWidth={2.5} />
                  <span>Acceder</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-carbon/98 border-t border-white/10 animate-slideDown backdrop-blur-sm">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id, item.path)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm
                      transition-all duration-300
                      ${isActive 
                        ? 'bg-burnt-orange text-white shadow-lg' 
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }
                    `}
                  >
                    <Icon size={20} strokeWidth={2.5} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Auth Button Mobile */}
              {currentUser ? (
                <>
                  <button
                    onClick={() => {
                      navigate('/dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm bg-burnt-orange text-white shadow-lg"
                  >
                    <User size={20} strokeWidth={2.5} />
                    <span>Mi Dashboard</span>
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm bg-red-600 text-white shadow-lg"
                  >
                    <LogIn size={20} strokeWidth={2.5} className="rotate-180" />
                    <span>Cerrar Sesión</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    navigate('/login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm bg-burnt-orange text-white shadow-lg mt-2"
                >
                  <LogIn size={20} strokeWidth={2.5} />
                  <span>Iniciar Sesión</span>
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Bottom Tab Bar - Diseño técnico */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-carbon border-t border-burnt-orange/20 shadow-2xl z-50 backdrop-blur-sm bg-carbon/95">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.path)}
                className={`
                  flex flex-col items-center gap-1 px-3 py-2 rounded-lg
                  transition-all duration-300 min-w-[70px] relative
                  ${isActive 
                    ? 'text-burnt-orange' 
                    : 'text-gray-400 hover:text-white'
                  }
                `}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-[10px] font-bold ${isActive ? 'text-burnt-orange' : ''}`}>
                  {item.label}
                </span>
                
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-burnt-orange rounded-b-full" />
                )}
              </button>
            );
          })}

          {/* Auth Button in Tab Bar */}
          {currentUser ? (
            <button
              onClick={() => navigate('/dashboard')}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 min-w-[70px] text-burnt-orange"
            >
              <User size={22} strokeWidth={2.5} />
              <span className="text-[10px] font-bold">Panel</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 min-w-[70px] text-burnt-orange"
            >
              <LogIn size={22} strokeWidth={2.5} />
              <span className="text-[10px] font-bold">Login</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
