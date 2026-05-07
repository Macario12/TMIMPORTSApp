import { tarifasGruas } from '../data/tarifasGruas';
import { tarifasFletes } from '../data/tarifasFletes';

// Tasa de cambio Quetzales
const TASA_CAMBIO = 7.85;

/**
 * Calcular fees de Copart según el bid
 */
export const getCopartFees = (bid) => {
  if (bid < 500) return 250;
  if (bid < 1000) return 350;
  if (bid < 2000) return 450;
  if (bid < 3000) return 550;
  if (bid < 4000) return 650;
  if (bid < 5000) return 750;
  return bid * 0.15; // 15% para montos mayores
};

/**
 * Determinar si un vehículo es recomendado
 * Clean Title + Estado sin nieve
 */
export const isRecommendedVehicle = (vehicle) => {
  const noSnowStates = [
    'Florida', 'California', 'Texas', 'Georgia', 'Arizona',
    'Nevada', 'Louisiana', 'Alabama', 'South Carolina'
  ];
  
  const hasCleanTitle = vehicle.titleType?.toLowerCase().includes('clean');
  const isNoSnowState = noSnowStates.includes(vehicle.state);
  
  return hasCleanTitle && isNoSnowState;
};

/**
 * Obtener tarifa de grúa según ubicación
 */
export const getGruaTarifa = (state, city) => {
  const ciudades = tarifasGruas[state];
  if (!ciudades) return null;
  
  // Buscar ciudad exacta o similar
  const ciudadMatch = ciudades.find(c => 
    c.ciudad.toLowerCase().includes(city.toLowerCase()) ||
    city.toLowerCase().includes(c.ciudad.toLowerCase())
  );
  
  return ciudadMatch || ciudades[0]; // Retornar primera si no hay match exacto
};

/**
 * Determinar tamaño de vehículo basado en el modelo
 */
export const determinarTamanoVehiculo = (vehicle) => {
  const modelo = vehicle.model?.toLowerCase() || '';
  const make = vehicle.make?.toLowerCase() || '';
  
  // Vehículos grandes
  const grandesKeywords = ['suburban', 'tahoe', 'yukon', 'expedition', 'navigator', 
                           'escalade', 'sequoia', 'armada', 'qx80', 'gx', 'lx'];
  
  // Vehículos medianos
  const medianosKeywords = ['suv', 'crossover', 'explorer', 'pilot', 'highlander', 
                            'pathfinder', 'traverse', 'enclave', 'cx-9', 'sorento'];
  
  if (grandesKeywords.some(kw => modelo.includes(kw) || make.includes(kw))) {
    return 'Grande';
  }
  
  if (medianosKeywords.some(kw => modelo.includes(kw) || make.includes(kw))) {
    return 'Mediano';
  }
  
  return 'Pequeño'; // Default
};

/**
 * Obtener mejor ruta de flete según estado
 */
export const getMejorRutaFlete = (state, tamano) => {
  const estadosCalifornia = ['California', 'Nevada', 'Arizona', 'Oregon', 'Washington'];
  const estadosFlorida = ['Florida', 'Georgia', 'Alabama', 'South Carolina', 'North Carolina'];
  const estadosPhiladelphia = ['Pennsylvania', 'New Jersey', 'New York', 'Delaware', 'Maryland'];
  
  const rutasDisponibles = tarifasFletes[tamano]?.rutas || {};
  
  if (estadosCalifornia.includes(state)) {
    return {
      ruta: 'California → Coalsa (Guatemala)',
      precio: rutasDisponibles['California → Coalsa (Guatemala)'] || 0
    };
  }
  
  if (estadosFlorida.includes(state)) {
    return {
      ruta: 'Florida → Santo Tomás (Guatemala)',
      precio: rutasDisponibles['Florida → Santo Tomás (Guatemala)'] || 0
    };
  }
  
  if (estadosPhiladelphia.includes(state)) {
    return {
      ruta: 'Philadelphia → Santo Tomás (Guatemala)',
      precio: rutasDisponibles['Philadelphia → Santo Tomás (Guatemala)'] || 0
    };
  }
  
  // Default: Florida (más común)
  return {
    ruta: 'Florida → Santo Tomás (Guatemala)',
    precio: rutasDisponibles['Florida → Santo Tomás (Guatemala)'] || 0
  };
};

/**
 * Calcular inversión total en Guatemala
 */
export const calcularInversionTotal = (vehicle, bidMaximo) => {
  // 1. Total Subasta
  const copartFees = getCopartFees(bidMaximo);
  const totalSubasta = bidMaximo + copartFees;
  
  // 2. Logística
  const gruaInfo = getGruaTarifa(vehicle.state, vehicle.location);
  const gruaPrecio = typeof gruaInfo?.precio === 'number' ? gruaInfo.precio : 0;
  
  const tamano = determinarTamanoVehiculo(vehicle);
  const fleteInfo = getMejorRutaFlete(vehicle.state, tamano);
  const fletePrecio = fleteInfo.precio;
  
  const totalLogistica = gruaPrecio + fletePrecio;
  
  // 3. Valor SAT (Total Subasta + Logística)
  const valorSAT = totalSubasta + totalLogistica;
  
  // 4. Impuestos (32% del Valor SAT)
  const impuestos = valorSAT * 0.32;
  
  // 5. Total en USD
  const totalUSD = totalSubasta + totalLogistica + impuestos;
  
  // 6. Total en Quetzales
  const totalQuetzales = totalUSD * TASA_CAMBIO;
  
  return {
    // Subasta
    bid: bidMaximo,
    copartFees,
    totalSubasta,
    
    // Logística
    grua: gruaPrecio,
    gruaInfo: gruaInfo?.ciudad || 'N/A',
    flete: fletePrecio,
    fleteRuta: fleteInfo.ruta,
    tamanoVehiculo: tamano,
    totalLogistica,
    
    // Impuestos
    valorSAT,
    impuestos,
    
    // Totales
    totalUSD,
    totalQuetzales,
    tasaCambio: TASA_CAMBIO
  };
};

/**
 * Formatear moneda USD
 */
export const formatUSD = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

/**
 * Formatear moneda Quetzales
 */
export const formatQuetzales = (amount) => {
  return new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'GTQ',
    minimumFractionDigits: 2
  }).format(amount);
};
