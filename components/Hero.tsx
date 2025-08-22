'use client';

import React from 'react';
import { Button } from './ui/Button';

export function Hero() {
  const scrollToCalculator = () => {
    const calculator = document.getElementById('roi-calculator');
    if (calculator) {
      calculator.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Partículas de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="particle absolute top-20 left-10"></div>
        <div className="particle absolute top-40 right-20"></div>
        <div className="particle absolute bottom-40 left-20"></div>
        <div className="particle absolute bottom-20 right-10"></div>
        <div className="particle absolute top-1/2 left-1/4"></div>
        <div className="particle absolute top-1/3 right-1/3"></div>
      </div>
      
      {/* Gradiente de fondo */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800"></div>
      
      {/* Contenido principal */}
      <div className="container relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="text-white">Creamos anuncios</span>
            <br />
            <span className="gradient-text">que convierten.</span>
          </h1>
          
          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-dark-300 max-w-3xl mx-auto leading-relaxed">
            Transformamos tu presupuesto publicitario en resultados medibles. 
            Especialistas en video ads, social media marketing y campañas de alto rendimiento 
            que generan ROI real para tu negocio.
          </p>
          
          {/* Botones CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={scrollToCalculator}
              className="w-full sm:w-auto"
            >
              Proyecta tu ROI gratis
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToContact}
              className="w-full sm:w-auto"
            >
              Trabaja con nosotros
            </Button>
          </div>
          
          {/* Métricas de confianza */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                500+
              </div>
              <div className="text-dark-300">Campañas exitosas</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                4.2×
              </div>
              <div className="text-dark-300">ROAS promedio</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                98%
              </div>
              <div className="text-dark-300">Clientes satisfechos</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
