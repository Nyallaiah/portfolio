import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/20 via-background to-background"></div>
      
      {/* Floating particles background (simulated with CSS for now) */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-[20%] left-[10%] w-32 h-32 bg-primary rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute top-[40%] right-[20%] w-48 h-48 bg-secondary rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full border border-primary/30 glass mb-6 mt-20"
        >
          <span className="text-sm text-primary font-medium tracking-wide">AVAILABLE FOR WORK</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">Yallaiah</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-4xl font-semibold text-gray-300 mb-6"
        >
          AI Engineer | AI/ML Developer | LLM Engineer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Building Intelligent Systems with AI, Cloud, and Modern Web Technologies. Empowering enterprise applications using LLMs, RAG, and scalable ML pipelines.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#projects" className="px-8 py-3 rounded-full bg-primary text-black font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,229,255,0.5)]">
            View Projects <ArrowRight size={18} />
          </a>
          <a href="/Nallapati Yallaiah-Experience.pdf" target="_blank" className="px-8 py-3 rounded-full border border-gray-600 glass hover:border-primary/50 text-white transition-all flex items-center justify-center gap-2 glass-hover">
            <Download size={18} /> Download Resume
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full border border-gray-600 glass hover:border-secondary/50 text-white transition-all flex items-center justify-center gap-2 glass-hover">
            <Mail size={18} /> Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
