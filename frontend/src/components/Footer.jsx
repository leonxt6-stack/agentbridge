import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'About', href: '#' },
      { label: 'Services', href: '#services' },
      { label: 'Case Studies', href: '#case-studies' },
      { label: 'Contact', href: '#contact' }
    ],
    services: [
      { label: 'AI Integrations', href: '#services' },
      { label: 'DevRel Services', href: '#services' },
      { label: 'Technical Content', href: '#services' },
      { label: 'Developer Tools', href: '#services' }
    ],
    resources: [
      { label: 'Blog', href: '#' },
      { label: 'Documentation', href: '#' },
      { label: 'Open Source', href: '#' },
      { label: 'Community', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:hello@agentbridge.ai', label: 'Email' }
  ];

  return (
    <footer className="bg-black border-t border-white border-opacity-25 pt-[60px] pb-8">
      <div className="max-w-[1400px] mx-auto px-[7.6923%]">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="text-[24px] font-semibold mb-4">
              <span className="text-white">Agent</span>
              <span className="text-[#00FFD1]">Bridge</span>
            </div>
            <p className="text-[16px] text-white text-opacity-85 leading-[1.5] mb-6 max-w-[300px]">
              Building the bridge between agentic AI frameworks and real-world production deployments.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white bg-opacity-10 border border-white border-opacity-25 flex items-center justify-center hover:bg-[#00FFD1] hover:bg-opacity-10 hover:border-[#00FFD1] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-[18px] font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[16px] text-white text-opacity-85 hover:text-[#00FFD1] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-[18px] font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[16px] text-white text-opacity-85 hover:text-[#00FFD1] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-[18px] font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[16px] text-white text-opacity-85 hover:text-[#00FFD1] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white border-opacity-25">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[14px] text-white text-opacity-85">
              © {currentYear} Agent Bridge. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-[14px] text-white text-opacity-85 hover:text-[#00FFD1] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[14px] text-white text-opacity-85 hover:text-[#00FFD1] transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
