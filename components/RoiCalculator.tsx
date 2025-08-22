'use client';

import React, { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Slider } from './ui/Slider';
import { Button } from './ui/Button';
import { calculateRoi, validateInputs, getPlatformInfo, getObjectiveInfo } from '../lib/roi';
import { ROI_PRESETS } from '../lib/roiPresets';
import { ROI_TEST_CASES } from '../lib/roi.testcases';
import { formatCurrency, formatNumber, formatPercentage, formatROAS, formatROI } from '../lib/format';
import { RoiInputs, RoiOutputs } from '../lib/types';
import CountUp from 'react-countup';

export function RoiCalculator() {
  const [inputs, setInputs] = useState<RoiInputs>({
    budget: 10000,
    platform: 'meta',
    objective: 'sales',
    aov: 800,
  });
  
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [results, setResults] = useState<RoiOutputs | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calcular ROI cuando cambien los inputs
  useEffect(() => {
    const validation = validateInputs(inputs);
    setErrors(validation.errors);
    
    if (validation.isValid) {
      setIsCalculating(true);
      // Simular delay para mostrar loading
      setTimeout(() => {
        const calculatedResults = calculateRoi(inputs);
        setResults(calculatedResults);
        setIsCalculating(false);
      }, 300);
    } else {
      setResults(null);
    }
  }, [inputs]);

  const handleInputChange = (field: keyof RoiInputs, value: string | number | undefined) => {
    setInputs(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetToPresets = () => {
    setInputs(prev => ({
      ...prev,
      cpm: undefined,
      ctr: undefined,
      cvr: undefined,
    }));
  };

  const loadTestCase = (testCase: typeof ROI_TEST_CASES[0]) => {
    setInputs(testCase.inputs);
  };

  const copySnapshot = async () => {
    if (!results) return;
    
    const snapshot = {
      inputs,
      outputs: results,
      timestamp: new Date().toISOString(),
    };
    
    try {
      await navigator.clipboard.writeText(JSON.stringify(snapshot, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  const platformInfo = getPlatformInfo(inputs.platform);
  const objectiveInfo = getObjectiveInfo(inputs.objective);

  return (
    <section id="roi-calculator" className="py-20 bg-dark-900">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Calculadora de <span className="gradient-text">ROI</span>
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Proyecta el retorno de inversión de tus campañas publicitarias. 
            Obtén métricas realistas basadas en datos de la industria.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Panel de inputs */}
          <div className="space-y-8">
            <Card variant="glass">
              <h3 className="text-2xl font-bold mb-6 text-white">Configuración</h3>
              
              {/* Presets de prueba */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-white mb-3">
                  Probar ejemplos
                </label>
                <Select
                  options={ROI_TEST_CASES.map(tc => ({
                    value: tc.id,
                    label: tc.name,
                  }))}
                  onChange={(value) => {
                    const testCase = ROI_TEST_CASES.find(tc => tc.id === value);
                    if (testCase) loadTestCase(testCase);
                  }}
                  placeholder="Selecciona un ejemplo..."
                />
              </div>

              {/* Presupuesto */}
              <div className="mb-6">
                <Slider
                  label="Presupuesto mensual (MXN)"
                  min={1000}
                  max={100000}
                  step={1000}
                  value={inputs.budget}
                  onChange={(value) => handleInputChange('budget', value)}
                  formatValue={(value) => formatCurrency(value)}
                />
              </div>

              {/* Plataforma */}
              <div className="mb-6">
                <Select
                  label="Plataforma"
                  options={[
                    { value: 'meta', label: 'Meta Ads' },
                    { value: 'google', label: 'Google Ads' },
                    { value: 'tiktok', label: 'TikTok Ads' },
                  ]}
                  value={inputs.platform}
                  onChange={(value) => handleInputChange('platform', value)}
                  helperText={platformInfo.description}
                />
              </div>

              {/* Objetivo */}
              <div className="mb-6">
                <Select
                  label="Objetivo de campaña"
                  options={[
                    { value: 'sales', label: 'Ventas' },
                    { value: 'leads', label: 'Leads' },
                    { value: 'traffic', label: 'Tráfico' },
                  ]}
                  value={inputs.objective}
                  onChange={(value) => handleInputChange('objective', value)}
                  helperText={objectiveInfo.description}
                />
              </div>

              {/* AOV */}
              <div className="mb-6">
                <Input
                  label="Valor promedio por orden (AOV)"
                  type="number"
                  min="1"
                  step="100"
                  value={inputs.aov}
                  onChange={(e) => handleInputChange('aov', parseInt(e.target.value))}
                  helperText="Valor promedio de cada conversión en MXN"
                  leftIcon={
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                  }
                />
              </div>

              {/* Opciones avanzadas */}
              <div className="border-t border-dark-700 pt-6">
                <button
                  type="button"
                  onClick={() => setAdvancedOpen(!advancedOpen)}
                  className="flex items-center justify-between w-full text-left text-white hover:text-primary-400 transition-colors duration-200"
                >
                  <span className="font-medium">Opciones avanzadas</span>
                  <svg
                    className={`w-5 h-5 transition-transform duration-200 ${advancedOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {advancedOpen && (
                  <div className="mt-4 space-y-4">
                    <Input
                      label="CPM personalizado (MXN)"
                      type="number"
                      min="1"
                      step="1"
                      value={inputs.cpm || ''}
                      onChange={(e) => handleInputChange('cpm', e.target.value ? parseInt(e.target.value) : undefined)}
                      helperText={`CPM típico en ${platformInfo.name}: ${platformInfo.cpmRange}`}
                    />
                    
                    <Input
                      label="CTR personalizado (%)"
                      type="number"
                      min="0.1"
                      max="10"
                      step="0.1"
                      value={inputs.ctr ? (inputs.ctr * 100) : ''}
                      onChange={(e) => handleInputChange('ctr', e.target.value ? parseFloat(e.target.value) / 100 : undefined)}
                      helperText="Click-through rate en porcentaje"
                    />
                    
                    <Input
                      label="CVR personalizado (%)"
                      type="number"
                      min="0.1"
                      max="10"
                      step="0.1"
                      value={inputs.cvr ? (inputs.cvr * 100) : ''}
                      onChange={(e) => handleInputChange('cvr', e.target.value ? parseFloat(e.target.value) / 100 : undefined)}
                      helperText="Tasa de conversión en porcentaje"
                    />
                  </div>
                )}
              </div>

              {/* Botones de acción */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <Button
                  variant="secondary"
                  onClick={resetToPresets}
                  className="flex-1"
                >
                  Resetear presets
                </Button>
                
                <Button
                  variant="outline"
                  onClick={copySnapshot}
                  disabled={!results}
                  className="flex-1"
                >
                  {copied ? '¡Copiado!' : 'Copiar snapshot'}
                </Button>
              </div>
            </Card>
          </div>

          {/* Panel de resultados */}
          <div className="space-y-6">
            {errors.length > 0 && (
              <Card variant="default" className="border-red-500/50">
                <div className="text-red-400">
                  <h4 className="font-semibold mb-2">Errores de validación:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            )}

            {isCalculating && (
              <Card variant="glass" className="text-center py-12">
                <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-dark-300">Calculando resultados...</p>
              </Card>
            )}

            {results && !isCalculating && (
              <>
                {/* Métricas principales */}
                <Card variant="gradient">
                  <h3 className="text-2xl font-bold mb-6 text-white">Resultados proyectados</h3>
                  
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-400 mb-2">
                        <CountUp end={results.impressions} duration={1} separator="," />
                      </div>
                      <div className="text-sm text-dark-300">Impresiones</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-400 mb-2">
                        <CountUp end={results.clicks} duration={1} separator="," />
                      </div>
                      <div className="text-sm text-dark-300">Clics</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-400 mb-2">
                        <CountUp end={results.conversions} duration={1} decimals={1} />
                      </div>
                      <div className="text-sm text-dark-300">Conversiones</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-400 mb-2">
                        <CountUp end={results.revenue} duration={1} separator="," prefix="$" />
                      </div>
                      <div className="text-sm text-dark-300">Ingresos</div>
                    </div>
                  </div>
                </Card>

                {/* Métricas de rendimiento */}
                <Card variant="glass">
                  <h4 className="text-lg font-semibold mb-4 text-white">Métricas de rendimiento</h4>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-dark-300">CAC (Costo por adquisición):</span>
                      <span className="font-semibold text-white">{formatCurrency(results.cac)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-dark-300">ROAS:</span>
                      <span className="font-semibold text-primary-400">{formatROAS(results.roas)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-dark-300">ROI:</span>
                      <span className="font-semibold text-primary-400">{formatROI(results.roi)}</span>
                    </div>
                  </div>
                </Card>

                {/* Rango de confianza */}
                <Card variant="glass">
                  <h4 className="text-lg font-semibold mb-4 text-white">Rango de confianza (±15%)</h4>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-dark-300">Conversiones:</span>
                      <span className="text-white">
                        {Math.round(results.confidenceRange.min.conversions)} - {Math.round(results.confidenceRange.max.conversions)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-dark-300">Ingresos:</span>
                      <span className="text-white">
                        {formatCurrency(results.confidenceRange.min.revenue)} - {formatCurrency(results.confidenceRange.max.revenue)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-dark-300">ROI:</span>
                      <span className="text-white">
                        {formatROI(results.confidenceRange.min.roi)} - {formatROI(results.confidenceRange.max.roi)}
                      </span>
                    </div>
                  </div>
                </Card>

                {/* Disclaimer */}
                <Card variant="default" className="bg-yellow-500/10 border-yellow-500/30">
                  <div className="text-yellow-400 text-sm">
                    <p className="font-medium mb-2">⚠️ Disclaimer</p>
                    <p>
                      Estos resultados son proyecciones basadas en métricas promedio de la industria. 
                      El rendimiento real puede variar según la calidad de tu creativo, segmentación 
                      de audiencia y optimización de campañas.
                    </p>
                  </div>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
