import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, TestTube, Rocket, Blocks } from 'lucide-react';
import { servicesData } from '../mock';

const iconMap = {
  'Blocks': Blocks,
  'Code2': Code2,
  'TestTube': TestTube,
  'Rocket': Rocket
};

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" ref={ref} className="py-[100px] bg-[#000000] relative">
      <div className="max-w-[1400px] mx-auto px-[7.6923%] relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-[60px]"
        >
          <div className="inline-block px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25 mb-6">
            <span className="text-[16px] text-[#00FFD1]">Our Services</span>
          </div>
          <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
            Full-Stack AI DevRel & Engineering
          </h2>
          <p className="text-[20px] text-white text-opacity-85 max-w-[700px] mx-auto leading-[1.5]">
            From deep integrations to delightful developer experiences—we handle every layer of your AI ecosystem.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px]">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-[#121212] border border-white border-opacity-25 overflow-hidden transition-all duration-400"
                style={{ cursor: 'pointer' }}
              >
                {/* Image */}
                <div className="relative h-[240px] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="mb-4">
                    <div className="w-14 h-14 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center">
                      <IconComponent size={28} className="text-[#00FFD1]" />
                    </div>
                  </div>
                  <h3 className="text-[24px] font-semibold text-white mb-4 leading-[1.3]">
                    {service.title}
                  </h3>
                  <p className="text-[18px] text-white text-opacity-85 leading-[1.5]">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Services List */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-[60px] p-8 bg-[#121212] border border-white border-opacity-25"
        >
          <h3 className="text-[28px] font-semibold text-white mb-6 text-center">
            Complete DevRel Toolkit
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-[20px] font-medium text-white mb-2">Technical Content</div>
              <p className="text-[16px] text-white text-opacity-85">Docs, tutorials, blogs, and videos</p>
            </div>
            <div className="text-center">
              <div className="text-[20px] font-medium text-white mb-2">SDKs & Tooling</div>
              <p className="text-[16px] text-white text-opacity-85">Libraries, CLI tools, and wrappers</p>
            </div>
            <div className="text-center">
              <div className="text-[20px] font-medium text-white mb-2">Community Building</div>
              <p className="text-[16px] text-white text-opacity-85">Developer advocacy and engagement</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
