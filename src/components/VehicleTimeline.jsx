import { Gavel, Truck, Ship, Anchor, FileCheck, CheckCircle, Clock } from 'lucide-react';

const timelineSteps = [
  {
    id: 'auctioned',
    label: 'Subastado',
    icon: Gavel,
    description: 'Vehículo adquirido en subasta'
  },
  {
    id: 'pickup',
    label: 'Recolección por Grúa',
    icon: Truck,
    description: 'En camino al puerto'
  },
  {
    id: 'port_usa',
    label: 'En Puerto (EE.UU.)',
    icon: Anchor,
    description: 'Esperando embarque'
  },
  {
    id: 'transit',
    label: 'Tránsito Marítimo',
    icon: Ship,
    description: 'En ruta a Guatemala'
  },
  {
    id: 'customs',
    label: 'En Aduana (Guatemala)',
    icon: FileCheck,
    description: 'Proceso de nacionalización'
  },
  {
    id: 'ready',
    label: 'Listo para Entrega',
    icon: CheckCircle,
    description: 'Disponible para recoger'
  }
];

export default function VehicleTimeline({ currentStatus, estimatedDate, lastUpdate }) {
  // Encontrar el índice del estado actual
  const currentStepIndex = timelineSteps.findIndex(step => step.id === currentStatus);

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-carbon mb-2">
          Estado del Vehículo
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          {lastUpdate && (
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>Última actualización: {new Date(lastUpdate).toLocaleDateString('es-GT')}</span>
            </div>
          )}
          {estimatedDate && (
            <div className="text-burnt-orange font-semibold">
              Entrega estimada: {new Date(estimatedDate).toLocaleDateString('es-GT')}
            </div>
          )}
        </div>
      </div>

      {/* Timeline Horizontal (Desktop) */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Línea de progreso */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-gray-200">
            <div
              className="h-full bg-burnt-orange transition-all duration-500"
              style={{
                width: `${(currentStepIndex / (timelineSteps.length - 1)) * 100}%`
              }}
            />
          </div>

          {/* Steps */}
          <div className="relative flex justify-between">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div key={step.id} className="flex flex-col items-center" style={{ width: '16.66%' }}>
                  {/* Icono */}
                  <div
                    className={`
                      w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-all duration-300
                      ${isCompleted
                        ? 'bg-burnt-orange text-white shadow-lg scale-110'
                        : 'bg-gray-200 text-gray-400'
                      }
                      ${isCurrent ? 'ring-4 ring-burnt-orange/30 animate-pulse' : ''}
                    `}
                  >
                    <Icon size={32} strokeWidth={2.5} />
                  </div>

                  {/* Label */}
                  <div className="text-center">
                    <div
                      className={`
                        font-bold text-sm mb-1
                        ${isCompleted ? 'text-burnt-orange' : 'text-gray-500'}
                      `}
                    >
                      {step.label}
                    </div>
                    <div className="text-xs text-gray-500 max-w-[120px]">
                      {step.description}
                    </div>
                  </div>

                  {/* Checkmark para completados */}
                  {isCompleted && !isCurrent && (
                    <div className="mt-2">
                      <CheckCircle className="text-green-600" size={20} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline Vertical (Mobile) */}
      <div className="md:hidden space-y-4">
        {timelineSteps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <div key={step.id} className="flex gap-4">
              {/* Línea vertical y círculo */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-16 h-16 rounded-full flex items-center justify-center transition-all
                    ${isCompleted
                      ? 'bg-burnt-orange text-white'
                      : 'bg-gray-200 text-gray-400'
                    }
                    ${isCurrent ? 'ring-4 ring-burnt-orange/30 animate-pulse' : ''}
                  `}
                >
                  <Icon size={24} strokeWidth={2.5} />
                </div>
                {index < timelineSteps.length - 1 && (
                  <div
                    className={`w-1 flex-1 min-h-[40px] ${
                      isCompleted ? 'bg-burnt-orange' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>

              {/* Contenido */}
              <div className="flex-1 pb-8">
                <div
                  className={`
                    font-bold text-base mb-1
                    ${isCompleted ? 'text-burnt-orange' : 'text-gray-500'}
                  `}
                >
                  {step.label}
                </div>
                <div className="text-sm text-gray-600">
                  {step.description}
                </div>
                {isCompleted && !isCurrent && (
                  <div className="mt-2 flex items-center gap-1 text-green-600 text-sm">
                    <CheckCircle size={16} />
                    <span>Completado</span>
                  </div>
                )}
                {isCurrent && (
                  <div className="mt-2 text-burnt-orange text-sm font-semibold">
                    En proceso...
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
