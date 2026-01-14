import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Sparkles, Github, Linkedin, Twitter } from 'lucide-react';

const FounderSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const expertise = [
    'AI Engineering & Agentic Systems',
    'LLM Platform Integrations',
    'DevRel & Developer Experience',
    'Production-Ready AI Solutions'
  ];

  return (
    <section id="founder" ref={ref} className="py-[100px] bg-black relative">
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
            <span className="text-[16px] text-[#00FFD1]">Founder & Lead Engineer</span>
          </div>
          <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
            Tushar Singh
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-start">
          {/* Left Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Profile Image Placeholder - Abstract Tech Visual */}
            <div className="relative">
              <div className="w-full aspect-square bg-[#121212] border border-white border-opacity-25 flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="w-32 h-32 mx-auto mb-6 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center">
                    <Code size={64} className="text-[#00FFD1]" />
                  </div>
                  <div className="text-[20px] font-semibold text-white mb-2">Tushar Singh</div>
                  <div className="text-[16px] text-white text-opacity-85">Founder & Lead Engineer</div>
                </div>
              </div>
              {/* Accent Corner */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-[#00FFD1]" />
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white bg-opacity-10 border border-white border-opacity-25 flex items-center justify-center hover:bg-[#00FFD1] hover:bg-opacity-10 hover:border-[#00FFD1] transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} className="text-white" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white bg-opacity-10 border border-white border-opacity-25 flex items-center justify-center hover:bg-[#00FFD1] hover:bg-opacity-10 hover:border-[#00FFD1] transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-white" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white bg-opacity-10 border border-white border-opacity-25 flex items-center justify-center hover:bg-[#00FFD1] hover:bg-opacity-10 hover:border-[#00FFD1] transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={20} className="text-white" />
              </a>
            </div>
          </motion.div>

          {/* Right Column - Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Bio */}
            <div>
              <h3 className="text-[28px] font-semibold text-white mb-6 leading-[1.3]">
                Building Production-Ready AI Systems
              </h3>
              <div className="space-y-4 text-[18px] text-white text-opacity-85 leading-[1.6]">
                <p>
                  Tushar is an AI engineer and DevRel specialist focused on bridging the gap between 
                  cutting-edge agentic AI frameworks and real-world production deployments.
                </p>
                <p>
                  With deep expertise in LLM platform integrations and developer tooling, he has helped 
                  multiple AI startups accelerate their ecosystem growth through technical integrations, 
                  production-grade demos, and comprehensive developer documentation.
                </p>
                <p>
                  His work spans the full spectrum of AI DevRel—from building SDKs and API wrappers to 
                  creating reference architectures and establishing best practices for agentic systems.
                </p>
              </div>
            </div>

            {/* Expertise */}
            <div className="bg-[#121212] border border-white border-opacity-25 p-8">
              <h4 className="text-[20px] font-semibold text-white mb-6">Core Expertise</h4>
              <div className="space-y-4">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Sparkles size={20} className="text-[#00FFD1] mt-1 flex-shrink-0" />
                    <span className="text-[16px] text-white text-opacity-85">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission Statement */}
            <div className="border-l-4 border-[#00FFD1] pl-6">
              <p className="text-[20px] text-white text-opacity-85 leading-[1.6] italic">
                "Every great AI framework deserves a world-class developer experience. 
                My mission is to build the bridges that make that possible."
              </p>
              <div className="mt-4 text-[16px] text-[#00FFD1] font-medium">— Tushar Singh</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
