import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, GitBranch, Brain, Server } from 'lucide-react';
import { clientsData } from '../mock';

const iconMap = {
  'Zap': Zap,
  'GitBranch': GitBranch,
  'Brain': Brain,
  'Server': Server
};

const WhoWeWorkWith = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="who-we-work-with" className="py-[100px] bg-black relative">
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

      <div className="max-w-[1400px] mx-auto px-[7.6923%] relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-[60px]"
        >
          <div className="inline-block px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25 mb-6">
            <span className="text-[16px] text-[#00FFD1]">Who We Work With</span>
          </div>
          <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
            Partners in AI Innovation
          </h2>
          <p className="text-[20px] text-white text-opacity-85 max-w-[700px] mx-auto leading-[1.5]">
            From early-stage startups to established platforms, we help AI companies build thriving ecosystems.
          </p>
        </motion.div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px]">
          {clientsData.map((client, index) => {
            const IconComponent = iconMap[client.icon];
            return (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  borderColor: 'rgba(0, 255, 209, 0.4)'
                }}
                className="bg-[#121212] border border-white border-opacity-25 p-8 transition-all duration-400"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center mb-4">
                    <IconComponent size={32} className="text-[#00FFD1]" />
                  </div>
                  <h3 className="text-[24px] font-semibold text-white leading-[1.3]">
                    {client.name}
                  </h3>
                </div>
                <p className="text-[18px] text-white text-opacity-85 leading-[1.5]">
                  {client.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-[60px] p-8 bg-[#121212] border border-white border-opacity-25"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">20+</div>
              <div className="text-[16px] text-white text-opacity-85">AI Companies</div>
            </div>
            <div>
              <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">15+</div>
              <div className="text-[16px] text-white text-opacity-85">Open Source Projects</div>
            </div>
            <div>
              <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">50+</div>
              <div className="text-[16px] text-white text-opacity-85">Integrations Shipped</div>
            </div>
            <div>
              <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">5M+</div>
              <div className="text-[16px] text-white text-opacity-85">Developers Reached</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;
