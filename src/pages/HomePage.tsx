import React from 'react';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import AboutPreview from '../components/sections/AboutPreview';
import Services from '../components/sections/Services';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import ConsultationProcess from '../components/sections/ConsultationProcess';
import Testimonials from '../components/sections/Testimonials';
import VastuTips from '../components/sections/VastuTips';
import FAQ from '../components/sections/FAQ';
import BlogPreview from '../components/sections/BlogPreview';
import Contact from '../components/sections/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <AboutPreview />
      <Services />
      <WhyChooseUs />
      <ConsultationProcess />
      <Testimonials />
      <VastuTips />
      <FAQ />
      <BlogPreview />
      <Contact />
    </main>
  );
}
