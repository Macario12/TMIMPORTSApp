export const tarifasFletes = {
  "Pequeño": {
    medidas: "Hasta 15 pies máx / 5 pies altura",
    rutas: {
      "California → Coalsa (Guatemala)": 1270.00,
      "Florida → Coalsa (Guatemala)": 1170.00,
      "Florida → Santo Tomás (Guatemala)": 970.00,
      "Philadelphia → Santo Tomás (Guatemala)": 950.00
    }
  },
  "Mediano": {
    medidas: "Hasta 16 pies máx / 5 pies 7 pulg altura",
    rutas: {
      "California → Coalsa (Guatemala)": 1420.00,
      "Florida → Coalsa (Guatemala)": 1240.00,
      "Florida → Santo Tomás (Guatemala)": 1057.00,
      "Philadelphia → Santo Tomás (Guatemala)": 1125.00
    }
  },
  "Grande": {
    medidas: "Hasta 16 pies 11 pulg máx",
    rutas: {
      "California → Coalsa (Guatemala)": 1420.00,
      "Florida → Coalsa (Guatemala)": 1390.00,
      "Florida → Santo Tomás (Guatemala)": 1270.00,
      "Philadelphia → Santo Tomás (Guatemala)": 1275.00
    }
  }
};

// Obtener tipos de vehículo
export const getTiposVehiculo = () => {
  return Object.keys(tarifasFletes);
};

// Obtener rutas disponibles para un tipo de vehículo
export const getRutasPorTipo = (tipo) => {
  if (!tarifasFletes[tipo]) return [];
  return Object.keys(tarifasFletes[tipo].rutas);
};

// Obtener precio de una ruta específica
export const getPrecioRuta = (tipo, ruta) => {
  if (!tarifasFletes[tipo] || !tarifasFletes[tipo].rutas[ruta]) return 0;
  return tarifasFletes[tipo].rutas[ruta];
};

// Obtener medidas de un tipo de vehículo
export const getMedidasVehiculo = (tipo) => {
  if (!tarifasFletes[tipo]) return '';
  return tarifasFletes[tipo].medidas;
};

// Determinar región desde el estado para sugerir rutas
export const getRegionDesdeEstado = (estado) => {
  const estadosCalifornia = ['California', 'Nevada', 'Arizona', 'Oregon', 'Washington'];
  const estadosFlorida = ['Florida', 'Georgia', 'Alabama', 'South Carolina', 'North Carolina'];
  const estadosPhiladelphia = ['Pennsylvania', 'New Jersey', 'New York', 'Delaware', 'Maryland'];
  
  if (estadosCalifornia.includes(estado)) return 'California';
  if (estadosFlorida.includes(estado)) return 'Florida';
  if (estadosPhiladelphia.includes(estado)) return 'Philadelphia';
  
  return null; // Mostrar todas las opciones
};
