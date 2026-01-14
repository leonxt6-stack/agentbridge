import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Layers, Users, Zap } from 'lucide-react';

const WhatWeDo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const features = [
    {
      icon: Layers,
      title: 'Framework-LLM Integrations',
      description: 'We connect agentic AI frameworks with LLM providers, building production-ready integrations that just work.'
    },
    {
      icon: Users,
      title: 'Developer Experience Engineering',
      description: 'From APIs to SDKs, docs to demos—we craft experiences that developers love and adopt quickly.'
    },
    {
      icon: Zap,
      title: 'Technical Growth Partner',
      description: 'We accelerate ecosystem growth through hands-on engineering, testing, and developer advocacy.'
    }
  ];

  return (
    <section id="what-we-do" ref={ref} className="py-[100px] bg-black relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 1px, transparent 1px, transparent 7.6923%),
            repeating-linear-gradient(-90deg, #fff, #fff 1px, transparent 1px, transparent 7.6923%)
          `,
          backgroundSize: '100% 100%'
        }}
      />

      <div className="max-w-[1400px] mx-auto px-[7.6923%] relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-[60px]"
        >
          <div className="inline-block px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25 mb-6">
            <span className="text-[16px] text-[#00FFD1]">What We Do</span>
          </div>
          <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
            From Concept to Production
          </h2>
          <p className="text-[20px] text-white text-opacity-85 max-w-[700px] mx-auto leading-[1.5]">
            We bridge the gap between powerful AI frameworks and real-world adoption through engineering excellence and developer advocacy.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-[#121212] border border-white border-opacity-25 p-8 transition-all duration-400"
              style={{
                cursor: 'pointer'
              }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center">
                  <feature.icon size={32} className="text-[#00FFD1]" />
                </div>
              </div>
              <h3 className="text-[24px] font-semibold text-white mb-4 leading-[1.3]">
                {feature.title}
              </h3>
              <p className="text-[18px] text-white text-opacity-85 leading-[1.5] mb-6">
                {feature.description}
              </p>
              <div className="flex items-center gap-2 text-[#00FFD1] text-[16px] font-medium">
                Learn more
                <ArrowRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-[60px] text-center"
        >
          <div className="inline-block p-8 bg-[#121212] border border-white border-opacity-25">
            <h3 className="text-[28px] font-semibold text-white mb-4">
              Ready to accelerate your AI ecosystem?
            </h3>
            <p className="text-[18px] text-white text-opacity-85 mb-6 max-w-[600px] mx-auto">
              Let's transform your framework into a thriving developer platform.
            </p>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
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
              Start a Conversation
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeDo;
