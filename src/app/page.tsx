'use client';

import EenegixHeroSection from '@/components/home/EenegixHeroSection';
import ProjectShowcase from '@/components/showcase/ProjectShowcase';
import ServicesShowcase from '@/components/showcase/ServicesShowcase';
import TechStackSection from '@/components/home/TechStackSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <main>
        <EenegixHeroSection />
        <ProjectShowcase />
        <ServicesShowcase />
        <TechStackSection />
        <TestimonialsSection />
      </main>
    </div>
  );
}
