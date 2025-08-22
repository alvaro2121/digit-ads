'use client';

import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { CaseStudies } from '../components/CaseStudies';
import { RoiCalculator } from '../components/RoiCalculator';
import { Testimonials } from '../components/Testimonials';
import { ContactForm } from '../components/ContactForm';
import { Footer } from '../components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <CaseStudies />
      <RoiCalculator />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
