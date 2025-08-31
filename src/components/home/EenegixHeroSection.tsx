'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Award, Eye, Code, Smartphone, ShoppingCart, Brain, Rocket, Users } from 'lucide-react';
import { companyStats } from '@/data/showcase';

export default function EenegixHeroSection() {
  const showcaseCategories = [
    { icon: Code, name: 'Web Development', color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
    { icon: Smartphone, name: 'Mobile Apps', color: 'text-green-400', bgColor: 'bg-green-500/10' },
    { icon: ShoppingCart, name: 'E-Commerce', color: 'text-purple-400', bgColor: 'bg-purple-500/10' },
    { icon: Brain, name: 'AI Solutions', color: 'text-orange-400', bgColor: 'bg-orange-500/10' },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center bg-gradient-to-r from-blue-500/10 to-teal-500/10 border border-blue-500/20 rounded-full px-6 py-3 text-blue-400 text-sm font-medium"
            >
              <Eye className="w-4 h-4 mr-2" />
              Portfolio Showcase • Live Projects
              <Star className="w-4 h-4 ml-2 fill-current animate-pulse" />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold text-white leading-tight"
            >
              Enegix Web Solutions{' '}
              <span className="bg-gradient-to-r from-blue-400 via-teal-400 to-purple-400 bg-clip-text text-transparent">
                Showcase
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed max-w-2xl"
            >
              Explore our portfolio of cutting-edge digital solutions that have transformed businesses worldwide. 
              From enterprise platforms to AI-powered applications, discover innovation at its finest.
            </motion.p>

            {/* Showcase Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="grid grid-cols-2 gap-4"
            >
              {showcaseCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`flex items-center space-x-3 ${category.bgColor} rounded-lg px-4 py-3 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 cursor-pointer group`}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <category.icon className={`w-5 h-5 ${category.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">{category.name}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button 
                className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center group shadow-lg shadow-blue-500/25"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Rocket className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                Explore Projects
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button 
                className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center group hover:bg-slate-800/50"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo Reel
              </motion.button>
            </motion.div>

            {/* Live Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {companyStats.slice(0, 3).map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center bg-slate-800/30 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition-all duration-300 group"
                  whileHover={{ y: -5 }}
                >
                  <motion.div 
                    className="text-3xl mb-2"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {stat.icon}
                  </motion.div>
                  <div className="text-3xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Showcase Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Showcase Display */}
              <motion.div
                className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Browser Window */}
                <div className="bg-slate-900 rounded-lg overflow-hidden">
                  <div className="flex items-center space-x-2 p-4 border-b border-slate-700">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div className="flex-1 bg-slate-800 rounded px-4 py-1 ml-4">
                      <span className="text-gray-400 text-sm">enegix-showcase.com</span>
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-bold text-lg">Live Project Dashboard</h3>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-400 text-sm">Live</span>
                      </div>
                    </div>
                    
                    {/* Project Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      {showcaseCategories.map((category, index) => (
                        <motion.div
                          key={category.name}
                          className={`${category.bgColor} rounded-lg p-4 border border-slate-700`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 + index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <category.icon className={`w-6 h-6 ${category.color} mb-2`} />
                          <div className="text-white text-sm font-medium mb-1">{category.name}</div>
                          <div className="text-gray-400 text-xs">12+ Projects</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Project Cards */}
              <motion.div
                className="absolute -top-8 -right-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-4 shadow-2xl border border-blue-500/20"
                animate={{ 
                  y: [-10, 10, -10],
                  rotate: [0, 2, 0]
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6 text-white" />
                  <div>
                    <div className="text-white font-semibold text-sm">TechMart Global</div>
                    <div className="text-blue-200 text-xs">E-Commerce Platform</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 bg-gradient-to-r from-teal-600 to-teal-700 rounded-xl p-4 shadow-2xl border border-teal-500/20"
                animate={{ 
                  y: [10, -10, 10],
                  rotate: [0, -2, 0]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <div className="flex items-center space-x-3">
                  <Award className="w-6 h-6 text-white" />
                  <div>
                    <div className="text-white font-semibold text-sm">Award Winner</div>
                    <div className="text-teal-200 text-xs">Best App 2024</div>
                  </div>
                </div>
              </motion.div>

              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-2xl transform -rotate-2 scale-110 -z-20"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <motion.div 
            className="w-1 h-3 bg-gradient-to-b from-blue-400 to-teal-400 rounded-full mt-2"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}