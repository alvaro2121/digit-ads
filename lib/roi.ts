import { RoiInputs, RoiOutputs, RoiPreset } from './types';
import { ROI_PRESETS } from './roiPresets';

export function calculateRoi(inputs: RoiInputs): RoiOutputs {
  const { budget, platform, objective, aov, cpm, ctr, cvr } = inputs;
  
  // Usar presets si no se proporcionan valores personalizados
  const preset = ROI_PRESETS[platform];
  const finalCpm = cpm ?? preset.cpm;
  const finalCtr = ctr ?? preset.ctr;
  const finalCvr = cvr ?? preset.cvr;
  
  // Cálculos base
  const impressions = (budget / finalCpm) * 1000;
  const clicks = impressions * finalCtr;
  const conversions = clicks * finalCvr;
  const revenue = conversions * aov;
  const cac = budget / Math.max(conversions, 1);
  const roas = revenue / budget;
  const roi = (revenue - budget) / budget;
  
  // Rango de confianza (±15% en CTR y CVR)
  const confidenceMultiplier = 0.15;
  
  const minCtr = finalCtr * (1 - confidenceMultiplier);
  const maxCtr = finalCtr * (1 + confidenceMultiplier);
  const minCvr = finalCvr * (1 - confidenceMultiplier);
  const maxCvr = finalCvr * (1 + confidenceMultiplier);
  
  const minImpressions = (budget / finalCpm) * 1000;
  const minClicks = minImpressions * minCtr;
  const minConversions = minClicks * minCvr;
  const minRevenue = minConversions * aov;
  const minCac = budget / Math.max(minConversions, 1);
  const minRoas = minRevenue / budget;
  const minRoi = (minRevenue - budget) / budget;
  
  const maxImpressions = (budget / finalCpm) * 1000;
  const maxClicks = maxImpressions * maxCtr;
  const maxConversions = maxClicks * maxCvr;
  const maxRevenue = maxConversions * aov;
  const maxCac = budget / Math.max(maxConversions, 1);
  const maxRoas = maxRevenue / budget;
  const maxRoi = (maxRevenue - budget) / budget;
  
  return {
    impressions,
    clicks,
    conversions,
    revenue,
    cac,
    roas,
    roi,
    confidenceRange: {
      min: {
        impressions: minImpressions,
        clicks: minClicks,
        conversions: minConversions,
        revenue: minRevenue,
        cac: minCac,
        roas: minRoas,
        roi: minRoi,
        confidenceRange: { min: {} as RoiOutputs, max: {} as RoiOutputs },
      },
      max: {
        impressions: maxImpressions,
        clicks: maxClicks,
        conversions: maxConversions,
        revenue: maxRevenue,
        cac: maxCac,
        roas: maxRoas,
        roi: maxRoi,
        confidenceRange: { min: {} as RoiOutputs, max: {} as RoiOutputs },
      },
    },
  };
}

export function getPlatformInfo(platform: string): { name: string; cpmRange: string; description: string } {
  const platformInfo = {
    meta: {
      name: 'Meta Ads',
      cpmRange: '40-80 MXN',
      description: 'Ideal para remarketing y conversiones',
    },
    google: {
      name: 'Google Ads',
      cpmRange: '60-120 MXN',
      description: 'Excelente para búsquedas y display',
    },
    tiktok: {
      name: 'TikTok Ads',
      cpmRange: '25-60 MXN',
      description: 'Perfecto para audiencias jóvenes',
    },
  };
  
  return platformInfo[platform as keyof typeof platformInfo] || platformInfo.meta;
}

export function getObjectiveInfo(objective: string): { name: string; description: string } {
  const objectiveInfo = {
    sales: {
      name: 'Ventas',
      description: 'Conversiones directas y transacciones',
    },
    leads: {
      name: 'Leads',
      description: 'Captura de contactos cualificados',
    },
    traffic: {
      name: 'Tráfico',
      description: 'Visitas al sitio web',
    },
  };
  
  return objectiveInfo[objective as keyof typeof objectiveInfo] || objectiveInfo.sales;
}

export function validateInputs(inputs: RoiInputs): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (inputs.budget < 1000) {
    errors.push('El presupuesto mínimo es 1,000 MXN');
  }
  
  if (inputs.aov <= 0) {
    errors.push('El valor promedio por orden debe ser mayor a 0');
  }
  
  if (inputs.cpm && inputs.cpm <= 0) {
    errors.push('El CPM debe ser mayor a 0');
  }
  
  if (inputs.ctr && (inputs.ctr <= 0 || inputs.ctr > 1)) {
    errors.push('El CTR debe estar entre 0 y 1');
  }
  
  if (inputs.cvr && (inputs.cvr <= 0 || inputs.cvr > 1)) {
    errors.push('El CVR debe estar entre 0 y 1');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}
