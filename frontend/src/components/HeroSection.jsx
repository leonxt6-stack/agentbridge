import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Spline = React.lazy(() => import('@splinetool/react-spline'));

const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-black flex items-center overflow-hidden" style={{ paddingTop: '80px' }}>
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 1px, transparent 1px, transparent 7.6923%),
            repeating-linear-gradient(-90deg, #fff, #fff 1px, transparent 1px, transparent 7.6923%)
          `,
          backgroundSize: '100% 100%'
        }}
      />

      <div className="max-w-[1400px] mx-auto px-[7.6923%] w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25"
            >
              <Sparkles size={16} className="text-[#00FFD1]" />
              <span className="text-[16px] text-white">AI-Focused DevRel Studio</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[48px] lg:text-[66px] font-semibold leading-[1.1] tracking-tight text-white"
            >
              Bridging Agentic AI from{' '}
              <span className="text-[#00FFD1]">Concept to Production</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-[20px] text-white text-opacity-85 leading-[1.5] max-w-[600px]"
            >
              We build framework-LLM integrations, create production-ready demos, and deliver world-class developer experiences that accelerate AI adoption.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary group"
                style={{
                  background: '#00FFD1',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '0px',
                  padding: '14px 24px',
                  fontSize: '18px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease-in-out',
                  minHeight: '56px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 255, 209, 0.1)';
                  e.currentTarget.style.color = '#00FFD1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#00FFD1';
                  e.currentTarget.style.color = '#000000';
                }}
              >
                Work With Us
                <ArrowRight size={20} />
              </button>

              <button
                onClick={() => scrollToSection('services')}
                className="btn-secondary"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '0px',
                  padding: '14px 24px',
                  fontSize: '18px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease-in-out',
                  minHeight: '56px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                  e.currentTarget.style.color = '#000000';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
              >
                View Services
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-8 pt-8 border-t border-white border-opacity-25"
            >
              <div>
                <div className="text-[32px] font-semibold text-[#00FFD1]">50+</div>
                <div className="text-[16px] text-[#4D4D4D]">Integrations Built</div>
              </div>
              <div>
                <div className="text-[32px] font-semibold text-[#00FFD1]">10x</div>
                <div className="text-[16px] text-[#4D4D4D]">Faster Adoption</div>
              </div>
              <div>
                <div className="text-[32px] font-semibold text-[#00FFD1]">100%</div>
                <div className="text-[16px] text-[#4D4D4D]">Production Ready</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Spline 3D */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[500px] lg:h-[700px] flex items-center justify-center"
          >
            <div className="w-full h-full relative" style={{ overflow: 'visible' }}>
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-[#00FFD1] text-[18px]">Loading 3D Scene...</div>
                </div>
              }>
                <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
              </Suspense>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))'
        }}
      />
    </section>
  );
};

export default HeroSection;
