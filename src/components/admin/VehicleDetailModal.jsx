import { useState, useRef } from 'react';
import { X, Car, User, Phone, DollarSign, Calendar, Package, Edit2, Gavel, Truck, Ship, Anchor, FileCheck, CheckCircle, Clock, MapPin, Camera, Download } from 'lucide-react';
import VehicleEditor from './VehicleEditor';
import TrackingPDFTemplate from './TrackingPDFTemplate';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { createRoot } from 'react-dom/client';

const timelineSteps = [
  {
    id: 'auctioned',
    label: 'Subastado',
    icon: Gavel,
    description: 'Vehículo adquirido en subasta',
    color: 'blue'
  },
  {
    id: 'pickup',
    label: 'Recolección por Grúa',
    icon: Truck,
    description: 'En camino al puerto',
    color: 'purple'
  },
  {
    id: 'port_usa',
    label: 'En Puerto (EE.UU.)',
    icon: Anchor,
    description: 'Esperando embarque',
    color: 'cyan'
  },
  {
    id: 'transit',
    label: 'Tránsito Marítimo',
    icon: Ship,
    description: 'En ruta a Guatemala',
    color: 'yellow'
  },
  {
    id: 'customs',
    label: 'En Aduana (Guatemala)',
    icon: FileCheck,
    description: 'Proceso de nacionalización',
    color: 'orange'
  },
  {
    id: 'ready',
    label: 'Listo para Entrega',
    icon: CheckCircle,
    description: 'Disponible para recoger',
    color: 'green'
  }
];

