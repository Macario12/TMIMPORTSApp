const { queryRef, executeQuery, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'tmimports',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const allCarListingsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'AllCarListings');
}
allCarListingsRef.operationName = 'AllCarListings';
exports.allCarListingsRef = allCarListingsRef;

exports.allCarListings = function allCarListings(dc) {
  return executeQuery(allCarListingsRef(dc));
};
