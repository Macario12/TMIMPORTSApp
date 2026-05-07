import { getFunctions, httpsCallable, connectFunctionsEmulator } from 'firebase/functions';
import { app } from '../config/firebase';

/**
 * Asignar rol de admin a un usuario
 * Requiere secret key para el primer admin, o ser admin para asignar otros
 */
export const setAdminRole = async (uid, secretKey = null) => {
  try {
    // Obtener instancia de Functions con región específica
    const functions = getFunctions(app, 'us-central1');
    
    // Descomentar para usar emulador local
    // if (window.location.hostname === 'localhost') {
    //   connectFunctionsEmulator(functions, 'localhost', 5001);
    // }
    
    const setAdminRoleFunction = httpsCallable(functions, 'setAdminRole');
    
    const result = await setAdminRoleFunction({ uid, secretKey });
    
    console.log('Admin role asignado:', result.data);
    return result.data;
  } catch (error) {
    console.error('Error asignando rol de admin:', error);
    throw error;
  }
};

/**
 * Remover rol de admin de un usuario
 * Solo puede ser llamado por un admin
 */
export const removeAdminRole = async (uid) => {
  try {
    const functions = getFunctions(app, 'us-central1');
    const removeAdminRoleFunction = httpsCallable(functions, 'removeAdminRole');
    
    const result = await removeAdminRoleFunction({ uid });
    
    console.log('Admin role removido:', result.data);
    return result.data;
  } catch (error) {
    console.error('Error removiendo rol de admin:', error);
    throw error;
  }
};

/**
 * Verificar si el usuario actual tiene custom claim de admin
 */
export const checkIsAdmin = async (user) => {
  if (!user) return false;
  
  try {
    const idTokenResult = await user.getIdTokenResult();
    return !!idTokenResult.claims.admin;
  } catch (error) {
    console.error('Error verificando admin:', error);
    return false;
  }
};

/**
 * Forzar refresh del token para obtener nuevos custom claims
 * Útil después de asignar rol de admin
 */
export const refreshUserToken = async (user) => {
  if (!user) return;
  
  try {
    await user.getIdToken(true); // Force refresh
    console.log('Token refrescado con nuevos claims');
  } catch (error) {
    console.error('Error refrescando token:', error);
  }
};
