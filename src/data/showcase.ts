export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  client: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  images: string[];
  liveUrl?: string;
  caseStudyUrl?: string;
  featured: boolean;
  year: number;
  duration: string;
  teamSize: number;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: string[];
  technologies: string[];
  startingPrice: number;
  timeline: string;
  portfolio: ShowcaseProject[];
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'ecommerce-enterprise',
    title: 'Multi-Vendor E-Commerce Platform',
    category: 'E-Commerce Development',
    client: 'TechMart Global',
    description: 'Built a comprehensive multi-vendor e-commerce platform handling 10,000+ daily transactions',
    challenge: 'Client needed a scalable platform to handle multiple vendors, complex inventory management, and international payments',
    solution: 'Developed a microservices-based architecture with real-time inventory tracking, AI-powered recommendations, and multi-currency support',
    results: [
      '300% increase in sales within 6 months',
      '50% reduction in cart abandonment',
      '99.9% uptime achieved',
      'Expanded to 15+ countries'
    ],
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Kubernetes', 'Stripe'],
    images: [
      'https://via.placeholder.com/1200x800/1a365d/white?text=E-Commerce+Platform',
      'https://via.placeholder.com/1200x800/2d3748/white?text=Vendor+Dashboard',
      'https://via.placeholder.com/1200x800/4a5568/white?text=Mobile+App'
    ],
    liveUrl: 'https://techmart-demo.enegix.com',
    featured: true,
    year: 2024,
    duration: '8 months',
    teamSize: 12
  },
  {
    id: 'fintech-app',
    title: 'Digital Banking Mobile App',
    category: 'Fintech Development',
    client: 'SecureBank',
    description: 'Revolutionary mobile banking app with biometric security and AI-powered financial insights',
    challenge: 'Traditional bank needed to modernize their digital presence and compete with fintech startups',
    solution: 'Created a cutting-edge mobile app with advanced security, real-time transactions, and personalized financial advice',
    results: [
      '2M+ app downloads in first year',
      '85% user retention rate',
      '40% reduction in branch visits',
      'Winner of Best Banking App 2024'
    ],
    technologies: ['React Native', 'Python', 'PostgreSQL', 'AWS', 'TensorFlow', 'Blockchain'],
    images: [
      'https://via.placeholder.com/1200x800/0f4c75/white?text=Banking+App',
      'https://via.placeholder.com/1200x800/3282b8/white?text=Dashboard',
      'https://via.placeholder.com/1200x800/bbe1fa/white?text=Transactions'
    ],
    featured: true,
    year: 2024,
    duration: '10 months',
    teamSize: 15
  },
  {
    id: 'healthcare-platform',
    title: 'Telemedicine Platform',
    category: 'Healthcare Technology',
    client: 'HealthConnect',
    description: 'Comprehensive telemedicine platform connecting patients with healthcare providers globally',
    challenge: 'Healthcare provider needed HIPAA-compliant platform for remote consultations during pandemic',
    solution: 'Built secure video consultation platform with integrated EHR, prescription management, and AI diagnostics',
    results: [
      '500K+ consultations conducted',
      '95% patient satisfaction rate',
      'HIPAA compliance certified',
      'Reduced wait times by 70%'
    ],
    technologies: ['Vue.js', 'Express.js', 'MySQL', 'WebRTC', 'Socket.io', 'Google Cloud'],
    images: [
      'https://via.placeholder.com/1200x800/27ae60/white?text=Telemedicine',
      'https://via.placeholder.com/1200x800/2ecc71/white?text=Video+Call',
      'https://via.placeholder.com/1200x800/58d68d/white?text=EHR+System'
    ],
    featured: true,
    year: 2023,
    duration: '6 months',
    teamSize: 8
  },
  {
    id: 'logistics-dashboard',
    title: 'AI-Powered Logistics Dashboard',
    category: 'Enterprise Software',
    client: 'LogiFlow',
    description: 'Real-time logistics tracking and optimization platform with predictive analytics',
    challenge: 'Logistics company struggled with route optimization and real-time tracking across global operations',
    solution: 'Developed AI-powered dashboard with machine learning algorithms for route optimization and predictive maintenance',
    results: [
      '30% reduction in delivery times',
      '25% cost savings in fuel',
      'Real-time tracking of 10K+ vehicles',
      'Improved customer satisfaction by 60%'
    ],
    technologies: ['Angular', 'Python', 'TensorFlow', 'PostgreSQL', 'Docker', 'Kubernetes'],
    images: [
      'https://via.placeholder.com/1200x800/e74c3c/white?text=Logistics+Dashboard',
      'https://via.placeholder.com/1200x800/c0392b/white?text=Route+Optimization',
      'https://via.placeholder.com/1200x800/a93226/white?text=Analytics'
    ],
    featured: false,
    year: 2023,
    duration: '5 months',
    teamSize: 10
  },
  {
    id: 'edtech-platform',
    title: 'Interactive Learning Platform',
    category: 'Education Technology',
    client: 'EduTech Pro',
    description: 'Gamified learning platform with AI-powered personalized education paths',
    challenge: 'Education company wanted to create engaging online learning experience for K-12 students',
    solution: 'Built interactive platform with gamification, progress tracking, and adaptive learning algorithms',
    results: [
      '1M+ students enrolled',
      '40% improvement in test scores',
      '90% course completion rate',
      'Expanded to 25+ schools'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'AWS', 'Machine Learning'],
    images: [
      'https://via.placeholder.com/1200x800/9b59b6/white?text=Learning+Platform',
      'https://via.placeholder.com/1200x800/8e44ad/white?text=Student+Dashboard',
      'https://via.placeholder.com/1200x800/7d3c98/white?text=Gamification'
    ],
    featured: false,
    year: 2023,
    duration: '7 months',
    teamSize: 9
  },
  {
    id: 'real-estate-portal',
    title: 'Smart Real Estate Portal',
    category: 'PropTech',
    client: 'PropertyHub',
    description: 'AI-enhanced real estate platform with virtual tours and predictive pricing',
    challenge: 'Real estate company needed modern platform to compete with online property portals',
    solution: 'Created immersive platform with 360° virtual tours, AI price predictions, and smart matching algorithms',
    results: [
      '50K+ property listings',
      '200% increase in lead generation',
      'Virtual tours viewed 1M+ times',
      'Faster property sales by 45%'
    ],
    technologies: ['Next.js', 'Python', 'PostgreSQL', 'Three.js', 'AWS', 'Computer Vision'],
    images: [
      'https://via.placeholder.com/1200x800/f39c12/white?text=Real+Estate+Portal',
      'https://via.placeholder.com/1200x800/e67e22/white?text=Virtual+Tours',
      'https://via.placeholder.com/1200x800/d68910/white?text=Price+Prediction'
    ],
    featured: false,
    year: 2024,
    duration: '6 months',
    teamSize: 11
  }
];

