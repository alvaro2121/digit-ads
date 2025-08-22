import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Privacidad - Digit Ads',
  description: 'Política de privacidad y términos de uso de Digit Ads. Información sobre cómo recopilamos, usamos y protegemos tu información personal.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-dark-950">
      <div className="container py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Política de <span className="gradient-text">Privacidad</span>
            </h1>
            <p className="text-xl text-dark-300">
              Última actualización: {new Date().toLocaleDateString('es-MX')}
            </p>
          </div>

          {/* Contenido */}
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="bg-dark-900 rounded-xl p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Información que recopilamos</h2>
                <p className="text-dark-300 mb-4">
                  Recopilamos información que nos proporcionas directamente, como cuando:
                </p>
                <ul className="text-dark-300 space-y-2 ml-6">
                  <li>• Te registras en nuestro sitio web</li>
                  <li>• Nos contactas a través de formularios</li>
                  <li>• Utilizas nuestra calculadora de ROI</li>
                  <li>• Te suscribes a nuestro boletín</li>
                  <li>• Solicitas una consulta o propuesta</li>
                </ul>
                <p className="text-dark-300 mt-4">
                  Esta información puede incluir tu nombre, dirección de correo electrónico, 
                  nombre de la empresa, número de teléfono y cualquier otra información 
                  que elijas proporcionar.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Cómo usamos tu información</h2>
                <p className="text-dark-300 mb-4">
                  Utilizamos la información que recopilamos para:
                </p>
                <ul className="text-dark-300 space-y-2 ml-6">
                  <li>• Proporcionar y mejorar nuestros servicios</li>
                  <li>• Responder a tus consultas y solicitudes</li>
                  <li>• Enviar información sobre nuestros servicios</li>
                  <li>• Personalizar tu experiencia en nuestro sitio web</li>
                  <li>• Cumplir con obligaciones legales</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Compartir tu información</h2>
                <p className="text-dark-300">
                  No vendemos, alquilamos ni compartimos tu información personal con terceros, 
                  excepto en las siguientes circunstancias:
                </p>
                <ul className="text-dark-300 space-y-2 ml-6 mt-4">
                  <li>• Con tu consentimiento explícito</li>
                  <li>• Para cumplir con obligaciones legales</li>
                  <li>• Con proveedores de servicios que nos ayudan a operar nuestro negocio</li>
                  <li>• Para proteger nuestros derechos y seguridad</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Seguridad de la información</h2>
                <p className="text-dark-300">
                  Implementamos medidas de seguridad técnicas y organizativas apropiadas 
                  para proteger tu información personal contra acceso no autorizado, 
                  alteración, divulgación o destrucción.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Cookies y tecnologías de seguimiento</h2>
                <p className="text-dark-300 mb-4">
                  Utilizamos cookies y tecnologías similares para:
                </p>
                <ul className="text-dark-300 space-y-2 ml-6">
                  <li>• Mejorar la funcionalidad de nuestro sitio web</li>
                  <li>• Analizar el tráfico y uso del sitio</li>
                  <li>• Personalizar el contenido y publicidad</li>
                  <li>• Proporcionar funcionalidades sociales</li>
                </ul>
                <p className="text-dark-300 mt-4">
                  Puedes controlar el uso de cookies a través de la configuración de tu navegador.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Tus derechos</h2>
                <p className="text-dark-300 mb-4">
                  Tienes derecho a:
                </p>
                <ul className="text-dark-300 space-y-2 ml-6">
                  <li>• Acceder a tu información personal</li>
                  <li>• Corregir información inexacta</li>
                  <li>• Solicitar la eliminación de tu información</li>
                  <li>• Oponerte al procesamiento de tu información</li>
                  <li>• Retirar tu consentimiento en cualquier momento</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Retención de datos</h2>
                <p className="text-dark-300">
                  Conservamos tu información personal solo durante el tiempo necesario 
                  para cumplir con los propósitos para los que fue recopilada, 
                  o según lo requiera la ley.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Cambios a esta política</h2>
                <p className="text-dark-300">
                  Podemos actualizar esta política de privacidad de vez en cuando. 
                  Te notificaremos cualquier cambio significativo publicando la nueva 
                  política en nuestro sitio web.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Contacto</h2>
                <p className="text-dark-300">
                  Si tienes preguntas sobre esta política de privacidad o sobre cómo 
                  manejamos tu información personal, contáctanos en:
                </p>
                <div className="mt-4 p-4 bg-dark-800 rounded-lg">
                  <p className="text-white font-medium">Digit Ads</p>
                  <p className="text-dark-300">Email: hola@digit-ads.com</p>
                  <p className="text-dark-300">Ciudad de México, México</p>
                </div>
              </section>
            </div>

            {/* CTA de regreso */}
            <div className="text-center mt-12">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
