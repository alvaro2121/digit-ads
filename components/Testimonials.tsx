'use client';

import React from 'react';
import { Card } from './ui/Card';
import { TESTIMONIALS } from '../lib/data';

export function Testimonials() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-dark-600'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-20 bg-dark-950">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Lo que dicen nuestros <span className="gradient-text">clientes</span>
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Testimonios reales de empresas que han transformado su marketing digital 
            con nuestras estrategias y han obtenido resultados excepcionales.
          </p>
        </div>
        
        {/* Grid de testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <Card
              key={testimonial.id}
              variant="glass"
              className="group hover:scale-105 transition-transform duration-300"
            >
              {/* Header del testimonio */}
              <div className="flex items-start gap-4 mb-6">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                
                {/* Información del cliente */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-white text-lg mb-1">
                    {testimonial.name}
                  </h3>
                  <p className="text-primary-400 font-medium text-sm mb-1">
                    {testimonial.role}
                  </p>
                  <p className="text-dark-300 text-sm">
                    {testimonial.company}
                  </p>
                </div>
              </div>
              
              {/* Calificación */}
              <div className="flex items-center gap-1 mb-4">
                {renderStars(testimonial.rating)}
                <span className="text-sm text-dark-400 ml-2">
                  {testimonial.rating}/5
                </span>
              </div>
              
              {/* Contenido del testimonio */}
              <blockquote className="text-dark-200 leading-relaxed italic">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              
              {/* Indicador de verificación */}
              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-dark-700">
                <svg
                  className="w-4 h-4 text-primary-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-xs text-dark-400">Cliente verificado</span>
              </div>
            </Card>
          ))}
        </div>
        
        {/* CTA adicional */}
        <div className="text-center mt-16">
          <p className="text-dark-300 mb-6">
            Únete a cientos de empresas que ya confían en Digit Ads
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Comenzar tu proyecto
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
