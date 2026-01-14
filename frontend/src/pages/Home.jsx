import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../components/HeroSection';
import WhatWeDo from '../components/WhatWeDo';
import Services from '../components/Services';
import WhoWeWorkWith from '../components/WhoWeWorkWith';
import WhyAgentBridge from '../components/WhyAgentBridge';
import FounderSection from '../components/FounderSection';
import WorkExperience from '../components/WorkExperience';
import CaseStudies from '../components/CaseStudies';
import ContactSection from '../components/ContactSection';
import Header from '../components/Header';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // GSAP scroll animations
    const sections = gsap.utils.toArray('.gsap-section');
    
    sections.forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 50%',
          toggleActions: 'play none none none'
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-black text-white overflow-x-hidden">
      <Header />
      
      <main>
        <HeroSection />
        
        <div className="gsap-section">
          <WhatWeDo />
        </div>
        
        <div className="gsap-section">
          <Services />
        </div>
        
        <div className="gsap-section">
          <WhoWeWorkWith />
        </div>
        
        <div className="gsap-section">
          <WhyAgentBridge />
        </div>
        
        <div className="gsap-section">
          <FounderSection />
        </div>
        
        <div className="gsap-section">
          <WorkExperience />
        </div>
        
        <div className="gsap-section">
          <CaseStudies />
        </div>
        
        <div className="gsap-section">
          <ContactSection />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
