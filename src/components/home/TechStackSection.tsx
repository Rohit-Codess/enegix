'use client';

import { motion } from 'framer-motion';
import { Code, Database, Globe, Zap, Shield, TrendingUp } from 'lucide-react';

const techStack = [
  { name: 'React.js', icon: '⚛️', category: 'Frontend' },
  { name: 'Next.js', icon: '▲', category: 'Framework' },
  { name: 'React Native', icon: '📱', category: 'Mobile' },
  { name: 'Vue.js', icon: '💚', category: 'Frontend' },
  { name: 'TypeScript', icon: '📘', category: 'Language' },
  { name: 'JavaScript', icon: '💛', category: 'Language' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'Styling' },
  { name: 'WordPress', icon: '📝', category: 'CMS' },
  { name: 'MongoDB', icon: '🍃', category: 'Database' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Database' },
  { name: 'Java', icon: '☕', category: 'Backend' },
  { name: 'MySQL', icon: '🐬', category: 'Database' },
];

const countries = [
  { name: 'Thailand', flag: '🇹🇭', clients: 15 },
  { name: 'Vietnam', flag: '🇻🇳', clients: 8 },
  { name: 'Cambodia', flag: '🇰🇭', clients: 5 },
  { name: 'Laos', flag: '🇱🇦', clients: 3 },
  { name: 'Myanmar', flag: '🇲🇲', clients: 4 },
  { name: 'India', flag: '🇮🇳', clients: 25 },
  { name: 'Australia', flag: '🇦🇺', clients: 12 },
  { name: 'Sri Lanka', flag: '🇱🇰', clients: 7 },
];

export default function TechStackSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Countries We Serve */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Countries We Proudly Serve
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Delivering exceptional digital solutions to clients across multiple countries
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {countries.map((country, index) => (
              <motion.div
                key={country.name}
                className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="text-4xl mb-2">{country.flag}</div>
                <h3 className="font-semibold text-gray-800 text-sm">{country.name}</h3>
                <p className="text-xs text-gray-600">{country.clients} clients</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Tech Stack
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Cutting-edge technologies and frameworks that power your success
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{tech.name}</h3>
                <p className="text-xs text-gray-600">{tech.category}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <button className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Start Your Project
            </button>
          </motion.div>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Why Choose Enegix Web Solutions?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'We analyze your business needs and goals',
                icon: Globe,
                color: 'from-blue-500 to-blue-600'
              },
              {
                step: '02',
                title: 'Planning',
                description: 'Strategic planning and architecture design',
                icon: Code,
                color: 'from-green-500 to-green-600'
              },
              {
                step: '03',
                title: 'Preparation',
                description: 'Setting up development environment and tools',
                icon: Database,
                color: 'from-purple-500 to-purple-600'
              },
              {
                step: '04',
                title: 'Implementation',
                description: 'Development with latest technologies',
                icon: Zap,
                color: 'from-yellow-500 to-yellow-600'
              },
              {
                step: '05',
                title: 'Growth',
                description: 'Scaling and optimizing for performance',
                icon: TrendingUp,
                color: 'from-red-500 to-red-600'
              },
              {
                step: '06',
                title: 'Refinement',
                description: 'Continuous improvement and maintenance',
                icon: Shield,
                color: 'from-teal-500 to-teal-600'
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="relative bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center mb-6`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-4 right-4 text-6xl font-bold text-gray-100">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}