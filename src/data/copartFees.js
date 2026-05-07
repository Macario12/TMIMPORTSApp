// ============================================================
// Tarifas oficiales de Copart - Licensed Dealer (Less than 5/week)
// Fuente: copart.com/es/content/us/es/member-fees-us-licensed-less
// ============================================================

// --- BUYER FEE: Título Limpio + Pago Seguro (Wire / Intl. Transfer) ---
const CLEAN_SECURE = [
  { min: 0,      max: 49.99,    fee: 25 },
  { min: 50,     max: 99.99,    fee: 45 },
  { min: 100,    max: 199.99,   fee: 80 },
  { min: 200,    max: 299.99,   fee: 120 },
  { min: 300,    max: 349.99,   fee: 120 },
  { min: 350,    max: 399.99,   fee: 120 },
  { min: 400,    max: 449.99,   fee: 160 },
  { min: 450,    max: 499.99,   fee: 160 },
  { min: 500,    max: 549.99,   fee: 185 },
  { min: 550,    max: 599.99,   fee: 185 },
  { min: 600,    max: 699.99,   fee: 210 },
  { min: 700,    max: 799.99,   fee: 230 },
  { min: 800,    max: 899.99,   fee: 250 },
  { min: 900,    max: 999.99,   fee: 275 },
  { min: 1000,   max: 1199.99,  fee: 325 },
  { min: 1200,   max: 1299.99,  fee: 350 },
  { min: 1300,   max: 1399.99,  fee: 365 },
  { min: 1400,   max: 1499.99,  fee: 380 },
  { min: 1500,   max: 1599.99,  fee: 390 },
  { min: 1600,   max: 1699.99,  fee: 410 },
  { min: 1700,   max: 1799.99,  fee: 420 },
  { min: 1800,   max: 1999.99,  fee: 440 },
  { min: 2000,   max: 2399.99,  fee: 470 },
  { min: 2400,   max: 2499.99,  fee: 480 },
  { min: 2500,   max: 2999.99,  fee: 500 },
  { min: 3000,   max: 3499.99,  fee: 600 },
  { min: 3500,   max: 3999.99,  fee: 675 },
  { min: 4000,   max: 4499.99,  fee: 710 },
  { min: 4500,   max: 4999.99,  fee: 750 },
  { min: 5000,   max: 5499.99,  fee: 750 },
  { min: 5500,   max: 5999.99,  fee: 750 },
  { min: 6000,   max: 6499.99,  fee: 800 },
  { min: 6500,   max: 6999.99,  fee: 800 },
  { min: 7000,   max: 7499.99,  fee: 800 },
  { min: 7500,   max: 7999.99,  fee: 815 },
  { min: 8000,   max: 8499.99,  fee: 840 },
  { min: 8500,   max: 8999.99,  fee: 840 },
  { min: 9000,   max: 9999.99,  fee: 840 },
  { min: 10000,  max: 10499.99, fee: 850 },
  { min: 10500,  max: 10999.99, fee: 850 },
  { min: 11000,  max: 11499.99, fee: 850 },
  { min: 11500,  max: 11999.99, fee: 850 },
  { min: 12000,  max: 12499.99, fee: 850 },
  { min: 12500,  max: 14999.99, fee: 850 },
  { min: 15000,  max: Infinity, pct: 0.0725 }, // 7.25%
];

