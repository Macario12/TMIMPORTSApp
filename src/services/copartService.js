// Servicio para consumir el API de Apify - Copart Public Search Scraper
const APIFY_API_TOKEN = import.meta.env.VITE_APIFY_API_TOKEN || '';
const APIFY_ACTOR_ID = 'curious_coder/copart-public-search-scraper';

/**
 * Buscar vehículos en Copart usando Apify
 * @param {Object} params - Parámetros de búsqueda
 * @param {string} params.searchTerm - Término de búsqueda (marca, modelo, etc.)
 * @param {string} params.lotNumber - Número de lote específico
 * @param {string} params.vin - VIN específico
 * @param {number} params.maxResults - Máximo de resultados (default: 50)
 */
export const searchCopartVehicles = async (params = {}) => {
  try {
    const { searchTerm = '', lotNumber = '', vin = '', maxResults = 50 } = params;

    // Construir input para Apify
    const input = {
      searchTerm: searchTerm || undefined,
      lotNumber: lotNumber || undefined,
      vin: vin || undefined,
      maxItems: maxResults,
      proxyConfiguration: {
        useApifyProxy: true
      }
    };

    // Llamar al actor de Apify
    const response = await fetch(
      `https://api.apify.com/v2/acts/${APIFY_ACTOR_ID}/runs?token=${APIFY_API_TOKEN}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      }
    );

    if (!response.ok) {
      throw new Error(`Error en Apify API: ${response.statusText}`);
    }

    const runData = await response.json();
    const runId = runData.data.id;

    // Esperar a que termine la ejecución
    const results = await waitForRunCompletion(runId);
    
    return {
      success: true,
      data: results,
      count: results.length
    };

  } catch (error) {
    console.error('Error buscando vehículos en Copart:', error);
    return {
      success: false,
      error: error.message,
      data: []
    };
  }
};

/**
 * Esperar a que termine la ejecución del actor
 */
const waitForRunCompletion = async (runId, maxAttempts = 30) => {
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Esperar 2 segundos

    const statusResponse = await fetch(
      `https://api.apify.com/v2/actor-runs/${runId}?token=${APIFY_API_TOKEN}`
    );
    
    const statusData = await statusResponse.json();
    const status = statusData.data.status;

    if (status === 'SUCCEEDED') {
      // Obtener resultados del dataset
      const datasetId = statusData.data.defaultDatasetId;
      const resultsResponse = await fetch(
        `https://api.apify.com/v2/datasets/${datasetId}/items?token=${APIFY_API_TOKEN}`
      );
      
      return await resultsResponse.json();
    }

    if (status === 'FAILED' || status === 'ABORTED') {
      throw new Error(`La ejecución falló con estado: ${status}`);
    }
  }

  throw new Error('Timeout esperando resultados de Apify');
};

/**
 * Obtener detalles de un vehículo específico por lotNumber
 */
export const getVehicleDetails = async (lotNumber) => {
  return searchCopartVehicles({ lotNumber, maxResults: 1 });
};

/**
 * Datos de ejemplo para desarrollo (cuando no hay API key)
 */
export const getMockVehicles = () => {
  return {
    success: true,
    data: [
      {
        lotNumber: '78945612',
        vin: '1HGCM82633A123456',
        year: 2023,
        make: 'Honda',
        model: 'Accord',
        trim: 'EX-L',
        currentBid: 15500,
        buyNowPrice: 22000,
        odometer: 28500,
        primaryDamage: 'Front End',
        secondaryDamage: 'Minor Dents',
        titleType: 'Clean Title',
        location: 'Miami, FL',
        state: 'Florida',
        saleDate: '2024-03-15',
        images: [
          'https://via.placeholder.com/800x600/1a1a1a/FF6B00?text=Honda+Accord+Front',
          'https://via.placeholder.com/800x600/1a1a1a/FF6B00?text=Honda+Accord+Side',
          'https://via.placeholder.com/800x600/1a1a1a/FF6B00?text=Honda+Accord+Interior'
        ],
        auctionUrl: 'https://www.copart.com/lot/78945612'
      },
      {
        lotNumber: '78945613',
        vin: '5YFBURHE5HP123789',
        year: 2022,
        make: 'Toyota',
        model: 'Corolla',
        trim: 'LE',
        currentBid: 12800,
        buyNowPrice: 18500,
        odometer: 35200,
        primaryDamage: 'Rear End',
        secondaryDamage: 'None',
        titleType: 'Clean Title',
        location: 'Los Angeles, CA',
        state: 'California',
        saleDate: '2024-03-18',
        images: [
          'https://via.placeholder.com/800x600/1a1a1a/FF6B00?text=Toyota+Corolla+Front',
          'https://via.placeholder.com/800x600/1a1a1a/FF6B00?text=Toyota+Corolla+Rear'
        ],
        auctionUrl: 'https://www.copart.com/lot/78945613'
      },
      {
        lotNumber: '78945614',
        vin: '1C4RJFBG8FC123456',
        year: 2021,
        make: 'Jeep',
        model: 'Grand Cherokee',
        trim: 'Limited',
        currentBid: 18900,
        buyNowPrice: 26500,
        odometer: 42100,
        primaryDamage: 'Hail Damage',
        secondaryDamage: 'Minor Scratches',
        titleType: 'Salvage Title',
        location: 'Dallas, TX',
        state: 'Texas',
        saleDate: '2024-03-20',
        images: [
          'https://via.placeholder.com/800x600/1a1a1a/FF6B00?text=Jeep+Grand+Cherokee'
        ],
        auctionUrl: 'https://www.copart.com/lot/78945614'
      }
    ],
    count: 3
  };
};
