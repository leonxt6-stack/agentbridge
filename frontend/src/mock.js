// Mock data for Agent Bridge website

export const mockContactSubmit = async (formData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock contact form submission:', formData);
      resolve({
        success: true,
        message: 'Thank you! We will get back to you soon.'
      });
    }, 1000);
  });
};

export const servicesData = [
  {
    id: 1,
    title: 'AI Framework Integrations',
    description: 'Connect agentic AI frameworks with LLM providers. Build production-ready integrations that scale.',
    icon: 'Blocks',
    image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=800&q=80'
  },
  {
    id: 2,
    title: 'Developer Experience Engineering',
    description: 'Transform complex APIs into delightful developer experiences. SDKs, docs, and tooling that developers love.',
    icon: 'Code2',
    image: 'https://images.unsplash.com/photo-1576936422505-18d321d54d40?w=800&q=80'
  },
  {
    id: 3,
    title: 'LLM Evaluation & Testing',
    description: 'Rigorous testing frameworks for AI applications. Ensure reliability, performance, and quality at scale.',
    icon: 'TestTube',
    image: 'https://images.unsplash.com/photo-1672581437674-3186b17b405a?w=800&q=80'
  },
  {
    id: 4,
    title: 'Reference Architectures & Demos',
    description: 'Production-grade demo applications that showcase real-world use cases and best practices.',
    icon: 'Rocket',
    image: 'https://images.unsplash.com/photo-1725800066480-7ccf189e9513?w=800&q=80'
  }
];

export const caseStudiesData = [
  {
    id: 1,
    title: 'Agentic Framework Integration',
    description: 'Built production-ready integration between leading agentic framework and major LLM provider. Reduced integration time from weeks to hours.',
    impact: '10x faster integration',
    image: 'https://images.unsplash.com/photo-1485740112426-0c2549fa8c86?w=800&q=80',
    tags: ['Integration', 'SDK', 'Production']
  },
  {
    id: 2,
    title: 'Developer Platform Launch',
    description: 'Delivered complete DevRel strategy including docs, tutorials, and demo apps. Grew developer adoption by 300%.',
    impact: '300% adoption increase',
    image: 'https://images.unsplash.com/photo-1655890006065-edefcd764af6?w=800&q=80',
    tags: ['DevRel', 'Documentation', 'Growth']
  },
  {
    id: 3,
    title: 'AI Evaluation Framework',
    description: 'Created comprehensive testing suite for AI applications. Now used by 50+ companies for production deployments.',
    impact: '50+ companies using',
    image: 'https://images.unsplash.com/photo-1627645835237-0743e52b991f?w=800&q=80',
    tags: ['Testing', 'Open Source', 'Framework']
  }
];

export const clientsData = [
  {
    id: 1,
    name: 'AI Startups',
    description: 'From seed to Series A, we help AI startups build developer ecosystems and accelerate adoption.',
    icon: 'Zap'
  },
  {
    id: 2,
    name: 'Open Source Projects',
    description: 'We contribute to and support open-source AI frameworks with integrations, docs, and community building.',
    icon: 'GitBranch'
  },
  {
    id: 3,
    name: 'LLM Providers',
    description: 'Help LLM platforms expand their ecosystem through framework integrations and developer tools.',
    icon: 'Brain'
  },
  {
    id: 4,
    name: 'Infra & Tooling Companies',
    description: 'Enable infrastructure companies to support the agentic AI ecosystem with seamless integrations.',
    icon: 'Server'
  }
];

export const whyAgentBridgeData = [
  {
    title: 'Engineering-First DevRel',
    description: 'We write production code, not just blog posts. Every integration is battle-tested and production-ready.',
    icon: 'Code'
  },
  {
    title: 'Real Production Experience',
    description: 'Built and scaled AI applications serving millions. We know what works in production.',
    icon: 'CheckCircle'
  },
  {
    title: 'Open Source Mindset',
    description: 'Strong contributors to the AI ecosystem. We believe in building in public and giving back.',
    icon: 'Heart'
  },
  {
    title: 'Fast Execution',
    description: 'From kickoff to launch in weeks, not months. We move at startup speed.',
    icon: 'Zap'
  },
  {
    title: 'Founder-Friendly',
    description: 'Flexible engagement models. We adapt to your needs and grow with you.',
    icon: 'Users'
  },
  {
    title: 'Technical Depth',
    description: 'Deep expertise in LLMs, agentic frameworks, distributed systems, and developer tools.',
    icon: 'Brain'
  }
];
