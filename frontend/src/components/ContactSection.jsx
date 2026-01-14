import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Mail, User, MessageSquare, Building } from 'lucide-react';
import { mockContactSubmit } from '../mock';
import { toast } from 'sonner';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await mockContactSubmit(formData);
      if (result.success) {
        toast.success(result.message);
        setFormData({ name: '', email: '', company: '', message: '' });
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-[100px] bg-black relative">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-start">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-25 mb-6">
              <span className="text-[16px] text-[#00FFD1]">Get in Touch</span>
            </div>

            <h2 className="text-[48px] font-semibold text-white mb-6 leading-[1.2]">
              Let's Build the Future of Agentic AI
            </h2>

            <p className="text-[20px] text-white text-opacity-85 leading-[1.5] mb-8">
              Ready to accelerate your AI ecosystem? We'd love to hear about your project and explore how we can help.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-[#00FFD1]" />
                </div>
                <div>
                  <div className="text-[18px] font-medium text-white mb-1">Email Us</div>
                  <a 
                    href="mailto:hello@agentbridge.ai" 
                    className="text-[16px] text-white text-opacity-85 hover:text-[#00FFD1] transition-colors duration-300"
                  >
                    hello@agentbridge.ai
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#00FFD1] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={24} className="text-[#00FFD1]" />
                </div>
                <div>
                  <div className="text-[18px] font-medium text-white mb-1">Response Time</div>
                  <p className="text-[16px] text-white text-opacity-85">
                    We typically respond within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-[#121212] border border-white border-opacity-25">
              <h4 className="text-[20px] font-semibold text-white mb-3">What to Expect</h4>
              <ul className="space-y-2 text-[16px] text-white text-opacity-85">
                <li className="flex items-start gap-2">
                  <span className="text-[#00FFD1] mt-1">→</span>
                  <span>Initial consultation to understand your needs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00FFD1] mt-1">→</span>
                  <span>Technical scoping and timeline discussion</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00FFD1] mt-1">→</span>
                  <span>Transparent pricing and flexible engagement</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-[#121212] border border-white border-opacity-25 p-8">
              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-[16px] font-medium text-white mb-2">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4D4D4D]" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-black border border-white border-opacity-25 text-white pl-12 pr-4 py-3 text-[16px] focus:outline-none focus:border-[#00FFD1] transition-colors duration-300"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-[16px] font-medium text-white mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4D4D4D]" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-black border border-white border-opacity-25 text-white pl-12 pr-4 py-3 text-[16px] focus:outline-none focus:border-[#00FFD1] transition-colors duration-300"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                {/* Company Field */}
                <div>
                  <label htmlFor="company" className="block text-[16px] font-medium text-white mb-2">
                    Company
                  </label>
                  <div className="relative">
                    <Building size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4D4D4D]" />
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-black border border-white border-opacity-25 text-white pl-12 pr-4 py-3 text-[16px] focus:outline-none focus:border-[#00FFD1] transition-colors duration-300"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-[16px] font-medium text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-black border border-white border-opacity-25 text-white px-4 py-3 text-[16px] focus:outline-none focus:border-[#00FFD1] transition-colors duration-300 resize-none"
                    placeholder="Tell us about your project and how we can help..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary"
                  style={{
                    background: isSubmitting ? '#6FD2C0' : '#00FFD1',
                    color: '#000000',
                    border: 'none',
                    borderRadius: '0px',
                    padding: '14px 24px',
                    fontSize: '18px',
                    fontWeight: '500',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all 0.4s ease-in-out',
                    minHeight: '56px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.background = 'rgba(0, 255, 209, 0.1)';
                      e.currentTarget.style.color = '#00FFD1';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.background = '#00FFD1';
                      e.currentTarget.style.color = '#000000';
                    }
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
