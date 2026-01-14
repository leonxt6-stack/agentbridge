import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, CheckCircle, Heart, Zap, Users, Brain } from 'lucide-react';
import { whyAgentBridgeData } from '../mock';

const iconMap = {
  'Code': Code,
  'CheckCircle': CheckCircle,
  'Heart': Heart,
  'Zap': Zap,
  'Users': Users,
  'Brain': Brain
};

const WhyAgentBridge = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="why-agent-bridge" className="py-[100px] bg-black relative">
      <div className="max-w-[1400px] mx-auto px-[7.6923%] relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-[60px]"
        >
          <div className="inline-block px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25 mb-6">
            <span className="text-[16px] text-[#00FFD1]">Why Agent Bridge</span>
          </div>
          <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
            Engineering-First DevRel
          </h2>
          <p className="text-[20px] text-white text-opacity-85 max-w-[700px] mx-auto leading-[1.5]">
            We're not just advocates—we're builders. Every integration is production-tested, every doc is code-verified.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          {whyAgentBridgeData.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-[#121212] border border-white border-opacity-25 p-8 transition-all duration-400"
              >
                <div className="mb-6">
                  <div className="w-14 h-14 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center">
                    <IconComponent size={28} className="text-[#00FFD1]" />
                  </div>
                </div>
                <h3 className="text-[20px] font-semibold text-white mb-4 leading-[1.4]">
                  {item.title}
                </h3>
                <p className="text-[16px] text-white text-opacity-85 leading-[1.5]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-[60px] relative overflow-hidden"
        >
          <div className="bg-[#121212] border border-white border-opacity-25 p-12 text-center relative z-10">
            <h3 className="text-[32px] font-semibold text-white mb-4">
              Built by engineers, for engineers
            </h3>
            <p className="text-[20px] text-white text-opacity-85 mb-8 max-w-[700px] mx-auto">
              We've shipped production AI systems at scale. Now we're helping others do the same.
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
              Let's Build Together
            </button>
          </div>
          
          {/* Decorative Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 1px, transparent 1px, transparent 7.6923%),
                repeating-linear-gradient(-90deg, #00FFD1, #00FFD1 1px, transparent 1px, transparent 7.6923%)
              `,
              backgroundSize: '100% 100%'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WhyAgentBridge;
