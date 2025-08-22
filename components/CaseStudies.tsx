'use client';

import React from 'react';
import { Card } from './ui/Card';
import { CASE_STUDIES } from '../lib/data';
import { formatCurrency, formatPercentage } from '../lib/format';

export function CaseStudies() {
  return (
    <section className="py-20 bg-dark-950">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Casos de <span className="gradient-text">Éxito</span>
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Resultados reales que hablan por sí mismos. Descubre cómo hemos 
            transformado el marketing digital de nuestros clientes.
          </p>
        </div>
        
        {/* Grid de casos de éxito */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((caseStudy) => (
            <Card
              key={caseStudy.id}
              variant="glass"
              className="group"
            >
              {/* Imagen de fondo */}
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden bg-gradient-to-br from-primary-900/20 to-primary-600/20">
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {caseStudy.company}
                  </h3>
                  <p className="text-sm text-primary-200">
                    {caseStudy.industry}
                  </p>
                </div>
              </div>
              
              {/* Desafío y solución */}
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold text-white mb-2">Desafío</h4>
                  <p className="text-sm text-dark-300 leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-white mb-2">Solución</h4>
                  <p className="text-sm text-dark-300 leading-relaxed">
                    {caseStudy.solution}
                  </p>
                </div>
              </div>
              
              {/* Métricas antes/después */}
              <div className="space-y-4">
                <h4 className="font-semibold text-white text-center">Resultados</h4>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  {/* ROAS */}
                  <div>
                    <div className="text-xs text-dark-400 mb-1">ROAS</div>
                    <div className="text-lg font-bold text-white">
                      {caseStudy.metrics.before.roas.toFixed(1)}×
                    </div>
                    <div className="text-sm text-primary-400 font-semibold">
                      → {caseStudy.metrics.after.roas.toFixed(1)}×
                    </div>
                  </div>
                  
                  {/* CPA */}
                  <div>
                    <div className="text-xs text-dark-400 mb-1">CPA</div>
                    <div className="text-lg font-bold text-white">
                      {formatCurrency(caseStudy.metrics.before.cpa)}
                    </div>
                    <div className="text-sm text-primary-400 font-semibold">
                      → {formatCurrency(caseStudy.metrics.after.cpa)}
                    </div>
                  </div>
                  
                  {/* Tasa de conversión */}
                  <div>
                    <div className="text-xs text-dark-400 mb-1">Conv.</div>
                    <div className="text-lg font-bold text-white">
                      {formatPercentage(caseStudy.metrics.before.conversionRate)}
                    </div>
                    <div className="text-sm text-primary-400 font-semibold">
                      → {formatPercentage(caseStudy.metrics.after.conversionRate)}
                    </div>
                  </div>
                </div>
                
                {/* Mejora porcentual */}
                <div className="text-center pt-2">
                  <div className="inline-flex items-center gap-1 px-3 py-1 bg-primary-500/20 text-primary-400 text-sm font-medium rounded-full">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L12 7z"
                        clipRule="evenodd"
                      />
                    </svg>
                    +{Math.round(((caseStudy.metrics.after.roas - caseStudy.metrics.before.roas) / caseStudy.metrics.before.roas) * 100)}% ROAS
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-dark-300 mb-6">
            ¿Quieres ser nuestro próximo caso de éxito?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Comenzar ahora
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