// --- BUYER FEE: Título Limpio + Pago No Seguro (Apple/Google Pay) ---
const CLEAN_UNSECURE = [
  { min: 0,      max: 49.99,    fee: 27.50 },
  { min: 50,     max: 99.99,    fee: 50 },
  { min: 100,    max: 199.99,   fee: 90 },
  { min: 200,    max: 299.99,   fee: 135 },
  { min: 300,    max: 349.99,   fee: 137.50 },
  { min: 350,    max: 399.99,   fee: 140 },
  { min: 400,    max: 449.99,   fee: 182.50 },
  { min: 450,    max: 499.99,   fee: 185 },
  { min: 500,    max: 549.99,   fee: 212.50 },
  { min: 550,    max: 599.99,   fee: 215 },
  { min: 600,    max: 699.99,   fee: 245 },
  { min: 700,    max: 799.99,   fee: 270 },
  { min: 800,    max: 899.99,   fee: 295 },
  { min: 900,    max: 999.99,   fee: 325 },
  { min: 1000,   max: 1199.99,  fee: 385 },
  { min: 1200,   max: 1299.99,  fee: 415 },
  { min: 1300,   max: 1399.99,  fee: 435 },
  { min: 1400,   max: 1499.99,  fee: 455 },
  { min: 1500,   max: 1599.99,  fee: 470 },
  { min: 1600,   max: 1699.99,  fee: 495 },
  { min: 1700,   max: 1799.99,  fee: 510 },
  { min: 1800,   max: 1999.99,  fee: 540 },
  { min: 2000,   max: 2399.99,  fee: 590 },
  { min: 2400,   max: 2499.99,  fee: 605 },
  { min: 2500,   max: 2999.99,  fee: 650 },
  { min: 3000,   max: 3499.99,  fee: 775 },
  { min: 3500,   max: 3999.99,  fee: 875 },
  { min: 4000,   max: 4499.99,  fee: 935 },
  { min: 4500,   max: 4999.99,  fee: 1000 },
  { min: 5000,   max: 5499.99,  fee: 1000 },
  { min: 5500,   max: 5999.99,  fee: 1000 },
  { min: 6000,   max: 6499.99,  fee: 1050 },
  { min: 6500,   max: 6999.99,  fee: 1050 },
  { min: 7000,   max: 7499.99,  fee: 1050 },
  { min: 7500,   max: 7999.99,  fee: 1065 },
  { min: 8000,   max: 8499.99,  fee: 1090 },
  { min: 8500,   max: 8999.99,  fee: 1090 },
  { min: 9000,   max: 9999.99,  fee: 1090 },
  { min: 10000,  max: 10499.99, fee: 1200 },
  { min: 10500,  max: 10999.99, fee: 1200 },
  { min: 11000,  max: 11499.99, fee: 1200 },
  { min: 11500,  max: 11999.99, fee: 1200 },
  { min: 12000,  max: 12499.99, fee: 1200 },
  { min: 12500,  max: 14999.99, fee: 1200 },
  { min: 15000,  max: Infinity, pct: 0.1225 }, // 12.25%
];

// --- BUYER FEE: Título Salvamento + Pago Seguro ---
const SALVAGE_SECURE = [
  { min: 0,      max: 49.99,    fee: 25 },
  { min: 50,     max: 99.99,    fee: 45 },
  { min: 100,    max: 199.99,   fee: 80 },
  { min: 200,    max: 299.99,   fee: 130 },
  { min: 300,    max: 349.99,   fee: 137.50 },
  { min: 350,    max: 399.99,   fee: 145 },
  { min: 400,    max: 449.99,   fee: 175 },
  { min: 450,    max: 499.99,   fee: 185 },
  { min: 500,    max: 549.99,   fee: 205 },
  { min: 550,    max: 599.99,   fee: 210 },
  { min: 600,    max: 699.99,   fee: 240 },
  { min: 700,    max: 799.99,   fee: 270 },
  { min: 800,    max: 899.99,   fee: 295 },
  { min: 900,    max: 999.99,   fee: 320 },
  { min: 1000,   max: 1199.99,  fee: 375 },
  { min: 1200,   max: 1299.99,  fee: 395 },
  { min: 1300,   max: 1399.99,  fee: 410 },
  { min: 1400,   max: 1499.99,  fee: 430 },
  { min: 1500,   max: 1599.99,  fee: 445 },
  { min: 1600,   max: 1699.99,  fee: 465 },
  { min: 1700,   max: 1799.99,  fee: 485 },
  { min: 1800,   max: 1999.99,  fee: 510 },
  { min: 2000,   max: 2399.99,  fee: 535 },
  { min: 2400,   max: 2499.99,  fee: 570 },
  { min: 2500,   max: 2999.99,  fee: 610 },
  { min: 3000,   max: 3499.99,  fee: 655 },
  { min: 3500,   max: 3999.99,  fee: 705 },
  { min: 4000,   max: 4499.99,  fee: 725 },
  { min: 4500,   max: 4999.99,  fee: 750 },
  { min: 5000,   max: 5499.99,  fee: 775 },
  { min: 5500,   max: 5999.99,  fee: 800 },
  { min: 6000,   max: 6499.99,  fee: 825 },
  { min: 6500,   max: 6999.99,  fee: 845 },
  { min: 7000,   max: 7499.99,  fee: 880 },
  { min: 7500,   max: 7999.99,  fee: 900 },
  { min: 8000,   max: 8499.99,  fee: 925 },
  { min: 8500,   max: 8999.99,  fee: 945 },
  { min: 9000,   max: 9999.99,  fee: 945 },
  { min: 10000,  max: 10499.99, fee: 1000 },
  { min: 10500,  max: 10999.99, fee: 1000 },
  { min: 11000,  max: 11499.99, fee: 1000 },
  { min: 11500,  max: 11999.99, fee: 1000 },
  { min: 12000,  max: 12499.99, fee: 1000 },
  { min: 12500,  max: 14999.99, fee: 1000 },
  { min: 15000,  max: Infinity, pct: 0.075 }, // 7.50%
];

