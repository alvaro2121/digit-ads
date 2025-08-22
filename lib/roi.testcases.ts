import { TestCase } from './types';

export const ROI_TEST_CASES: TestCase[] = [
  {
    id: 'case-1',
    name: 'Meta Ads - Presupuesto Medio',
    description: '10,000 MXN en Meta Ads con AOV de 800 MXN',
    inputs: {
      budget: 10000,
      platform: 'meta',
      objective: 'sales',
      aov: 800,
    },
    expectedOutputs: {
      impressions: 166667,
      clicks: 2500,
      conversions: 62.5,
      revenue: 50000,
      cac: 160,
      roas: 5.0,
      roi: 4.0,
      confidenceRange: {
        min: {} as any,
        max: {} as any,
      },
    },
  },
  {
    id: 'case-2',
    name: 'Google Ads - Presupuesto Alto',
    description: '25,000 MXN en Google Ads con AOV de 1,200 MXN',
    inputs: {
      budget: 25000,
      platform: 'google',
      objective: 'sales',
      aov: 1200,
    },
    expectedOutputs: {
      impressions: 294118,
      clicks: 8824,
      conversions: 308.8,
      revenue: 370560,
      cac: 81,
      roas: 14.8,
      roi: 13.8,
      confidenceRange: {
        min: {} as any,
        max: {} as any,
      },
    },
  },
  {
    id: 'case-3',
    name: 'TikTok Ads - Presupuesto Bajo',
    description: '8,000 MXN en TikTok Ads con AOV de 500 MXN',
    inputs: {
      budget: 8000,
      platform: 'tiktok',
      objective: 'sales',
      aov: 500,
    },
    expectedOutputs: {
      impressions: 200000,
      clicks: 2400,
      conversions: 43.2,
      revenue: 21600,
      cac: 185,
      roas: 2.7,
      roi: 1.7,
      confidenceRange: {
        min: {} as any,
        max: {} as any,
      },
    },
  },
];
