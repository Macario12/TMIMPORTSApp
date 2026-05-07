import { AlertTriangle } from 'lucide-react';

export default function CorrosionAlert() {
  return (
    <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-400 rounded-lg p-4 mb-5 animate-pulse">
      <div className="flex items-center gap-3">
        <AlertTriangle className="text-yellow-600 flex-shrink-0" size={24} />
        <div>
          <div className="font-bold text-yellow-800 text-sm mb-1">
            ⚠️ Riesgo de Corrosión
          </div>
          <p className="text-xs text-yellow-700">
            Este estado utiliza sal en carreteras durante el invierno. Revisa cuidadosamente el chasis y partes metálicas del vehículo.
          </p>
        </div>
      </div>
    </div>
  );
}
