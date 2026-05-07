import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import CalculatorPage from './pages/CalculatorPage';
import QuotesPage from './pages/QuotesPage';
import SearcherPage from './pages/SearcherPage';
import ContactPage from './pages/ContactPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import SetupAdminPage from './pages/SetupAdminPage';
import CopartPage from './pages/CopartPage';
import ProtectedRoute from './components/ProtectedRoute';

import { calcCopartFees } from './data/copartFees';

function AppContent() {
  const [activeTab, setActiveTab] = useState('calculator');

  // Estado del formulario (persistente entre navegaciones)
  const [formData, setFormData] = useState({
    // Datos del Cliente
    clientName: '',
    clientPhone: '',
    // Datos del Vehículo
    vehicleBrand: '',
    vehicleModel: '',
    vehicleYear: '',
    vehicleVIN: '',
    // Datos de Subasta
    subastaPrice: 5000,
    satPrice: 5000,
    satManuallyEdited: false,
    auctionLink: '',
    repairCost: 0,
    blCost: 20,
    storageCost: 50,
    tasaCambio: 7.85,
    copartPaymentSecure: true,
    copartTitleType: 'clean',
    copartBidType: 'prebid',
    // Logística
    estado: '',
    ciudad: '',
    grua: 0,
    gruaCotizar: false,
    tipoVehiculo: '',
    rutaFlete: '',
    ship: 0
  });

  const [vehicleImages, setVehicleImages] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Cargar favoritos desde localStorage al iniciar
  useEffect(() => {
    const savedFavorites = localStorage.getItem('tmImportsFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Guardar favoritos en localStorage cuando cambien
  useEffect(() => {
    if (favorites.length > 0) {
      localStorage.setItem('tmImportsFavorites', JSON.stringify(favorites));
    }
  }, [favorites]);

  // Cálculo reactivo en tiempo real
  const calculateResults = () => {
    const subasta = parseFloat(formData.subastaPrice) || 0;
    const sat = parseFloat(formData.satPrice) || 0;
    const grua = parseFloat(formData.grua) || 0;
    const ship = parseFloat(formData.ship) || 0;
    const repairCost = parseFloat(formData.repairCost) || 0;
    const blCost = parseFloat(formData.blCost) || 0;
    const storageCost = parseFloat(formData.storageCost) || 0;
    const tasa = parseFloat(formData.tasaCambio) || 7.85;

    const copartFees = calcCopartFees(subasta, formData.copartTitleType || 'clean', formData.copartPaymentSecure !== false, formData.copartBidType || 'prebid');
    const copartBuyerFee = copartFees.buyerFee;
    const copartGateFee = copartFees.gateFee;
    const copartTitlePickupFee = copartFees.titlePickupFee;
    const copartEnvFee = copartFees.environmentalFee;
    const copartVirtualBidFee = copartFees.virtualBidFee;

    // Base imponible: precio subasta + fees Copart únicamente
    const baseImponible = subasta + copartBuyerFee + copartGateFee + copartTitlePickupFee + copartEnvFee + copartVirtualBidFee;
    const iva = baseImponible * 0.12;
    const iprima = baseImponible * 0.20;
    const totalUSD = baseImponible + iva + iprima + grua + ship + blCost + storageCost + repairCost;
    const comisionTransferenciaGTQ = 40 * tasa;
    const gastosFijosGTQ = 850 + 800 + 120 + comisionTransferenciaGTQ; // Honorarios + COALSA + Placas + Comisión
    const totalGTQ = (totalUSD * tasa) + gastosFijosGTQ;

    return {
      grua,
      ship,
      iva,
      iprima,
      repairCost,
      blCost,
      storageCost,
      copartBuyerFee,
      copartGateFee,
      copartTitlePickupFee,
      copartEnvFee,
      copartVirtualBidFee,
      baseImponible,
      tasa,
      total: totalGTQ
    };
  };

  const results = calculateResults();

  // Guardar cotización en favoritos
  const saveFavorite = () => {
    const newFavorite = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      vehicleBrand: formData.vehicleBrand,
      vehicleModel: formData.vehicleModel,
      vehicleYear: formData.vehicleYear,
      total: results.total,
      formData: { ...formData }
    };

    setFavorites(prev => {
      const updated = [newFavorite, ...prev].slice(0, 5);
      return updated;
    });
  };

  // Cargar cotización desde favoritos
  const loadFavorite = (favorite) => {
    setFormData(favorite.formData);
    setVehicleImages([]);
  };

  // Eliminar favorito
  const deleteFavorite = (id) => {
    setFavorites(prev => {
      const updated = prev.filter(fav => fav.id !== id);
      localStorage.setItem('tmImportsFavorites', JSON.stringify(updated));
      return updated;
    });
  };

  // handleChange con sincronización automática subastaPrice → satPrice
  const handleFormChange = (field, value) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      // Si cambia subastaPrice y SAT no fue editado manualmente, sincronizar
      if (field === 'subastaPrice' && !prev.satManuallyEdited) {
        updated.satPrice = value;
      }
      // Si el usuario edita satPrice manualmente, marcar como editado
      if (field === 'satPrice') {
        updated.satManuallyEdited = true;
      }
      // Si el usuario resetea satPrice al valor de subasta
      if (field === 'satManuallyEdited' && value === false) {
        updated.satPrice = prev.subastaPrice;
      }
      return updated;
    });
  };

  // Aplicar tarifas desde el buscador a la calculadora
  const applyTariffToCalculator = (tariffData) => {
    setFormData(prev => ({
      ...prev,
      estado: tariffData.estado,
      ciudad: tariffData.ciudad,
      grua: tariffData.grua,
      gruaCotizar: tariffData.gruaCotizar
    }));
  };

  return (
    <Routes>
      {/* Ruta de autenticación */}
      <Route path="/login" element={<AuthPage />} />
      
      {/* Dashboard protegido */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        } 
      />
      
      {/* Admin protegido */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        } 
      />
      
      {/* Rutas principales con Navbar */}
      <Route 
        path="/*" 
        element={
          <div className="min-h-screen bg-smoke-white">
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
            <Routes>
              <Route 
                path="/" 
                element={
                  <CalculatorPage
                    formData={formData}
                    setFormData={setFormData}
                    handleFormChange={handleFormChange}
                    vehicleImages={vehicleImages}
                    setVehicleImages={setVehicleImages}
                    favorites={favorites}
                    onLoadFavorite={loadFavorite}
                    onDeleteFavorite={deleteFavorite}
                    results={results}
                    saveFavorite={saveFavorite}
                  />
                } 
              />
              <Route 
                path="/quotes" 
                element={
                  <QuotesPage
                    favorites={favorites}
                    onLoadFavorite={loadFavorite}
                    onDeleteFavorite={deleteFavorite}
                    setActiveTab={setActiveTab}
                  />
                } 
              />
              <Route 
                path="/searcher" 
                element={
                  <SearcherPage
                    onApplyToCalculator={applyTariffToCalculator}
                    setActiveTab={setActiveTab}
                  />
                } 
              />
              <Route path="/copart" element={<CopartPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/setup-admin" element={<SetupAdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
