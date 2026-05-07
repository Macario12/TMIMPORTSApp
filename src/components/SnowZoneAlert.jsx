import { Snowflake, AlertTriangle } from 'lucide-react';

export default function SnowZoneAlert() {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-md mb-5 shadow-sm animate-slideDown">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <Snowflake className="text-blue-500 animate-pulse" size={24} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="text-blue-600" size={16} />
            <h4 className="text-sm font-bold text-blue-900 uppercase">
              Zona de Nieve Detectada
            </h4>
          </div>
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Nota:</strong> Este vehículo proviene de una zona de nieve; se recomienda 
            inspección de chasis por posible corrosión. Los vehículos de estados con clima invernal 
            pueden presentar óxido debido al uso de sal en las carreteras.
          </p>
          <div className="mt-2 text-xs text-blue-700 italic">
            💡 Tip: Solicita fotos detalladas del chasis y bajos del vehículo antes de proceder.
          </div>
        </div>
      </div>
    </div>
  );
}
