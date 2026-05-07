import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

// Guardar cotización en Firebase
export const saveQuoteToFirebase = async (userId, quoteData) => {
  try {
    const docRef = await addDoc(collection(db, 'quotes'), {
      userId,
      ...quoteData,
      createdAt: serverTimestamp()
    });
    
    console.log('Quote saved with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving quote:', error);
    throw error;
  }
};

// Datos de ejemplo para vehículos (para testing)
export const sampleVehicles = {
  '1HGBH41JXMN109186': {
    vin: '1HGBH41JXMN109186',
    brand: 'Honda',
    model: 'Accord',
    year: '2020',
    clientName: 'Juan Pérez',
    status: 'transit',
    estimatedDelivery: '2026-03-15',
    lastUpdate: '2026-02-25'
  },
  '5YJSA1E14HF000001': {
    vin: '5YJSA1E14HF000001',
    brand: 'Tesla',
    model: 'Model S',
    year: '2021',
    clientName: 'María García',
    status: 'customs',
    estimatedDelivery: '2026-03-10',
    lastUpdate: '2026-02-26'
  },
  'WBADT43452G123456': {
    vin: 'WBADT43452G123456',
    brand: 'BMW',
    model: '328i',
    year: '2019',
    clientName: 'Carlos López',
    status: 'ready',
    estimatedDelivery: '2026-03-01',
    lastUpdate: '2026-02-27'
  }
};
