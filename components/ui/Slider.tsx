'use client';

import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';

interface SliderProps {
  label?: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  className?: string;
}

export function Slider({
  label,
  min,
  max,
  step = 1000,
  value,
  onChange,
  formatValue,
  className,
}: SliderProps) {
  const [inputValue, setInputValue] = useState(value.toString());
  
  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value);
    onChange(newValue);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    const numValue = parseInt(newValue);
    if (!isNaN(numValue) && numValue >= min && numValue <= max) {
      onChange(numValue);
    }
  };
  
  const handleInputBlur = () => {
    const numValue = parseInt(inputValue);
    if (isNaN(numValue) || numValue < min) {
      onChange(min);
      setInputValue(min.toString());
    } else if (numValue > max) {
      onChange(max);
      setInputValue(max.toString());
    }
  };
  
  const displayValue = formatValue ? formatValue(value) : value.toLocaleString('es-MX');
  
  return (
    <div className={clsx('space-y-4', className)}>
      {label && (
        <label className="block text-sm font-medium text-white">
          {label}
        </label>
      )}
      
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleSliderChange}
            className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
        
        <div className="w-24">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            className="w-full px-3 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent"
          />
        </div>
      </div>
      
      <div className="flex justify-between text-sm text-dark-400">
        <span>{formatValue ? formatValue(min) : min.toLocaleString('es-MX')}</span>
        <span className="text-primary-400 font-medium">{displayValue}</span>
        <span>{formatValue ? formatValue(max) : max.toLocaleString('es-MX')}</span>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(14, 165, 233, 0.3);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(14, 165, 233, 0.3);
        }
      `}</style>
    </div>
  );
}
