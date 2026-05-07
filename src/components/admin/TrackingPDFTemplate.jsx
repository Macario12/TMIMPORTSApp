import { Gavel, Truck, Anchor, Ship, FileCheck, CheckCircle } from 'lucide-react';

const timelineSteps = [
  { id: 'auctioned', label: 'Subastado', icon: Gavel, description: 'Vehículo adquirido en subasta' },
  { id: 'pickup', label: 'Recolección por Grúa', icon: Truck, description: 'En camino al puerto' },
  { id: 'port_usa', label: 'En Puerto (EE.UU.)', icon: Anchor, description: 'Esperando embarque' },
  { id: 'transit', label: 'Tránsito Marítimo', icon: Ship, description: 'En ruta a Guatemala' },
  { id: 'customs', label: 'En Aduana (Guatemala)', icon: FileCheck, description: 'Proceso de nacionalización' },
  { id: 'ready', label: 'Listo para Entrega', icon: CheckCircle, description: 'Disponible para recoger' }
];

export default function TrackingPDFTemplate({ vehicle }) {
  const currentStepIndex = timelineSteps.findIndex(s => s.id === vehicle.currentStatus);
  const currentStep = timelineSteps[currentStepIndex] || timelineSteps[0];
  const totalCosts = vehicle.costs
    ? Object.values(vehicle.costs).reduce((sum, c) => sum + (parseFloat(c) || 0), 0)
    : 0;

  const progressPct = currentStepIndex >= 0
    ? (currentStepIndex / (timelineSteps.length - 1)) * 100
    : 0;

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      background: '#fff',
      width: '794px',
      padding: '40px',
      color: '#1a1a1a',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #333 100%)',
        borderRadius: '12px',
        padding: '24px 28px',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            background: '#f97316',
            borderRadius: '10px',
            width: '48px', height: '48px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px'
          }}>🚗</div>
          <div>
            <div style={{ color: '#fff', fontSize: '22px', fontWeight: '900' }}>
              {vehicle.brand} {vehicle.model} {vehicle.year}
            </div>
            <div style={{ color: '#aaa', fontSize: '13px', marginTop: '2px' }}>
              VIN: {vehicle.vin || 'N/A'}  {vehicle.lotNumber ? `· Lote: ${vehicle.lotNumber}` : ''}
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: '#f97316', fontWeight: '900', fontSize: '18px' }}>TM IMPORTS</div>
          <div style={{ color: '#aaa', fontSize: '11px' }}>Import Solutions</div>
          <div style={{ color: '#aaa', fontSize: '11px', marginTop: '4px' }}>
            {new Date().toLocaleDateString('es-GT', { day: '2-digit', month: 'long', year: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
        {/* Imagen */}
        {vehicle.imageUrl && (
          <div style={{ flex: '0 0 260px' }}>
            <img
              src={vehicle.imageUrl}
              alt="vehicle"
              style={{ width: '260px', height: '180px', objectFit: 'cover', borderRadius: '10px', border: '2px solid #e5e7eb' }}
              crossOrigin="anonymous"
            />
          </div>
        )}

        {/* Cliente + Detalles */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Cliente */}
          <div style={{ background: '#f9fafb', borderRadius: '10px', padding: '16px', border: '2px solid #e5e7eb' }}>
            <div style={{ fontWeight: '900', fontSize: '14px', marginBottom: '10px', color: '#f97316' }}>
              👤 Información del Cliente
            </div>
            <div style={{ fontSize: '13px', marginBottom: '4px' }}>
              <span style={{ color: '#6b7280', fontWeight: '700', textTransform: 'uppercase', fontSize: '10px' }}>NOMBRE</span>
              <div style={{ fontWeight: '800', fontSize: '15px' }}>{vehicle.clientName}</div>
            </div>
            {vehicle.clientPhone && (
              <div style={{ fontSize: '13px', marginTop: '8px' }}>
                <span style={{ color: '#6b7280', fontWeight: '700', textTransform: 'uppercase', fontSize: '10px' }}>TELÉFONO</span>
                <div style={{ fontWeight: '800', fontSize: '15px' }}>📞 {vehicle.clientPhone}</div>
              </div>
            )}
          </div>

          {/* Detalles vehículo */}
          <div style={{ background: '#f9fafb', borderRadius: '10px', padding: '16px', border: '2px solid #e5e7eb' }}>
            <div style={{ fontWeight: '900', fontSize: '14px', marginBottom: '10px', color: '#f97316' }}>
              📦 Detalles del Vehículo
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
              {[
                ['MARCA', vehicle.brand],
                ['MODELO', vehicle.model],
                ['AÑO', vehicle.year],
                ['VIN', vehicle.vin || 'N/A'],
                vehicle.lotNumber ? ['LOTE', vehicle.lotNumber] : null,
                ['CREADO', new Date(vehicle.createdAt).toLocaleDateString('es-GT')]
              ].filter(Boolean).map(([label, val]) => (
                <div key={label}>
                  <div style={{ color: '#6b7280', fontWeight: '700', textTransform: 'uppercase', fontSize: '10px' }}>{label}</div>
                  <div style={{ fontWeight: '800', fontFamily: label === 'VIN' || label === 'LOTE' ? 'monospace' : 'inherit' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Estado actual */}
      <div style={{
        background: 'linear-gradient(135deg, #fff7ed, #ffedd5)',
        border: '2px solid #fed7aa',
        borderRadius: '12px',
        padding: '20px 24px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            background: '#f97316', borderRadius: '50%',
            width: '56px', height: '56px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '26px'
          }}>
            {['🔨','🚛','⚓','🚢','📋','✅'][currentStepIndex] || '🔨'}
          </div>
          <div>
            <div style={{ fontSize: '11px', color: '#9a3412', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
              ESTADO ACTUAL
            </div>
            <div style={{ fontSize: '22px', fontWeight: '900', color: '#f97316' }}>{currentStep.label}</div>
            <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>{currentStep.description}</div>
          </div>
        </div>
        {vehicle.lastUpdate && (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '10px', color: '#9a3412', fontWeight: '700', textTransform: 'uppercase' }}>ÚLTIMA ACTUALIZACIÓN</div>
            <div style={{ fontSize: '13px', fontWeight: '800', color: '#1a1a1a' }}>
              {new Date(vehicle.lastUpdate).toLocaleDateString('es-GT', {
                day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
              })}
            </div>
          </div>
        )}
      </div>

      {/* Línea de tiempo */}
      <div style={{ background: '#fff', border: '2px solid #e5e7eb', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <div style={{ fontWeight: '900', fontSize: '16px', marginBottom: '20px', color: '#1a1a1a' }}>
          📍 Línea de Tiempo del Proceso
        </div>

        {/* Barra de progreso */}
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <div style={{ height: '8px', background: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #f97316, #fb923c)',
              borderRadius: '4px'
            }} />
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {timelineSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const emojis = ['🔨','🚛','⚓','🚢','📋','✅'];

            return (
              <div key={step.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '15%' }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '50%',
                  background: isCompleted ? '#f97316' : '#f3f4f6',
                  border: `3px solid ${isCompleted ? '#f97316' : '#d1d5db'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '22px',
                  boxShadow: isCurrent ? '0 0 0 4px rgba(249,115,22,0.25)' : 'none',
                  marginBottom: '8px'
                }}>
                  {emojis[index]}
                </div>
                <div style={{
                  fontSize: '10px', fontWeight: '800', textAlign: 'center',
                  color: isCompleted ? '#f97316' : '#9ca3af',
                  lineHeight: '1.3'
                }}>
                  {step.label}
                </div>
                {isCurrent && (
                  <div style={{
                    marginTop: '4px', background: '#f97316', color: '#fff',
                    fontSize: '9px', fontWeight: '800', padding: '2px 6px', borderRadius: '10px'
                  }}>
                    EN PROCESO
                  </div>
                )}
                {isCompleted && !isCurrent && (
                  <div style={{ marginTop: '4px', color: '#22c55e', fontSize: '14px' }}>✔</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Costos */}
      {vehicle.costs && totalCosts > 0 && (
        <div style={{ background: '#fff', border: '2px solid #e5e7eb', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
          <div style={{ fontWeight: '900', fontSize: '16px', marginBottom: '16px', color: '#1a1a1a' }}>
            💰 Desglose de Costos
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            {[
              ['💰 Precio de Subasta', vehicle.costs.auction],
              ['🚛 Costo de Grúa', vehicle.costs.pickup],
              ['🏭 Puerto USA', vehicle.costs.portUSA],
              ['🚢 Flete Marítimo', vehicle.costs.transit],
              ['📋 Aduana', vehicle.costs.customs],
              ['📦 Otros Gastos', vehicle.costs.other]
            ].filter(([, v]) => v > 0).map(([label, val]) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: '#f9fafb', borderRadius: '8px', padding: '10px 14px'
              }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#374151' }}>{label}</span>
                <span style={{ fontSize: '14px', fontWeight: '900', color: '#1a1a1a' }}>${parseFloat(val).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #f97316, #fb923c)',
            borderRadius: '10px', padding: '16px 20px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ color: '#fff', fontWeight: '900', fontSize: '16px', textTransform: 'uppercase' }}>Total Invertido</span>
            <span style={{ color: '#fff', fontWeight: '900', fontSize: '26px' }}>${totalCosts.toFixed(2)} USD</span>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        borderTop: '2px solid #e5e7eb', paddingTop: '16px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: '600' }}>
          Generado por TM Imports · {new Date().toLocaleDateString('es-GT')}
        </div>
        <div style={{ fontSize: '12px', color: '#f97316', fontWeight: '900' }}>
          TM IMPORTS — Import Solutions
        </div>
      </div>
    </div>
  );
}
