export default function PDFTemplate({ formData, results, quoteNumber, date, vehicleImages }) {
  return (
    <div className="bg-white p-8 font-sans">
      {/* Encabezado con Logo y Datos de Cotización */}
      <div className="flex justify-between items-start mb-8 pb-6 border-b-4 border-burnt-orange">
        <div>
          <div className="text-5xl font-extrabold italic text-carbon">
            TM <span className="text-burnt-orange">IMPORTS</span>
          </div>
          <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">
            Soluciones Globales en Importación
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-carbon mb-2">COTIZACIÓN</div>
          <div className="text-sm text-gray-600">
            <div><strong>No.:</strong> {quoteNumber}</div>
            <div><strong>Fecha:</strong> {date}</div>
          </div>
        </div>
      </div>

      {/* Información del Cliente y Vehículo */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Bloque Izquierdo: Cliente y Vehículo */}
        <div>
          <div className="bg-gray-50 p-5 rounded-lg mb-4">
            <h3 className="text-sm font-bold uppercase text-carbon mb-3 border-b-2 border-burnt-orange pb-2">
              Datos del Cliente
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold text-gray-600">Nombre:</span>
                <div className="text-carbon">{formData.clientName || 'N/A'}</div>
              </div>
              <div>
                <span className="font-semibold text-gray-600">Teléfono:</span>
                <div className="text-carbon">{formData.clientPhone || 'N/A'}</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-lg">
            <h3 className="text-sm font-bold uppercase text-carbon mb-3 border-b-2 border-burnt-orange pb-2">
              Detalles del Vehículo
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold text-gray-600">Marca/Modelo:</span>
                <div className="text-carbon">
                  {formData.vehicleBrand || 'N/A'} {formData.vehicleModel || ''}
                </div>
              </div>
              <div>
                <span className="font-semibold text-gray-600">Año:</span>
                <div className="text-carbon">{formData.vehicleYear || 'N/A'}</div>
              </div>
              <div>
                <span className="font-semibold text-gray-600">VIN:</span>
                <div className="text-carbon text-xs break-all">{formData.vehicleVIN || 'N/A'}</div>
              </div>
              {formData.auctionLink && (
                <div>
                  <span className="font-semibold text-gray-600">Link Subasta:</span>
                  <a 
                    href={formData.auctionLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-burnt-orange text-xs break-all hover:underline block"
                  >
                    {formData.auctionLink}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bloque Derecho: Resumen Financiero */}
        <div>
          <div className="bg-gray-50 p-5 rounded-lg">
            <h3 className="text-sm font-bold uppercase text-carbon mb-3 border-b-2 border-burnt-orange pb-2">
              Resumen Financiero
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Precio Subasta:</span>
                <span className="font-bold text-carbon">${parseFloat(formData.subastaPrice || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Valor Ref. SAT:</span>
                <span className="font-bold text-carbon">${parseFloat(formData.satPrice || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-gray-600">Costo Grúa:</span>
                <span className="font-bold text-carbon">
                  ${results.grua.toFixed(2)}
                  {formData.gruaCotizar && <span className="text-xs italic"> (A cotizar)</span>}
                </span>
              </div>
              <div className="text-xs text-gray-500 -mt-2">
                {formData.ciudad || 'No especificada'}
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Flete Marítimo:</span>
                <span className="font-bold text-carbon">${results.ship.toFixed(2)}</span>
              </div>
              <div className="text-xs text-gray-500 -mt-2">
                {formData.rutaFlete || 'No especificada'}
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-gray-600">IVA (12%):</span>
                <span className="font-bold text-carbon">${results.iva.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">IPRIMA (20%):</span>
                <span className="font-bold text-carbon">${results.iprima.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Gastos Aduana + Placas:</span>
                <span className="font-bold text-burnt-orange">Q 1,600.00</span>
              </div>
            </div>
          </div>

          {/* Total Destacado */}
          <div className="bg-gradient-to-r from-burnt-orange to-orange-600 text-white p-6 rounded-lg mt-4 text-center shadow-lg">
            <div className="text-xs uppercase font-bold tracking-widest mb-2">
              Inversión Total a Guatemala
            </div>
            <div className="text-4xl font-extrabold text-traffic-yellow">
              Q {results.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Inspección Visual */}
      {vehicleImages && vehicleImages.length > 0 && (
        <div className="mt-8 page-break">
          <h3 className="text-lg font-bold uppercase text-carbon mb-4 border-b-2 border-burnt-orange pb-2">
            Estado Visual del Vehículo
          </h3>
          <p className="text-xs text-gray-600 mb-4 italic">
            Imágenes de la subasta al momento de la inspección
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {vehicleImages.map((image, index) => (
              <div key={image.id} className="border border-gray-200 rounded-md overflow-hidden">
                <img
                  src={image.src}
                  alt={`Vehículo ${index + 1}`}
                  className="w-full h-48 object-cover"
                  style={{ transform: `rotate(${image.rotation}deg)` }}
                />
                <div className="bg-gray-50 p-2">
                  <p className="text-xs text-gray-600">Imagen {index + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer Legal */}
      <div className="border-t-2 border-gray-200 pt-6 mt-8">
        <p className="text-xs text-gray-600 leading-relaxed text-justify mb-6">
          <strong>AVISO LEGAL:</strong> Esta cotización es informativa. Los impuestos se calculan sobre 
          la tabla de valores vigentes de la SAT de Guatemala y no necesariamente sobre el precio de factura. 
          Los gastos fijos incluyen honorarios aduanales (Q1,500) y gestión de placas (Q100). Tarifas de 
          logística basadas en inventarios de 2026. Tipo de cambio sugerido: Q7.85 por $1.00 USD.
        </p>

        {/* Términos y Condiciones */}
        <div className="bg-gray-50 p-4 rounded-md mb-6">
          <p className="text-[7pt] text-gray-700 leading-tight mb-2">
            <strong className="uppercase">TÉRMINOS Y CONDICIONES DE COTIZACIÓN:</strong>
          </p>
          <p className="text-[7pt] text-gray-700 leading-tight mb-1.5">
            <strong>Vigencia:</strong> Esta cotización tiene una validez de 48 horas debido a la volatilidad del mercado de fletes y tipo de cambio.
          </p>
          <p className="text-[7pt] text-gray-700 leading-tight mb-1.5">
            <strong>Cálculo de Impuestos:</strong> Los valores de IVA e IPRIMA son estimaciones basadas en las tablas de valores de la SAT vigentes al 2026. El monto final a pagar puede variar según el criterio del vista aduanal en el momento de la importación.
          </p>
          <p className="text-[7pt] text-gray-700 leading-tight mb-1.5">
            <strong>Gastos No Incluidos:</strong> El total no incluye reparaciones mecánicas, grúas locales dentro de Guatemala (fuera de la ruta puerto-aduana), ni almacenajes extraordinarios causados por retrasos en documentos del cliente.
          </p>
          <p className="text-[7pt] text-gray-700 leading-tight">
            <strong>Responsabilidad:</strong> TM Imports actúa como gestor logístico. No nos hacemos responsables por daños preexistentes en el vehículo detallados en el reporte de subasta original.
          </p>
          <p className="text-[7pt] text-gray-700 leading-tight mt-1.5">
            <strong>Estado del Vehículo:</strong> Las imágenes incluidas en este reporte corresponden al estado del vehículo en el momento de la subasta. TM Imports no se hace responsable por cambios en la condición del vehículo durante el tránsito o custodia en recintos aduanales ajenos a nuestra operación directa.
          </p>
        </div>

        {/* Firma y Contacto */}
        <div className="grid grid-cols-2 gap-8 mt-8">
          <div>
            <div className="border-t-2 border-gray-400 pt-2 mt-12">
              <p className="text-xs text-center font-semibold text-gray-700">Firma de Aceptación del Cliente</p>
            </div>
          </div>
          <div className="text-xs text-gray-700">
            <p className="font-bold text-carbon mb-2">Contacto TM Imports:</p>
            <p>📧 Email: contacto@tmimports.com</p>
            <p>📱 WhatsApp: +502 1234-5678</p>
            <p>🌐 Web: www.tmimports.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
