'use client';

import React from 'react';
import { Card } from './ui/Card';
import { SERVICES } from '../lib/data';

export function Services() {
  return (
    <section className="py-20 bg-dark-900">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Nuestros <span className="gradient-text">Servicios</span>
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Soluciones integrales de marketing digital diseñadas para maximizar 
            tu retorno de inversión y alcanzar tus objetivos de negocio.
          </p>
        </div>
        
        {/* Grid de servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <Card
              key={service.id}
              variant="glass"
              className="text-center group"
            >
              {/* Icono */}
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              {/* Título */}
              <h3 className="text-xl font-bold mb-4 text-white">
                {service.title}
              </h3>
              
              {/* Descripción */}
              <p className="text-dark-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              {/* Beneficios */}
              <ul className="space-y-2 text-left">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-dark-200">
                    <svg
                      className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        
        {/* CTA adicional */}
        <div className="text-center mt-16">
          <p className="text-dark-300 mb-6">
            ¿No encuentras lo que buscas? Contáctanos para una consulta personalizada.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors duration-200 font-medium"
          >
            Hablar con un experto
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