export default function VehicleDetailModal({ vehicle, onClose, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const contentRef = useRef(null);

  if (!vehicle) return null;

  const currentStepIndex = timelineSteps.findIndex(step => step.id === vehicle.currentStatus);
  const currentStep = timelineSteps[currentStepIndex] || timelineSteps[0];

  const totalCosts = vehicle.costs
    ? Object.values(vehicle.costs).reduce((sum, cost) => sum + (parseFloat(cost) || 0), 0)
    : 0;

  // Genera el PDF usando el template completo (fuera del DOM visible)
  const generatePDF = async () => {
    setCapturing(true);
    try {
      const container = document.createElement('div');
      container.style.cssText = 'position:absolute;left:-9999px;top:0;background:white;';
      document.body.appendChild(container);

      const root = createRoot(container);
      await new Promise(resolve => {
        root.render(<TrackingPDFTemplate vehicle={vehicle} />);
        setTimeout(resolve, 300);
      });

      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: 794,
        windowWidth: 794
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const imgH = (imgProps.height * pdfW) / imgProps.width;

      let heightLeft = imgH;
      let position = 0;
      pdf.addImage(imgData, 'PNG', 0, position, pdfW, imgH);
      heightLeft -= pdfH;
      while (heightLeft > 0) {
        position = heightLeft - imgH;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfW, imgH);
        heightLeft -= pdfH;
      }

      pdf.save(`Tracking_${vehicle.brand}_${vehicle.model}_${vehicle.year}.pdf`);

      root.unmount();
      document.body.removeChild(container);
    } catch (e) {
      console.error('Error generando PDF:', e);
      alert('Error al generar el PDF');
    } finally {
      setCapturing(false);
    }
  };

  // Genera PDF, lo descarga y abre WhatsApp con mensaje
  const captureAndShareWhatsApp = async () => {
    setCapturing(true);
    try {
      const container = document.createElement('div');
      container.style.cssText = 'position:absolute;left:-9999px;top:0;background:white;';
      document.body.appendChild(container);

      const root = createRoot(container);
      await new Promise(resolve => {
        root.render(<TrackingPDFTemplate vehicle={vehicle} />);
        setTimeout(resolve, 300);
      });

      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: 794,
        windowWidth: 794
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const imgH = (imgProps.height * pdfW) / imgProps.width;

      let heightLeft = imgH;
      let position = 0;
      pdf.addImage(imgData, 'PNG', 0, position, pdfW, imgH);
      heightLeft -= pdfH;
      while (heightLeft > 0) {
        position = heightLeft - imgH;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfW, imgH);
        heightLeft -= pdfH;
      }

      pdf.save(`Tracking_${vehicle.brand}_${vehicle.model}_${vehicle.year}.pdf`);

      root.unmount();
      document.body.removeChild(container);

      // Abrir WhatsApp con mensaje
      const mensaje = `🚗 *ACTUALIZACIÓN DE TU VEHÍCULO*

*${vehicle.brand} ${vehicle.model} ${vehicle.year}*
VIN: ${vehicle.vin || 'N/A'}

📍 *Estado Actual:* ${currentStep.label}
📝 ${currentStep.description}
${vehicle.lastUpdate ? `\n🕐 Última actualización: ${new Date(vehicle.lastUpdate).toLocaleDateString('es-GT', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}` : ''}

_Te adjunto el PDF con el detalle completo del proceso._

*TM Imports* 🚀`;

      const phone = vehicle.clientPhone?.replace(/\D/g, '') || '';
      setTimeout(() => window.open(`https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`, '_blank'), 500);
    } catch (e) {
      console.error('Error:', e);
      alert('Error al generar el PDF');
    } finally {
      setCapturing(false);
    }
  };

  if (isEditing) {
    return (
      <VehicleEditor
        vehicle={vehicle}
        onClose={() => setIsEditing(false)}
        onUpdate={(updatedVehicle) => {
          setIsEditing(false);
          onUpdate(updatedVehicle);
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-2xl animate-scaleIn my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-gray-200 bg-gradient-to-r from-carbon to-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-burnt-orange rounded-lg flex items-center justify-center">
              <Car className="text-white" size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">
                {vehicle.brand} {vehicle.model} {vehicle.year}
              </h2>
              <p className="text-gray-300 text-sm font-semibold">
                VIN: {vehicle.vin || 'N/A'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-colors"
            >
              <Edit2 size={18} strokeWidth={2.5} />
              Editar
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={24} className="text-white" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div ref={contentRef} className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Información del Vehículo y Cliente */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Imagen del Vehículo */}
            <div>
              {vehicle.imageUrl ? (
                <img
                  src={vehicle.imageUrl}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  className="w-full h-64 object-cover rounded-xl border-2 border-gray-200"
                />
              ) : (
                <div className="w-full h-64 bg-gray-100 rounded-xl border-2 border-gray-200 flex items-center justify-center">
                  <Car className="text-gray-400" size={64} />
                </div>
              )}
            </div>

            {/* Información del Cliente */}
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <h3 className="text-lg font-black text-carbon mb-3 flex items-center gap-2">
                  <User size={20} className="text-burnt-orange" strokeWidth={2.5} />
                  Información del Cliente
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Nombre</p>
                    <p className="text-base font-bold text-carbon">{vehicle.clientName}</p>
                  </div>
                  {vehicle.clientPhone && (
                    <div>
                      <p className="text-xs text-gray-600 font-bold uppercase">Teléfono</p>
                      <p className="text-base font-bold text-carbon flex items-center gap-2">
                        <Phone size={16} className="text-burnt-orange" />
                        {vehicle.clientPhone}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Detalles del Vehículo */}
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <h3 className="text-lg font-black text-carbon mb-3 flex items-center gap-2">
                  <Package size={20} className="text-burnt-orange" strokeWidth={2.5} />
                  Detalles del Vehículo
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">VIN</p>
                    <p className="text-sm font-mono font-bold text-carbon">{vehicle.vin || 'N/A'}</p>
                  </div>
                  {vehicle.lotNumber && (
                    <div>
                      <p className="text-xs text-gray-600 font-bold uppercase">Lote</p>
                      <p className="text-sm font-mono font-bold text-carbon">{vehicle.lotNumber}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Marca</p>
                    <p className="text-sm font-bold text-carbon">{vehicle.brand}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Modelo</p>
                    <p className="text-sm font-bold text-carbon">{vehicle.model}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Año</p>
                    <p className="text-sm font-bold text-carbon">{vehicle.year}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Creado</p>
                    <p className="text-sm font-bold text-carbon">
                      {new Date(vehicle.createdAt).toLocaleDateString('es-GT')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Estado Actual */}
          <div className="bg-gradient-to-r from-burnt-orange/10 to-orange-50 rounded-xl p-6 border-2 border-burnt-orange/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-burnt-orange rounded-full flex items-center justify-center animate-pulse">
                  {(() => {
                    const Icon = currentStep.icon;
                    return <Icon className="text-white" size={32} strokeWidth={2.5} />;
                  })()}
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-bold uppercase">Estado Actual</p>
                  <p className="text-2xl font-black text-burnt-orange">{currentStep.label}</p>
                  <p className="text-sm text-gray-600 font-semibold">{currentStep.description}</p>
                </div>
              </div>
              {vehicle.lastUpdate && (
                <div className="text-right">
                  <p className="text-xs text-gray-600 font-bold uppercase flex items-center gap-1 justify-end">
                    <Clock size={14} />
                    Última Actualización
                  </p>
                  <p className="text-sm font-bold text-carbon">
                    {new Date(vehicle.lastUpdate).toLocaleDateString('es-GT', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Línea de Tiempo */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-black text-carbon mb-6 flex items-center gap-2">
              <MapPin size={24} className="text-burnt-orange" strokeWidth={2.5} />
              Línea de Tiempo del Proceso
            </h3>

            {/* Timeline Horizontal (Desktop) */}
            <div className="hidden md:block">
              <div className="relative">
                {/* Línea de progreso */}
                <div className="absolute top-12 left-0 right-0 h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-burnt-orange to-orange-500 rounded-full transition-all duration-1000 ease-out"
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
                            w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-all duration-500 border-4
                            ${isCompleted
                              ? 'bg-burnt-orange text-white border-burnt-orange shadow-xl scale-110'
                              : 'bg-white text-gray-400 border-gray-300'
                            }
                            ${isCurrent ? 'ring-4 ring-burnt-orange/30 animate-pulse' : ''}
                          `}
                        >
                          <Icon size={36} strokeWidth={2.5} />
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
                            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                              <CheckCircle className="text-white" size={16} strokeWidth={3} />
                            </div>
                          </div>
                        )}

                        {/* Badge "En Proceso" */}
                        {isCurrent && (
                          <div className="mt-2">
                            <span className="px-2 py-1 bg-burnt-orange text-white text-xs font-bold rounded-full">
                              En Proceso
                            </span>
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
                          w-16 h-16 rounded-full flex items-center justify-center transition-all border-4
                          ${isCompleted
                            ? 'bg-burnt-orange text-white border-burnt-orange'
                            : 'bg-white text-gray-400 border-gray-300'
                          }
                          ${isCurrent ? 'ring-4 ring-burnt-orange/30 animate-pulse' : ''}
                        `}
                      >
                        <Icon size={28} strokeWidth={2.5} />
                      </div>
                      {index < timelineSteps.length - 1 && (
                        <div
                          className={`w-1 flex-1 min-h-[60px] ${
                            isCompleted ? 'bg-burnt-orange' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>

                    {/* Contenido */}
                    <div className="flex-1 pb-6">
                      <div
                        className={`
                          font-bold text-base mb-1
                          ${isCompleted ? 'text-burnt-orange' : 'text-gray-500'}
                        `}
                      >
                        {step.label}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {step.description}
                      </div>
                      {isCompleted && !isCurrent && (
                        <div className="flex items-center gap-1 text-green-600 text-sm font-bold">
                          <CheckCircle size={16} />
                          <span>Completado</span>
                        </div>
                      )}
                      {isCurrent && (
                        <span className="inline-block px-2 py-1 bg-burnt-orange text-white text-xs font-bold rounded-full">
                          En Proceso
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Costos Detallados */}
          {vehicle.costs && (
            <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
              <h3 className="text-xl font-black text-carbon mb-4 flex items-center gap-2">
                <DollarSign size={24} className="text-burnt-orange" strokeWidth={2.5} />
                Desglose de Costos
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {vehicle.costs.auction > 0 && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-bold text-gray-700">💰 Precio de Subasta</span>
                    <span className="text-base font-black text-carbon">${vehicle.costs.auction.toFixed(2)}</span>
                  </div>
                )}
                {vehicle.costs.pickup > 0 && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-bold text-gray-700">🚛 Costo de Grúa</span>
                    <span className="text-base font-black text-carbon">${vehicle.costs.pickup.toFixed(2)}</span>
                  </div>
                )}
                {vehicle.costs.portUSA > 0 && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-bold text-gray-700">🏭 Puerto USA</span>
                    <span className="text-base font-black text-carbon">${vehicle.costs.portUSA.toFixed(2)}</span>
                  </div>
                )}
                {vehicle.costs.transit > 0 && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-bold text-gray-700">🚢 Flete Marítimo</span>
                    <span className="text-base font-black text-carbon">${vehicle.costs.transit.toFixed(2)}</span>
                  </div>
                )}
                {vehicle.costs.customs > 0 && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-bold text-gray-700">📋 Aduana</span>
                    <span className="text-base font-black text-carbon">${vehicle.costs.customs.toFixed(2)}</span>
                  </div>
                )}
                {vehicle.costs.other > 0 && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-bold text-gray-700">📦 Otros Gastos</span>
                    <span className="text-base font-black text-carbon">${vehicle.costs.other.toFixed(2)}</span>
                  </div>
                )}
              </div>
              <div className="mt-4 p-4 bg-gradient-to-r from-burnt-orange to-orange-500 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-white font-black text-lg uppercase">Total Invertido</span>
                  <span className="text-white font-black text-3xl">${totalCosts.toFixed(2)} USD</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-between items-center gap-3 p-6 border-t-2 border-gray-200 bg-gray-50">
          {/* Botones de captura */}
          <div className="flex gap-2">
            <button
              onClick={generatePDF}
              disabled={capturing}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-700 text-white rounded-lg font-bold hover:bg-gray-800 transition-colors disabled:opacity-50"
              title="Descargar PDF del tracking"
            >
              <Download size={18} strokeWidth={2.5} />
              {capturing ? 'Generando...' : 'Descargar PDF'}
            </button>
            <button
              onClick={captureAndShareWhatsApp}
              disabled={capturing}
              className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors disabled:opacity-50 shadow-lg shadow-green-600/30"
              title="Descargar imagen y enviar por WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              {capturing ? 'Generando...' : 'Enviar por WhatsApp'}
            </button>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-carbon rounded-lg font-bold hover:bg-gray-300 transition-colors"
            >
              Cerrar
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-bold hover:bg-burnt-orange/90 transition-colors shadow-lg shadow-burnt-orange/30"
            >
              <Edit2 size={18} strokeWidth={2.5} />
              Editar Vehículo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
