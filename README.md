# TM Imports - Calculadora Premium

Aplicación React moderna para calcular costos de importación de vehículos con integración de WhatsApp y generación de PDFs profesionales.

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en navegador: http://localhost:5173
```

## ✨ Características Principales

- ✅ **Captura completa** de datos del cliente y vehículo
- ✅ **Base de datos de tarifas de grúas** con más de 200 ubicaciones en USA
- ✅ **Base de datos de fletes marítimos** con 12 combinaciones de rutas
- ✅ **Selectores en cascada inteligentes** Estado → Ciudad → Tipo → Ruta
- ✅ **Cálculos en tiempo real** con IVA, IPRIMA y logística completa
- ✅ **Manejo de precios "A Cotizar"** con mensajes especiales
- ✅ **Compartir por WhatsApp** con mensaje profesional detallado
- ✅ **Generar PDF** tipo factura proforma con diseño corporativo
- ✅ **Validación inteligente** de campos requeridos
- ✅ **Diseño responsive** para desktop, tablet y móvil

## 📱 Funcionalidad WhatsApp

El botón de WhatsApp se habilita automáticamente cuando completas:
- Nombre del cliente
- Teléfono/WhatsApp
- Precio de subasta

El mensaje incluye:
- Saludo personalizado
- Detalles del vehículo (Marca, Modelo, Año, VIN)
- Resumen financiero completo
- Total estimado en quetzales
- Llamado a la acción profesional

## 📄 Generación de PDF

Genera documentos profesionales con:
- Número de cotización único
- Fecha de emisión automática
- Datos completos del cliente y vehículo
- Resumen financiero detallado
- Total destacado
- Espacio para firma
- Datos de contacto

## 📦 Dependencias Principales

- **React 18** - Framework UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos utility-first
- **Lucide React** - Iconos modernos
- **jsPDF** - Generación de PDFs
- **html2canvas** - Captura de pantalla para PDF

## 🎨 Paleta de Colores

- **Gris Carbón** (#2D2D2D) - Header
- **Naranja Quemado** (#FF6B00) - Botones y acentos
- **Blanco Humo** (#F5F5F5) - Fondo
- **Amarillo Tráfico** (#FFD700) - Resaltados

## 📁 Estructura del Proyecto

```
tm-imports-calculator/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # Encabezado TM Imports
│   │   ├── CalculatorForm.jsx      # Formulario de entrada
│   │   ├── ResultsPanel.jsx        # Panel de resultados
│   │   ├── PDFTemplate.jsx         # Template para PDF
│   │   ├── ActionButtons.jsx       # Botones WhatsApp y PDF
│   │   └── Disclaimer.jsx          # Aviso legal
│   ├── data/
│   │   └── tarifasGruas.js         # Base de datos de tarifas USA
│   ├── App.jsx                     # Componente principal
│   ├── main.jsx                    # Punto de entrada
│   └── index.css                   # Estilos globales
├── index.html                      # HTML base
├── package.json                    # Dependencias
├── tailwind.config.js              # Configuración Tailwind
└── vite.config.js                  # Configuración Vite
```

## 🧮 Lógica de Cálculo

```
Total = ((Subasta + Grúa + Barco + IVA + IPRIMA) × 7.85) + Q1,600
```

Donde:
- IVA = Valor SAT × 12%
- IPRIMA = Valor SAT × 20%
- Gastos Fijos = Q1,600 (Aduana + Placas)
- Tasa de Cambio = Q7.85

## 🔧 Personalización Rápida

### Cambiar Tasa de Cambio
Edita `src/App.jsx` línea 35:
```javascript
const tasa = 7.85; // Cambiar aquí
```

### Actualizar Datos de Contacto
Edita `src/components/PDFTemplate.jsx` líneas 110-114:
```javascript
<p>📧 Email: contacto@tmimports.com</p>
<p>📱 WhatsApp: +502 1234-5678</p>
<p>🌐 Web: www.tmimports.com</p>
```

Ver `PERSONALIZACION.md` para más opciones.

## 📚 Documentación Completa

- **INICIO_RAPIDO.md** - Guía de inicio en 3 pasos
- **INSTRUCCIONES.md** - Manual de uso detallado
- **EJEMPLO_USO.md** - Casos de uso reales
- **PERSONALIZACION.md** - Guía de personalización
- **COMANDOS_UTILES.md** - Comandos npm y git
- **CHECKLIST_FINAL.md** - Lista de verificación
- **ENTREGA_FINAL.md** - Resumen de entrega

## 🎯 Ejemplo de Uso

```
Cliente: Juan Pérez
Teléfono: +502 5555-1234
Vehículo: Toyota Corolla 2020
VIN: 1HGBH41JXMN109186
Subasta: $5,000
Valor SAT: $6,200
Grúa: Long Beach - $135
Barco: Pequeño (CA a Coalsa) - $1,195

Resultado: Q 65,066.90
```

## 🏗️ Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo

# Producción
npm run build        # Compilar para producción
npm run preview      # Vista previa del build

# Mantenimiento
npm install          # Instalar dependencias
npm update           # Actualizar dependencias
```

## 📱 Compatibilidad

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Navegadores móviles
- ✅ WhatsApp Web y móvil

## 🔐 Seguridad

- No se almacenan datos en servidor
- Todo el procesamiento es local
- No hay llamadas a APIs externas (excepto WhatsApp)
- Los PDFs se generan en el navegador

## 📝 Notas

- Los impuestos se calculan sobre el valor de referencia SAT
- Las tarifas de logística varían según ubicación
- El tipo de cambio es sugerido y puede variar
- Validación automática de campos requeridos

## 🆘 Soporte

**Botón WhatsApp deshabilitado:**  
→ Completa Nombre, Teléfono y Precio de Subasta

**PDF no se genera:**  
→ Verifica que tu navegador permita descargas

**Cálculos no se actualizan:**  
→ Recarga la página (F5)

Ver documentación completa para más ayuda.

## 📄 Licencia

Desarrollado para TM Imports - 2026

---

**¡La aplicación está lista para usar! 🚀**
