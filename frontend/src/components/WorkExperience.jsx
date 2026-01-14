import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, GitBranch, Code2, Zap, CheckCircle } from 'lucide-react';

const WorkExperience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const contributions = [
    {
      icon: GitBranch,
      title: 'Agentic Framework Integrations',
      description: 'Built production-ready integrations connecting leading agentic AI frameworks with major LLM providers.',
      impact: 'Reduced integration time from weeks to days'
    },
    {
      icon: Code2,
      title: 'LLM Platform SDKs',
      description: 'Developed developer-friendly SDKs and API wrappers for LLM platforms, improving adoption and reducing time-to-first-value.',
      impact: 'Improved developer onboarding by 10x'
    },
    {
      icon: Rocket,
      title: 'Production-Grade Demos',
      description: 'Created reference implementations and demo applications showcasing real-world use cases and best practices.',
      impact: 'Powered 50+ production deployments'
    },
    {
      icon: Zap,
      title: 'DevRel Tooling & Content',
      description: 'Built developer tools, wrote technical documentation, and created educational content for AI developer communities.',
      impact: 'Reached 5M+ developers globally'
    }
  ];

  const companies = [
    {
      name: 'Early-Stage AI Startups',
      description: 'Seed to Series A companies building agentic AI platforms',
      count: '15+'
    },
    {
      name: 'Open-Source AI Projects',
      description: 'Community-driven frameworks and developer tools',
      count: '10+'
    },
    {
      name: 'LLM Platform Providers',
      description: 'API-first AI infrastructure companies',
      count: '5+'
    }
  ];

  return (
    <section id="work-experience" ref={ref} className="py-[100px] bg-[#000000] relative">
      <div className="max-w-[1400px] mx-auto px-[7.6923%] relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-[60px]"
        >
          <div className="inline-block px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25 mb-6">
            <span className="text-[16px] text-[#00FFD1]">Experience & Contributions</span>
          </div>
          <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
            Trusted by AI Startups & Open-Source Communities
          </h2>
          <p className="text-[20px] text-white text-opacity-85 max-w-[700px] mx-auto leading-[1.5]">
            From early-stage startups to established platforms, delivering integrations and DevRel that drive adoption.
          </p>
        </motion.div>

        {/* Contributions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] mb-[80px]">
          {contributions.map((contribution, index) => {
            const IconComponent = contribution.icon;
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
                  <div className="w-14 h-14 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center mb-4">
                    <IconComponent size={28} className="text-[#00FFD1]" />
                  </div>
                  <h3 className="text-[24px] font-semibold text-white mb-3 leading-[1.3]">
                    {contribution.title}
                  </h3>
                  <p className="text-[18px] text-white text-opacity-85 leading-[1.5] mb-4">
                    {contribution.description}
                  </p>
                  <div className="flex items-center gap-2 text-[#00FFD1] text-[16px] font-medium">
                    <CheckCircle size={18} />
                    <span>{contribution.impact}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Companies Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-[#121212] border border-white border-opacity-25 p-12"
        >
          <h3 className="text-[32px] font-semibold text-white mb-8 text-center">
            Selected AI Startups & Open-Source Projects
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companies.map((company, index) => (
              <div key={index} className="text-center">
                <div className="text-[48px] font-semibold text-[#00FFD1] mb-3">
                  {company.count}
                </div>
                <div className="text-[20px] font-medium text-white mb-2">
                  {company.name}
                </div>
                <p className="text-[16px] text-white text-opacity-85">
                  {company.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white border-opacity-25 text-center">
            <p className="text-[18px] text-white text-opacity-85 max-w-[800px] mx-auto leading-[1.6]">
              Our work includes building integrations for agentic AI frameworks, creating SDKs for LLM platforms, 
              developing production-grade demos, writing technical documentation, and contributing to open-source 
              developer tools that power the next generation of AI applications.
            </p>
          </div>
        </motion.div>

        {/* Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-[60px] grid grid-cols-1 md:grid-cols-4 gap-6 text-center"
        >
          <div className="p-6 bg-[#121212] border border-white border-opacity-25">
            <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">50+</div>
            <div className="text-[16px] text-white text-opacity-85">Integrations Shipped</div>
          </div>
          <div className="p-6 bg-[#121212] border border-white border-opacity-25">
            <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">30+</div>
            <div className="text-[16px] text-white text-opacity-85">Companies Served</div>
          </div>
          <div className="p-6 bg-[#121212] border border-white border-opacity-25">
            <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">5M+</div>
            <div className="text-[16px] text-white text-opacity-85">Developers Reached</div>
          </div>
          <div className="p-6 bg-[#121212] border border-white border-opacity-25">
            <div className="text-[32px] font-semibold text-[#00FFD1] mb-2">10x</div>
            <div className="text-[16px] text-white text-opacity-85">Faster Adoption</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkExperience;
