import { useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Calculator } from 'lucide-react';
import MaxBidCalculator from '../components/MaxBidCalculator';
import ClientVehicleCard from '../components/ClientVehicleCard';
import AuctionValuesCard from '../components/AuctionValuesCard';
import LogisticsCard from '../components/LogisticsCard';
import ResultsPanel from '../components/ResultsPanel';
import Disclaimer from '../components/Disclaimer';
import PDFTemplate from '../components/PDFTemplate';
import ActionButtons from '../components/ActionButtons';
import ImageUploader from '../components/ImageUploader';

export default function CalculatorPage({ 
  formData, 
  setFormData, 
  handleFormChange,
  vehicleImages, 
  setVehicleImages,
  results,
  saveFavorite
}) {
  const quoteRef = useRef(null);

  const handleChange = (field, value) => {
    if (handleFormChange) {
      handleFormChange(field, value);
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  // Validación para habilitar botón de WhatsApp
  const isWhatsAppEnabled = () => {
    return (
      formData.clientName.trim() !== '' &&
      formData.clientPhone.trim() !== '' &&
      parseFloat(formData.subastaPrice) > 0
    );
  };

  // Validación para habilitar botón de Guardar
  const isSaveEnabled = () => {
    return (
      formData.vehicleBrand.trim() !== '' &&
      formData.vehicleModel.trim() !== '' &&
      formData.vehicleYear.trim() !== '' &&
      parseFloat(formData.subastaPrice) > 0
    );
  };

  // Guardar cotización en favoritos (localStorage → aparece en /quotes)
  const saveQuote = () => {
    if (!isSaveEnabled()) {
      alert('Completa los datos del vehículo para guardar la cotización');
      return;
    }
    saveFavorite();
    alert('✅ Cotización guardada!\n\nPuedes verla en "Cotizaciones" del menú.');
  };

  // Función para compartir por WhatsApp
  const shareViaWhatsApp = () => {
    const subasta = parseFloat(formData.subastaPrice) || 0;
    const grua = parseFloat(formData.grua) || 0;
    const ship = parseFloat(formData.ship) || 0;
    const repairCost = parseFloat(formData.repairCost) || 0;

    const vehiculo = `${formData.vehicleBrand || 'N/A'} ${formData.vehicleModel || ''} ${formData.vehicleYear || ''}`.trim();
    const vin = formData.vehicleVIN || 'Pendiente';
    const ubicacionGrua = formData.ciudad || 'No especificada';
    const rutaFlete = formData.rutaFlete || 'No especificada';
    const tipoVehiculo = formData.tipoVehiculo || 'No especificado';

    let mensaje = `🚗 *COTIZACIÓN TM IMPORTS* 🚗

Hola *${formData.clientName}*, un gusto saludarte. Aquí tienes el resumen de inversión para tu próximo vehículo:

🚘 *Vehículo:* ${vehiculo}
🆔 *VIN:* ${vin}
📦 *Tipo:* ${tipoVehiculo}

💰 *Resumen de Inversión:*

📍 *Logística Terrestre:*
• Ubicación: ${ubicacionGrua}
• Costo Grúa: $${grua.toFixed(2)}${formData.gruaCotizar ? ' (A cotizar)' : ''}

🚢 *Flete Marítimo:*
• Ruta: ${rutaFlete}
• Costo Flete: $${ship.toFixed(2)}

💵 *Costos de Subasta e Impuestos:*
• Subasta: $${subasta.toFixed(2)}
• IVA (12%): $${results.iva.toFixed(2)}
• IPRIMA (20%): $${results.iprima.toFixed(2)}`;

    if (repairCost > 0) {
      mensaje += `\n\n🔧 *Reparaciones Estimadas:*\n• Costo: $${repairCost.toFixed(2)}`;
    }

    mensaje += `\n\n✅ *TOTAL ESTIMADO: Q ${results.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}*

_*Nota:* Sujeto a cambios según tabla SAT 2026. Tasa de cambio: Q7.85 por USD._

¿Te gustaría proceder con la importación? 🚀`;

    const phoneNumber = formData.clientPhone.replace(/\D/g, '');
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappURL, '_blank');
  };

  const generatePDF = async () => {
    const quoteNumber = `TM-${Date.now().toString().slice(-8)}`;
    const date = new Date().toLocaleDateString('es-GT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const pdfElement = document.createElement('div');
    pdfElement.style.position = 'absolute';
    pdfElement.style.left = '-9999px';
    pdfElement.style.width = '210mm';
    pdfElement.style.background = 'white';
    document.body.appendChild(pdfElement);

    const { createRoot } = await import('react-dom/client');
    const root = createRoot(pdfElement);
    
    await new Promise((resolve) => {
      root.render(
        <PDFTemplate 
          formData={formData} 
          results={results} 
          quoteNumber={quoteNumber}
          date={date}
          vehicleImages={vehicleImages}
        />
      );
      setTimeout(resolve, 100);
    });

    const canvas = await html2canvas(pdfElement, { 
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`Cotizacion_TM_Imports_${quoteNumber}.pdf`);

    root.unmount();
    document.body.removeChild(pdfElement);
  };

  return (
    <div className="bg-smoke-white min-h-screen py-6 px-3 sm:px-4 md:px-6 pb-24 md:pb-8">
      <div ref={quoteRef} className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-6 animate-fadeIn">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-burnt-orange p-2.5 sm:p-3 rounded-xl shadow-lg shadow-burnt-orange/30 flex-shrink-0">
              <Calculator className="text-white" size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-carbon leading-none">
                Calculadora de Importación
              </h1>
              <p className="text-gray-600 font-bold mt-1 text-xs sm:text-sm">
                Calcula el costo total de tu vehículo en tiempo real
              </p>
            </div>
          </div>
        </div>

        {/* Layout: en móvil columna única, en desktop 2 columnas */}
        <div className="grid lg:grid-cols-2 gap-5 sm:gap-8">
          {/* Columna Izquierda: Inputs */}
          <div className="space-y-5 sm:space-y-8">
            <ClientVehicleCard formData={formData} handleChange={handleChange} />
            <AuctionValuesCard formData={formData} handleChange={handleChange} />
            <LogisticsCard formData={formData} setFormData={setFormData} />
          </div>

          {/* Columna Derecha: Resultados */}
          <div className="lg:sticky lg:top-8 lg:self-start space-y-5 sm:space-y-8">
            <ResultsPanel results={results} repairCost={parseFloat(formData.repairCost) || 0} />
            <MaxBidCalculator formData={formData} />
          </div>
        </div>

        {/* Secciones Adicionales */}
        <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-8">
          <div className="animate-slideIn" style={{ animationDelay: '0.3s' }}>
            <ImageUploader images={vehicleImages} setImages={setVehicleImages} />
          </div>
          <div className="animate-slideIn" style={{ animationDelay: '0.4s' }}>
            <ActionButtons 
              onWhatsAppClick={shareViaWhatsApp}
              onPDFClick={generatePDF}
              onSaveQuote={saveQuote}
              isWhatsAppEnabled={isWhatsAppEnabled()}
              isSaveEnabled={isSaveEnabled()}
            />
          </div>
          <div className="animate-slideIn" style={{ animationDelay: '0.5s' }}>
            <Disclaimer />
          </div>
        </div>
      </div>
    </div>
  );
}
