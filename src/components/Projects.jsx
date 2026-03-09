import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    title: 'UAE Legal Legislation AI Chatbot',
    tech: ['Python', 'LangChain', 'FastAPI', 'AWS', 'Vector DBs'],
    category: 'AI',
    description: 'Enterprise AI system using RAG architecture for semantic search across 10,000+ legal documents.',
  },
  {
    title: 'Brain Tumor Classification System',
    tech: ['TensorFlow', 'Keras', 'Flask', 'Explainable AI'],
    category: 'AI',
    description: 'Deep learning model for CT and MRI medical image classification using CNN and VGG16 with Grad-CAM explainability.',
  },
  {
    title: 'Cancer Stage Prediction System',
    tech: ['SVM', 'AWS SageMaker', 'Docker', 'RDS'],
    category: 'AI',
    description: 'Machine learning system deployed on AWS cloud for real-time cancer stage prediction.',
  },
  {
    title: 'OCR Automation System',
    tech: ['Tesseract OCR', 'Deep Learning', 'Python'],
    category: 'AI',
    description: 'AI pipeline to extract product attributes and critical data from images with deep learning enhancements.',
  },
  {
    title: 'Smart City Platform',
    tech: ['Django', 'Python', 'PostgreSQL', 'MySQL'],
    category: 'Web',
    description: 'Full stack web application engineered for centralized smart city management operations.',
  },
  {
    title: 'Tourism & Hospitality System',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    category: 'Web',
    description: 'Comprehensive MERN stack application handling booking and hospitality operations.',
  },
  {
    title: 'Courier Management System',
    tech: ['MERN Stack', 'Google Maps API'],
    category: 'Web',
    description: 'Real-time logistics tracking application featuring dynamic route visualization via Google Maps.',
  },
  {
    title: 'Job Portal System',
    tech: ['Spring Boot', 'AngularJS'],
    category: 'Web',
    description: 'Professional hiring platform facilitating seamless connections between recruiters and applicants.',
  },
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'AI', 'Web', 'Cloud'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-8"></div>
          
          <div className="flex justify-center gap-4 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full border transition-all ${
                  filter === cat 
                  ? 'bg-primary text-black border-primary font-semibold shadow-[0_0_15px_rgba(0,229,255,0.4)]' 
                  : 'glass text-gray-300 border-gray-700 hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                className="glass rounded-2xl p-6 flex flex-col h-full group glass-hover relative overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-secondary/20 transition-all"></div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="p-3 glass rounded-xl text-primary">
                    <Code size={24} />
                  </div>
                  <div className="flex gap-3">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors"><ExternalLink size={20} /></a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow relative z-10">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="text-xs font-mono text-secondary bg-secondary/10 px-2 py-1 rounded-md border border-secondary/20">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
