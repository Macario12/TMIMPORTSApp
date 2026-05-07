import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = `
🔔 *NUEVO MENSAJE DE CONTACTO*

👤 *Nombre:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Teléfono:* ${formData.phone}
📋 *Asunto:* ${formData.subject}

💬 *Mensaje:*
${formData.message}
    `.trim();

    const phoneNumber = '50212345678'; // Reemplazar con número real
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-smoke-white min-h-screen py-8 px-5 pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-carbon mb-3">
            Contacta con Nosotros
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            ¿Tienes preguntas sobre importación de vehículos? Nuestro equipo está listo para ayudarte.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-carbon mb-6 flex items-center gap-2">
              <MessageSquare className="text-burnt-orange" size={28} />
              Envíanos un Mensaje
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-semibold mb-2 text-sm text-gray-600">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Juan Pérez"
                  className="w-full p-3.5 border border-gray-300 rounded-lg text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-sm text-gray-600">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="juan@ejemplo.com"
                  className="w-full p-3.5 border border-gray-300 rounded-lg text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-sm text-gray-600">
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+502 1234-5678"
                  className="w-full p-3.5 border border-gray-300 rounded-lg text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-sm text-gray-600">
                  Asunto *
                </label>
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  className="w-full p-3.5 border border-gray-300 rounded-lg text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none"
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="Cotización">Solicitar Cotización</option>
                  <option value="Consulta General">Consulta General</option>
                  <option value="Seguimiento">Seguimiento de Importación</option>
                  <option value="Tarifas Especiales">Tarifas Especiales</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-2 text-sm text-gray-600">
                  Mensaje *
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                  rows="5"
                  className="w-full p-3.5 border border-gray-300 rounded-lg text-base bg-white transition-all focus:border-burnt-orange focus:shadow-[0_0_8px_rgba(255,107,0,0.2)] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-burnt-orange text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <Send size={20} />
                Enviar Mensaje por WhatsApp
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-carbon mb-4">
                Información de Contacto
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-burnt-orange p-3 rounded-lg">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-carbon mb-1">Teléfono</h4>
                    <p className="text-gray-600 text-sm">+502 1234-5678</p>
                    <p className="text-gray-600 text-sm">+502 8765-4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-burnt-orange p-3 rounded-lg">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-carbon mb-1">Email</h4>
                    <p className="text-gray-600 text-sm">info@tmimports.com</p>
                    <p className="text-gray-600 text-sm">ventas@tmimports.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-burnt-orange p-3 rounded-lg">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-carbon mb-1">Ubicación</h4>
                    <p className="text-gray-600 text-sm">
                      Zona 10, Ciudad de Guatemala<br />
                      Guatemala, C.A.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-burnt-orange p-3 rounded-lg">
                    <Clock className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-carbon mb-1">Horario</h4>
                    <p className="text-gray-600 text-sm">
                      Lunes - Viernes: 8:00 AM - 6:00 PM<br />
                      Sábados: 9:00 AM - 1:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border-2 border-green-200">
              <h3 className="text-xl font-bold text-carbon mb-3 flex items-center gap-2">
                <MessageSquare className="text-green-600" size={24} />
                WhatsApp Directo
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                ¿Necesitas respuesta inmediata? Contáctanos por WhatsApp
              </p>
              <a
                href="https://wa.me/50212345678"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 text-white py-3 rounded-lg font-bold text-center hover:bg-green-700 transition-colors"
              >
                Abrir WhatsApp
              </a>
            </div>

            {/* FAQ Quick Links */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-carbon mb-4">
                Preguntas Frecuentes
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-burnt-orange font-bold">•</span>
                  <span className="text-gray-600">¿Cuánto tiempo tarda una importación?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-burnt-orange font-bold">•</span>
                  <span className="text-gray-600">¿Qué documentos necesito?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-burnt-orange font-bold">•</span>
                  <span className="text-gray-600">¿Ofrecen financiamiento?</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-burnt-orange font-bold">•</span>
                  <span className="text-gray-600">¿Puedo rastrear mi vehículo?</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
