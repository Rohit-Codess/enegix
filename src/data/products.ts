import { Product, ProductCategory } from '@/types/product';
import { generatePlaceholderImage } from '@/lib/utils';

export const productCategories: ProductCategory[] = [
  { id: 'web-design', name: 'Web Design', icon: '🎨', count: 25 },
  { id: 'web-development', name: 'Web Development', icon: '💻', count: 30 },
  { id: 'mobile-apps', name: 'Mobile Apps', icon: '📱', count: 15 },
  { id: 'e-commerce', name: 'E-Commerce', icon: '🛒', count: 20 },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: '📊', count: 18 },
  { id: 'seo-services', name: 'SEO Services', icon: '🔍', count: 12 },
];

export const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Premium E-Commerce Website',
    category: 'e-commerce',
    price: 89999,
    originalPrice: 149999,
    description: 'Complete e-commerce solution with advanced features, payment gateway integration, and responsive design.',
    features: [
      'Responsive Design',
      'Payment Gateway Integration',
      'Admin Dashboard',
      'SEO Optimized',
      'Mobile App Integration',
      '24/7 Support'
    ],
    rating: 4.8,
    reviews: 156,
    images: [
      generatePlaceholderImage(600, 600, 'E-Commerce Site'),
      generatePlaceholderImage(600, 600, 'Admin Panel'),
      generatePlaceholderImage(600, 600, 'Mobile View')
    ],
    badge: 'Best Seller',
    inStock: true,
    deliveryTime: '7-10 business days',
    specifications: {
      'Platform': 'React.js + Node.js',
      'Database': 'MongoDB',
      'Hosting': '1 Year Free',
      'Support': '24/7 Premium',
      'Updates': 'Lifetime',
      'Customization': 'Unlimited'
    },
    benefits: [
      'Increase sales by 300%',
      'Mobile-first approach',
      'Lightning fast loading',
      'SEO ready structure'
    ]
  },
  {
    id: '2',
    name: 'Corporate Website Package',
    category: 'web-design',
    price: 45999,
    originalPrice: 79999,
    description: 'Professional corporate website with modern design, CMS integration, and business tools.',
    features: [
      'Professional Design',
      'Content Management',
      'Contact Forms',
      'Google Analytics',
      'Social Media Integration',
      'Email Marketing'
    ],
    rating: 4.7,
    reviews: 89,
    images: [
      generatePlaceholderImage(600, 600, 'Corporate Site'),
      generatePlaceholderImage(600, 600, 'About Page'),
      generatePlaceholderImage(600, 600, 'Services')
    ],
    badge: 'Popular',
    inStock: true,
    deliveryTime: '5-7 business days',
    specifications: {
      'Pages': '10-15 Pages',
      'Design': 'Custom Design',
      'CMS': 'WordPress/Custom',
      'Hosting': '1 Year Free',
      'Domain': 'Free .com',
      'Maintenance': '6 Months Free'
    },
    benefits: [
      'Professional brand image',
      'Lead generation ready',
      'Mobile responsive',
      'Fast loading speed'
    ]
  },
  {
    id: '3',
    name: 'Mobile App Development',
    category: 'mobile-apps',
    price: 124999,
    originalPrice: 199999,
    description: 'Native mobile app development for iOS and Android with modern UI/UX and backend integration.',
    features: [
      'Native iOS & Android',
      'Backend Integration',
      'Push Notifications',
      'Offline Capability',
      'Analytics Dashboard',
      'App Store Deployment'
    ],
    rating: 4.9,
    reviews: 67,
    images: [
      generatePlaceholderImage(600, 600, 'Mobile App UI'),
      generatePlaceholderImage(600, 600, 'Features'),
      generatePlaceholderImage(600, 600, 'Dashboard')
    ],
    badge: 'Premium',
    inStock: true,
    deliveryTime: '15-20 business days',
    specifications: {
      'Platforms': 'iOS + Android',
      'Backend': 'Node.js/Python',
      'Database': 'PostgreSQL/MongoDB',
      'Deployment': 'App Store + Play Store',
      'Support': '1 Year',
      'Updates': '6 Months Free'
    },
    benefits: [
      'Reach mobile audience',
      'Increase user engagement',
      'Native performance',
      'Push notification marketing'
    ]
  },
  {
    id: '4',
    name: 'Digital Marketing Suite',
    category: 'digital-marketing',
    price: 29999,
    originalPrice: 49999,
    description: 'Complete digital marketing package including SEO, social media marketing, and PPC campaigns.',
    features: [
      'SEO Optimization',
      'Social Media Marketing',
      'PPC Campaigns',
      'Content Marketing',
      'Email Marketing',
      'Analytics & Reporting'
    ],
    rating: 4.6,
    reviews: 234,
    images: [
      generatePlaceholderImage(600, 600, 'Marketing Dashboard'),
      generatePlaceholderImage(600, 600, 'Analytics'),
      generatePlaceholderImage(600, 600, 'Campaigns')
    ],
    badge: 'Trending',
    inStock: true,
    deliveryTime: '3-5 business days',
    specifications: {
      'Duration': '6 Months',
      'Platforms': 'Google, Facebook, Instagram',
      'Keywords': '50+ Target Keywords',
      'Reports': 'Monthly Detailed Reports',
      'Support': 'Dedicated Manager',
      'Strategy': 'Custom Marketing Plan'
    },
    benefits: [
      'Increase online visibility',
      'Generate quality leads',
      'Improve brand awareness',
      'Higher ROI guaranteed'
    ]
  },
  {
    id: '5',
    name: 'Web Application Development',
    category: 'web-development',
    price: 149999,
    originalPrice: 249999,
    description: 'Custom web application development with modern frameworks, database integration, and scalable architecture.',
    features: [
      'Custom Development',
      'Database Design',
      'API Integration',
      'User Authentication',
      'Admin Panel',
      'Cloud Deployment'
    ],
    rating: 4.8,
    reviews: 92,
    images: [
      generatePlaceholderImage(600, 600, 'Web Application'),
      generatePlaceholderImage(600, 600, 'Admin Panel'),
      generatePlaceholderImage(600, 600, 'API Dashboard')
    ],
    badge: 'Enterprise',
    inStock: true,
    deliveryTime: '20-25 business days',
    specifications: {
      'Framework': 'React.js/Vue.js/Angular',
      'Backend': 'Node.js/Python/PHP',
      'Database': 'MySQL/PostgreSQL/MongoDB',
      'Hosting': 'AWS/Google Cloud',
      'Security': 'SSL + Advanced Security',
      'Scalability': 'Auto-scaling Ready'
    },
    benefits: [
      'Streamline business processes',
      'Improve operational efficiency',
      'Scalable architecture',
      'Enhanced user experience'
    ]
  },
  {
    id: '6',
    name: 'SEO Optimization Package',
    category: 'seo-services',
    price: 19999,
    originalPrice: 34999,
    description: 'Comprehensive SEO package to improve search engine rankings and organic traffic.',
    features: [
      'Keyword Research',
      'On-Page Optimization',
      'Technical SEO',
      'Link Building',
      'Content Optimization',
      'Monthly Reports'
    ],
    rating: 4.7,
    reviews: 178,
    images: [
      generatePlaceholderImage(600, 600, 'SEO Dashboard'),
      generatePlaceholderImage(600, 600, 'Rankings'),
      generatePlaceholderImage(600, 600, 'Analytics')
    ],
    badge: 'Value Pack',
    inStock: true,
    deliveryTime: '2-3 business days',
    specifications: {
      'Duration': '3 Months',
      'Keywords': '25+ Keywords',
      'Backlinks': '50+ Quality Backlinks',
      'Reports': 'Weekly Progress Reports',
      'Tools': 'Premium SEO Tools',
      'Support': 'Email + Phone'
    },
    benefits: [
      'Rank higher on Google',
      'Increase organic traffic',
      'Better online visibility',
      'Long-term results'
    ]
  }
];

export const getProductsByCategory = (categoryId: string): Product[] => {
  return featuredProducts.filter(product => product.category === categoryId);
};

export const getProductById = (productId: string): Product | undefined => {
  return featuredProducts.find(product => product.id === productId);
};