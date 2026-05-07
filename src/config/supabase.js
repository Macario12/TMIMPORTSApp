import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// Verificar si Supabase está configurado
const isConfigured = supabaseUrl !== 'https://placeholder.supabase.co' && 
                     supabaseAnonKey !== 'placeholder-key';

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: isConfigured,
    persistSession: true,
    detectSessionInUrl: isConfigured,
    storage: window.localStorage
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'x-application-name': 'tm-imports'
    }
  },
  realtime: {
    // Deshabilitar realtime si no está configurado
    enabled: isConfigured
  }
});

// Helper para verificar si Supabase está configurado
export const isSupabaseConfigured = () => {
  return isConfigured;
};

// Log de estado
if (!isConfigured) {
  console.info('ℹ️ Supabase no configurado - usando modo mock. Para configurar, edita .env con tus credenciales de Supabase.');
}

export default supabase;