export const services: Service[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    icon: '💻',
    description: 'Custom web applications built with cutting-edge technologies and best practices',
    features: [
      'Full-stack development',
      'Responsive design',
      'Performance optimization',
      'SEO implementation',
      'Progressive Web Apps',
      'API development'
    ],
    technologies: ['React', 'Next.js', 'Vue.js', 'Angular', 'Node.js', 'Python', 'PHP'],
    startingPrice: 25000,
    timeline: '4-12 weeks',
    portfolio: showcaseProjects.filter(p => p.category.includes('Development'))
  },
  {
    id: 'mobile-development',
    name: 'Mobile App Development',
    icon: '📱',
    description: 'Native and cross-platform mobile applications for iOS and Android',
    features: [
      'Native iOS & Android',
      'Cross-platform solutions',
      'UI/UX design',
      'Backend integration',
      'App store optimization',
      'Maintenance & support'
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Xamarin'],
    startingPrice: 50000,
    timeline: '8-16 weeks',
    portfolio: showcaseProjects.filter(p => p.technologies.includes('React Native'))
  },
  {
    id: 'ecommerce-solutions',
    name: 'E-Commerce Solutions',
    icon: '🛒',
    description: 'Complete e-commerce platforms that drive sales and enhance customer experience',
    features: [
      'Custom e-commerce platforms',
      'Payment gateway integration',
      'Inventory management',
      'Multi-vendor support',
      'Mobile commerce',
      'Analytics & reporting'
    ],
    technologies: ['Shopify', 'WooCommerce', 'Magento', 'Custom solutions'],
    startingPrice: 35000,
    timeline: '6-14 weeks',
    portfolio: showcaseProjects.filter(p => p.category.includes('E-Commerce'))
  },
  {
    id: 'enterprise-software',
    name: 'Enterprise Software',
    icon: '🏢',
    description: 'Scalable enterprise solutions that streamline business operations',
    features: [
      'Custom CRM systems',
      'ERP solutions',
      'Business automation',
      'Data analytics',
      'Cloud integration',
      'Legacy system modernization'
    ],
    technologies: ['Java', '.NET', 'Python', 'Microservices', 'Cloud platforms'],
    startingPrice: 75000,
    timeline: '12-24 weeks',
    portfolio: showcaseProjects.filter(p => p.category.includes('Enterprise'))
  },
  {
    id: 'ai-ml-solutions',
    name: 'AI & ML Solutions',
    icon: '🤖',
    description: 'Intelligent solutions powered by artificial intelligence and machine learning',
    features: [
      'Machine learning models',
      'Natural language processing',
      'Computer vision',
      'Predictive analytics',
      'Chatbots & virtual assistants',
      'Data science consulting'
    ],
    technologies: ['TensorFlow', 'PyTorch', 'OpenAI', 'AWS ML', 'Google AI'],
    startingPrice: 60000,
    timeline: '10-20 weeks',
    portfolio: showcaseProjects.filter(p => p.technologies.includes('TensorFlow'))
  },
  {
    id: 'digital-transformation',
    name: 'Digital Transformation',
    icon: '🚀',
    description: 'End-to-end digital transformation consulting and implementation',
    features: [
      'Digital strategy consulting',
      'Process automation',
      'Cloud migration',
      'Legacy modernization',
      'Change management',
      'Training & support'
    ],
    technologies: ['Cloud platforms', 'DevOps', 'Automation tools', 'Analytics'],
    startingPrice: 100000,
    timeline: '16-32 weeks',
    portfolio: showcaseProjects
  }
];

