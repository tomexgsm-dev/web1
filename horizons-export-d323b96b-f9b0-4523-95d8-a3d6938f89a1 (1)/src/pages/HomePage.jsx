import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import PricingSection from '@/components/PricingSection';
import PortfolioSection from '@/components/PortfolioSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import WhyMeSection from '@/components/WhyMeSection';
import CallToAction from '@/components/CallToAction';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import PriceCalculator from '@/components/calculator/PriceCalculator';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/utils/animations';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>WebNova - Professional Web Development & Design</title>
        <meta 
          name="description" 
          content="WebNova oferuje profesjonalne tworzenie stron www, sklepów internetowych i aplikacji webowych. Nowoczesny design, szybkość i skuteczność." 
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Sora:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Main container made transparent to reveal global background */}
      <div className="bg-transparent min-h-screen text-slate-50 font-sans selection:bg-blue-500 selection:text-white">
        <Header />
        
        <main className="space-y-12 md:space-y-24 pt-10">
          {/* Hero Section - Light contrast background */}
          <div className="relative">
            <HeroSection />
          </div>
          
          {/* Content sections wrapped with semi-transparent backgrounds for readability */}
          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <AboutSection />
          </div>

          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <ServicesSection />
          </div>

          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <PricingSection />
          </div>

          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <PortfolioSection />
          </div>
          
          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <TestimonialsSection />
          </div>
          
          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <WhyMeSection />
          </div>
          
          <div className="bg-slate-950/40 backdrop-blur-sm py-12 rounded-3xl mx-2 md:mx-6 border border-white/5 shadow-2xl">
            <CallToAction />
          </div>

          {/* Calculator Section - Enhanced with transparent background */}
          <section id="calculator" className="py-24 relative bg-slate-950/60 backdrop-blur-md border-y border-white/10 shadow-2xl">
            <div className="container mx-auto px-4">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-center mb-16"
              >
                <div className="inline-block px-4 py-2 bg-blue-500/10 backdrop-blur-sm text-blue-400 border border-blue-500/20 rounded-full text-sm font-semibold mb-4 shadow-glow">
                  Wycena w 60 sekund z WebNova
                </div>
                <h2 className="text-4xl md:text-5xl font-bold font-sora text-white mb-4 drop-shadow-md">
                  Oblicz koszt <span className="text-blue-500">projektu</span>
                </h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto drop-shadow-sm">
                  Skorzystaj z interaktywnego kalkulatora WebNova, aby otrzymać wstępną estymację budżetu.
                </p>
              </motion.div>

              <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-2 md:p-8 border border-white/10 overflow-hidden ring-1 ring-white/5">
                <PriceCalculator />
              </div>
            </div>
          </section>

          <div className="bg-slate-950/60 backdrop-blur-md border-t border-white/10">
            <ContactSection />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;