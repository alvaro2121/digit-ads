export interface RoiInputs {
  budget: number;
  platform: 'meta' | 'google' | 'tiktok';
  objective: 'sales' | 'leads' | 'traffic';
  aov: number;
  cpm?: number;
  ctr?: number;
  cvr?: number;
}

export interface RoiOutputs {
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
  cac: number;
  roas: number;
  roi: number;
  confidenceRange: {
    min: RoiOutputs;
    max: RoiOutputs;
  };
}

export interface RoiPreset {
  cpm: number;
  ctr: number;
  cvr: number;
}

export interface RoiPresets {
  meta: RoiPreset;
  google: RoiPreset;
  tiktok: RoiPreset;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
}

export interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  metrics: {
    before: {
      roas: number;
      cpa: number;
      conversionRate: number;
    };
    after: {
      roas: number;
      cpa: number;
      conversionRate: number;
    };
  };
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface ContactForm {
  name: string;
  email: string;
  company: string;
  message: string;
}

export interface TestCase {
  id: string;
  name: string;
  description: string;
  inputs: RoiInputs;
  expectedOutputs: RoiOutputs;
}