export const techStack = [
  { name: 'React', icon: '⚛️', category: 'Frontend' },
  { name: 'Next.js', icon: '▲', category: 'Frontend' },
  { name: 'Vue.js', icon: '💚', category: 'Frontend' },
  { name: 'Angular', icon: '🅰️', category: 'Frontend' },
  { name: 'Node.js', icon: '💚', category: 'Backend' },
  { name: 'Python', icon: '🐍', category: 'Backend' },
  { name: 'Java', icon: '☕', category: 'Backend' },
  { name: 'PHP', icon: '🐘', category: 'Backend' },
  { name: 'MongoDB', icon: '🍃', category: 'Database' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Database' },
  { name: 'MySQL', icon: '🐬', category: 'Database' },
  { name: 'Redis', icon: '📦', category: 'Database' },
  { name: 'AWS', icon: '☁️', category: 'Cloud' },
  { name: 'Google Cloud', icon: '☁️', category: 'Cloud' },
  { name: 'Docker', icon: '🐳', category: 'DevOps' },
  { name: 'Kubernetes', icon: '⚙️', category: 'DevOps' }
];

export const clientTestimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    position: 'CTO, TechMart Global',
    company: 'TechMart Global',
    content: 'Enegix transformed our business with their innovative e-commerce platform. The results exceeded our expectations with 300% growth in sales.',
    rating: 5,
    image: 'https://via.placeholder.com/80x80/4F46E5/white?text=SJ'
  },
  {
    id: '2',
    name: 'Michael Chen',
    position: 'CEO, SecureBank',
    company: 'SecureBank',
    content: 'The mobile banking app developed by Enegix revolutionized our customer experience. 2M+ downloads speak for themselves.',
    rating: 5,
    image: 'https://via.placeholder.com/80x80/059669/white?text=MC'
  },
  {
    id: '3',
    name: 'Dr. Amanda Rodriguez',
    position: 'Director, HealthConnect',
    company: 'HealthConnect',
    content: 'During the pandemic, Enegix\'s telemedicine platform was a lifesaver. HIPAA-compliant and incredibly user-friendly.',
    rating: 5,
    image: 'https://via.placeholder.com/80x80/DC2626/white?text=AR'
  },
  {
    id: '4',
    name: 'David Kim',
    position: 'Operations Manager, LogiFlow',
    company: 'LogiFlow',
    content: 'The AI-powered logistics dashboard reduced our delivery times by 30% and saved us 25% in fuel costs. Remarkable ROI!',
    rating: 5,
    image: 'https://via.placeholder.com/80x80/7C2D12/white?text=DK'
  }
];

export const companyStats = [
  { number: '500+', label: 'Projects Completed', icon: '🚀' },
  { number: '150+', label: 'Happy Clients', icon: '😊' },
  { number: '15+', label: 'Countries Served', icon: '🌍' },
  { number: '50+', label: 'Team Members', icon: '👥' },
  { number: '99.9%', label: 'Uptime Guarantee', icon: '⚡' },
  { number: '24/7', label: 'Support Available', icon: '🛟' }
];