// --- BUYER FEE: Título Salvamento + Pago No Seguro ---
const SALVAGE_UNSECURE = [
  { min: 0,      max: 49.99,    fee: 27.50 },
  { min: 50,     max: 99.99,    fee: 50 },
  { min: 100,    max: 199.99,   fee: 90 },
  { min: 200,    max: 299.99,   fee: 145 },
  { min: 300,    max: 349.99,   fee: 155 },
  { min: 350,    max: 399.99,   fee: 167.50 },
  { min: 400,    max: 449.99,   fee: 200 },
  { min: 450,    max: 499.99,   fee: 210 },
  { min: 500,    max: 549.99,   fee: 235 },
  { min: 550,    max: 599.99,   fee: 240 },
  { min: 600,    max: 699.99,   fee: 275 },
  { min: 700,    max: 799.99,   fee: 312.50 },
  { min: 800,    max: 899.99,   fee: 342.50 },
  { min: 900,    max: 999.99,   fee: 370 },
  { min: 1000,   max: 1199.99,  fee: 440 },
  { min: 1200,   max: 1299.99,  fee: 460 },
  { min: 1300,   max: 1399.99,  fee: 482.50 },
  { min: 1400,   max: 1499.99,  fee: 510 },
  { min: 1500,   max: 1599.99,  fee: 530 },
  { min: 1600,   max: 1699.99,  fee: 555 },
  { min: 1700,   max: 1799.99,  fee: 582.50 },
  { min: 1800,   max: 1999.99,  fee: 620 },
  { min: 2000,   max: 2399.99,  fee: 662.50 },
  { min: 2400,   max: 2499.99,  fee: 705 },
  { min: 2500,   max: 2999.99,  fee: 775 },
  { min: 3000,   max: 3499.99,  fee: 830 },
  { min: 3500,   max: 3999.99,  fee: 927.50 },
  { min: 4000,   max: 4499.99,  fee: 935 },
  { min: 4500,   max: 4999.99,  fee: 1000 },
  { min: 5000,   max: 5499.99,  fee: 1025 },
  { min: 5500,   max: 5999.99,  fee: 1055 },
  { min: 6000,   max: 6499.99,  fee: 1085 },
  { min: 6500,   max: 6999.99,  fee: 1110 },
  { min: 7000,   max: 7499.99,  fee: 1145 },
  { min: 7500,   max: 7999.99,  fee: 1175 },
  { min: 8000,   max: 8499.99,  fee: 1200 },
  { min: 8500,   max: 8999.99,  fee: 1225 },
  { min: 9000,   max: 9999.99,  fee: 1225 },
  { min: 10000,  max: 10499.99, fee: 1390 },
  { min: 10500,  max: 10999.99, fee: 1390 },
  { min: 11000,  max: 11499.99, fee: 1390 },
  { min: 11500,  max: 11999.99, fee: 1400 },
  { min: 12000,  max: 12499.99, fee: 1400 },
  { min: 12500,  max: 14999.99, fee: 1400 },
  { min: 15000,  max: Infinity, pct: 0.125 }, // 12.50%
];

// ============================================================
// Virtual Bid Fee - varía según tipo de título Y tipo de oferta
// ============================================================

// Título Limpio - Pre-Oferta
const VIRTUAL_BID_CLEAN_PREBID = [
  { min: 0,     max: 99.99,   fee: 0 },
  { min: 100,   max: 499.99,  fee: 39 },
  { min: 500,   max: 999.99,  fee: 49 },
  { min: 1000,  max: 1499.99, fee: 69 },
  { min: 1500,  max: 1999.99, fee: 79 },
  { min: 2000,  max: 3999.99, fee: 89 },
  { min: 4000,  max: 5999.99, fee: 99 },
  { min: 6000,  max: 7999.99, fee: 119 },
  { min: 8000,  max: Infinity, fee: 129 },
];

