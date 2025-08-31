'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Calendar, Users, Code, TrendingUp, Award, Eye } from 'lucide-react';
import Image from 'next/image';
import { showcaseProjects } from '@/data/showcase';

export default function ProjectShowcase() {
  const featuredProjects = showcaseProjects.filter(project => project.featured);

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-3 text-blue-400 text-sm font-medium mb-6">
            <Award className="w-4 h-4 mr-2" />
            Featured Projects • Real Success Stories
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Our{' '}
            <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              Project Showcase
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover how we&apos;ve transformed businesses with innovative digital solutions. 
            Each project represents a unique challenge solved with cutting-edge technology.
          </p>
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="space-y-20">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Project Image */}
              <motion.div
                className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700 overflow-hidden">
                  {/* Browser Window */}
                  <div className="bg-slate-900 rounded-lg overflow-hidden">
                    <div className="flex items-center space-x-2 p-4 border-b border-slate-700">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="flex-1 bg-slate-800 rounded px-4 py-1 ml-4">
                        <span className="text-gray-400 text-sm">{project.client.toLowerCase().replace(/\s+/g, '')}.com</span>
                      </div>
                    </div>
                    
                    <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="rounded w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Floating Status Badge */}
                  <motion.div
                    className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>Live</span>
                  </motion.div>

                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl -z-10"></div>
                </div>
              </motion.div>

              {/* Project Details */}
              <motion.div
                className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {/* Project Category */}
                <div className="inline-block">
                  <span className="bg-gradient-to-r from-blue-500/20 to-teal-500/20 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {project.title}
                </h3>

                {/* Client Info */}
                <div className="flex items-center space-x-4 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{project.client}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{project.year}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Code className="w-4 h-4" />
                    <span className="text-sm">{project.duration}</span>
                  </div>
                </div>

                {/* Project Description */}
                <p className="text-lg text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Challenge & Solution */}
                <div className="space-y-4">
                  <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                    <h4 className="text-orange-400 font-semibold mb-2">Challenge</h4>
                    <p className="text-gray-300 text-sm">{project.challenge}</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                    <h4 className="text-green-400 font-semibold mb-2">Solution</h4>
                    <p className="text-gray-300 text-sm">{project.solution}</p>
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-3">
                  <h4 className="text-blue-400 font-semibold flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Key Results
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.results.map((result, resultIndex) => (
                      <motion.div
                        key={resultIndex}
                        className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-3"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: resultIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <span className="text-green-400 text-sm font-medium">{result}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="space-y-3">
                  <h4 className="text-purple-400 font-semibold">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-slate-800 border border-slate-600 text-gray-300 px-3 py-1 rounded-full text-sm font-medium hover:border-purple-500/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  {project.liveUrl && (
                    <motion.button
                      className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center group"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="mr-2 w-4 h-4 group-hover:rotate-12 transition-transform" />
                      View Live Project
                    </motion.button>
                  )}
                  <motion.button
                    className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye className="mr-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                    Case Study
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.button
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center mx-auto group shadow-lg shadow-purple-500/25"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <p className="text-gray-400 mt-4">
            Explore our complete portfolio of {showcaseProjects.length}+ successful projects
          </p>
        </motion.div>
      </div>
    </section>
  );
}