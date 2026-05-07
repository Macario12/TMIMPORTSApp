import { useState, useEffect } from 'react';
import { X, Save, MessageSquare, Upload, FileText, Clock } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';

const statusOptions = [
  { value: 'auctioned', label: 'Subastado' },
  { value: 'pickup', label: 'En Grúa' },
  { value: 'port_usa', label: 'En Puerto USA' },
  { value: 'transit', label: 'En Tránsito Marítimo' },
  { value: 'customs', label: 'En Aduana GT' },
  { value: 'ready', label: 'Listo para Entrega' }
];

export default function VehicleEditor({ vehicle, onClose }) {
  const { currentUser } = useAuth();
  const [currentStatus, setCurrentStatus] = useState(vehicle.currentStatus || 'auctioned');
  const [note, setNote] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [logs, setLogs] = useState([]);

  // Cargar logs del vehículo desde Supabase
  useEffect(() => {
    const loadLogs = async () => {
      try {
        const { data, error } = await supabase
          .from('tracking_logs')
          .select('*')
          .eq('vehicle_id', vehicle.id)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Convertir snake_case a camelCase
        const logsData = data.map(log => ({
          id: log.id,
          vehicleId: log.vehicle_id,
          status: log.status,
          note: log.note,
          imageUrl: log.image_url,
          timestamp: log.created_at,
          createdBy: log.created_by
        }));

        setLogs(logsData);
      } catch (error) {
        console.error('Error cargando logs:', error);
      }
    };

    loadLogs();

    // Suscribirse a cambios en tiempo real
    const channel = supabase
      .channel(`tracking-logs-${vehicle.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tracking_logs',
          filter: `vehicle_id=eq.${vehicle.id}`
        },
        () => {
          loadLogs();
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [vehicle.id]);

  // Preview de imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Guardar actualización
  const handleSave = async () => {
    if (!note.trim()) {
      alert('Por favor agrega una nota descriptiva');
      return;
    }

    try {
      setSaving(true);

      let imageUrl = null;

      // Subir imagen a Supabase Storage si existe
      if (image) {
        setUploading(true);
        const fileExt = image.name.split('.').pop();
        const fileName = `${vehicle.id}/${Date.now()}.${fileExt}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('tracking')
          .upload(fileName, image, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error('Error subiendo imagen:', uploadError);
          alert('Error al subir la imagen. Continuando sin imagen...');
        } else {
          // Obtener URL pública
          const { data: urlData } = supabase.storage
            .from('tracking')
            .getPublicUrl(fileName);
          
          imageUrl = urlData.publicUrl;
        }
        setUploading(false);
      }

      // Actualizar estado del vehículo
      const { error: updateError } = await supabase
        .from('vehicles')
        .update({
          current_status: currentStatus,
          last_update: new Date().toISOString()
        })
        .eq('id', vehicle.id);

      if (updateError) throw updateError;

      // Crear log de actividad
      const { error: logError } = await supabase
        .from('tracking_logs')
        .insert([{
          vehicle_id: vehicle.id,
          status: currentStatus,
          note: note.trim(),
          image_url: imageUrl,
          created_by: currentUser?.id === 'admin-dev-user' ? null : currentUser?.id
        }]);

      if (logError) throw logError;

      // Limpiar formulario
      setNote('');
      setImage(null);
      setImagePreview(null);

      alert('Estado actualizado correctamente');
    } catch (error) {
      console.error('Error actualizando estado:', error);
      alert('Error al actualizar el estado: ' + error.message);
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  // Notificar por WhatsApp
  const handleNotifyWhatsApp = () => {
    const statusLabel = statusOptions.find(s => s.value === currentStatus)?.label || currentStatus;
    const mensaje = `Hola ${vehicle.clientName}, te informamos que tu vehículo ${vehicle.brand} ${vehicle.model} (VIN: ${vehicle.vin}) ha pasado al estado: *${statusLabel}*.

${note ? `Nota: ${note}` : ''}

Cualquier consulta, estamos a tu disposición.

Saludos,
TM Imports`;

    const phoneNumber = vehicle.clientPhone?.replace(/\D/g, '');
    if (!phoneNumber) {
      alert('El vehículo no tiene número de teléfono registrado');
      return;
    }

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen flex items-start justify-end p-4">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl animate-slideIn">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b-2 border-gray-200">
            <div>
              <h2 className="text-2xl font-black text-carbon">
                {vehicle.brand} {vehicle.model} {vehicle.year}
              </h2>
              <p className="text-sm text-gray-600 font-bold">
                Cliente: {vehicle.clientName}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-600" strokeWidth={2.5} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Selector de Estado */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Actualizar Estado
              </label>
              <select
                value={currentStatus}
                onChange={(e) => setCurrentStatus(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Nota */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Nota / Descripción
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej: El vehículo ya salió del puerto de Miami..."
                rows={4}
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_12px_rgba(255,107,0,0.15)] focus:outline-none font-semibold resize-none"
              />
            </div>

            {/* Subir Imagen */}
            <div>
              <label className="block font-bold mb-2 text-xs text-gray-600 uppercase tracking-wide">
                Evidencia Fotográfica (Opcional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-burnt-orange transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <Upload className="text-gray-400" size={32} strokeWidth={2} />
                      <p className="text-sm text-gray-600 font-semibold">
                        Click para subir imagen
                      </p>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-all duration-300 shadow-lg shadow-burnt-orange/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={20} strokeWidth={2.5} />
                {saving ? 'Guardando...' : 'Guardar Actualización'}
              </button>
              <button
                onClick={handleNotifyWhatsApp}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-all duration-300 flex items-center gap-2"
              >
                <MessageSquare size={20} strokeWidth={2.5} />
                WhatsApp
              </button>
            </div>

            {/* Log de Actividades */}
            <div className="border-t-2 border-gray-200 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="text-burnt-orange" size={20} strokeWidth={2.5} />
                <h3 className="font-black text-carbon">Historial de Actividades</h3>
              </div>

              {logs.length === 0 ? (
                <p className="text-sm text-gray-600 font-semibold text-center py-4">
                  No hay actividades registradas
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {logs.map((log) => {
                    const statusLabel = statusOptions.find(s => s.value === log.status)?.label || log.status;
                    
                    return (
                      <div
                        key={log.id}
                        className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-black text-burnt-orange">
                            {statusLabel}
                          </span>
                          <div className="flex items-center gap-1 text-xs text-gray-500 font-semibold">
                            <Clock size={12} strokeWidth={2.5} />
                            {new Date(log.timestamp).toLocaleString('es-GT', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 font-semibold mb-2">
                          {log.note}
                        </p>
                        {log.imageUrl && (
                          <img
                            src={log.imageUrl}
                            alt="Evidencia"
                            className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