// Título Limpio - En Vivo
const VIRTUAL_BID_CLEAN_LIVE = [
  { min: 0,     max: 99.99,   fee: 0 },
  { min: 100,   max: 499.99,  fee: 49 },
  { min: 500,   max: 999.99,  fee: 59 },
  { min: 1000,  max: 1499.99, fee: 79 },
  { min: 1500,  max: 1999.99, fee: 89 },
  { min: 2000,  max: 3999.99, fee: 99 },
  { min: 4000,  max: 5999.99, fee: 109 },
  { min: 6000,  max: 7999.99, fee: 139 },
  { min: 8000,  max: Infinity, fee: 149 },
];

// Título Salvamento - Pre-Oferta
const VIRTUAL_BID_SALVAGE_PREBID = [
  { min: 0,     max: 99.99,   fee: 0 },
  { min: 100,   max: 499.99,  fee: 40 },
  { min: 500,   max: 999.99,  fee: 55 },
  { min: 1000,  max: 1499.99, fee: 75 },
  { min: 1500,  max: 1999.99, fee: 85 },
  { min: 2000,  max: 3999.99, fee: 100 },
  { min: 4000,  max: 5999.99, fee: 110 },
  { min: 6000,  max: 7999.99, fee: 125 },
  { min: 8000,  max: Infinity, fee: 140 },
];

// Título Salvamento - En Vivo
const VIRTUAL_BID_SALVAGE_LIVE = [
  { min: 0,     max: 99.99,   fee: 0 },
  { min: 100,   max: 499.99,  fee: 50 },
  { min: 500,   max: 999.99,  fee: 65 },
  { min: 1000,  max: 1499.99, fee: 85 },
  { min: 1500,  max: 1999.99, fee: 95 },
  { min: 2000,  max: 3999.99, fee: 110 },
  { min: 4000,  max: 5999.99, fee: 125 },
  { min: 6000,  max: 7999.99, fee: 145 },
  { min: 8000,  max: Infinity, fee: 160 },
];

/**
 * Calcula el Virtual Bid Fee según título y tipo de oferta
 * @param {number} price
 * @param {'clean'|'salvage'} titleType
 * @param {'prebid'|'live'} bidType
 */
export function getVirtualBidFee(price, titleType = 'clean', bidType = 'prebid') {
  let table;
  if (titleType === 'salvage') {
    table = bidType === 'live' ? VIRTUAL_BID_SALVAGE_LIVE : VIRTUAL_BID_SALVAGE_PREBID;
  } else {
    table = bidType === 'live' ? VIRTUAL_BID_CLEAN_LIVE : VIRTUAL_BID_CLEAN_PREBID;
  }
  const row = table.find(r => price >= r.min && price <= r.max);
  return row ? row.fee : 0;
}


export const COPART_FIXED_FEES = {
  clean: {
    gateFee: 79,
    titlePickupFee: 20,
    environmentalFee: 15,
  },
  salvage: {
    gateFee: 95,
    titlePickupFee: 20,
    environmentalFee: 15,
  },
};

// ============================================================
// Función para obtener el Buyer Fee
// ============================================================
function lookupFee(table, price) {
  const row = table.find(r => price >= r.min && price <= r.max);
  if (!row) return 0;
  if (row.pct) return price * row.pct;
  return row.fee;
}

/**
 * Calcula todos los cargos de Copart
 * @param {number} price - Precio final de subasta
 * @param {'clean'|'salvage'} titleType - Tipo de título
 * @param {boolean} secure - true = wire/intl, false = Apple/Google Pay
 * @param {'prebid'|'live'} bidType - Tipo de oferta virtual
 * @returns {{ buyerFee, gateFee, titlePickupFee, environmentalFee, virtualBidFee, total }}
 */
export function calcCopartFees(price, titleType = 'clean', secure = true, bidType = 'prebid') {
  let buyerFee;
  if (titleType === 'salvage') {
    buyerFee = secure ? lookupFee(SALVAGE_SECURE, price) : lookupFee(SALVAGE_UNSECURE, price);
  } else {
    buyerFee = secure ? lookupFee(CLEAN_SECURE, price) : lookupFee(CLEAN_UNSECURE, price);
  }

  const fixed = COPART_FIXED_FEES[titleType] || COPART_FIXED_FEES.clean;
  const { gateFee, titlePickupFee, environmentalFee } = fixed;
  const virtualBidFee = getVirtualBidFee(price, titleType, bidType);

  return {
    buyerFee,
    gateFee,
    titlePickupFee,
    environmentalFee,
    virtualBidFee,
    total: buyerFee + gateFee + titlePickupFee + environmentalFee + virtualBidFee,
  };
}
