import { queryRef, executeQuery, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'tmimports',
  location: 'us-east4'
};

export const allCarListingsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'AllCarListings');
}
allCarListingsRef.operationName = 'AllCarListings';

export function allCarListings(dc) {
  return executeQuery(allCarListingsRef(dc));
}

