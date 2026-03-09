import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] group-hover:bg-primary/20 transition-all"></div>
            <h3 className="text-2xl font-bold mb-4 text-white">AI Engineer & Student</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I am a highly innovative AI/ML Engineer with strong expertise in machine learning, deep learning, and generative AI systems. Currently an AI Engineer Intern at AppXcelerate Solutions, I specialize in Large Language Models (LLMs), RAG architecture, and Cloud-Native AI deployment.
            </p>
            <p className="text-gray-300 leading-relaxed">
              With hands-on experience in building enterprise AI solutions, from conceptualization to production, I bridge the gap between cutting-edge AI research and robust engineering. I'm passionate about solving real-world problems and building scalable, intelligent automation systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              { title: 'Machine Learning & Deep Learning', desc: 'PyTorch, TensorFlow, Computer Vision, CNNs' },
              { title: 'Generative AI & NLP', desc: 'LLMs, RAG, LangChain, Prompt Engineering' },
              { title: 'Cloud & MLOps', desc: 'AWS (S3, Lambda, SageMaker), Docker, CI/CD' },
              { title: 'Full Stack Development', desc: 'React.js, Next.js, FastAPI, Flask' },
            ].map((focus, idx) => (
              <div key={idx} className="glass p-6 border-l-4 border-l-primary glass-hover">
                <h4 className="text-xl font-semibold mb-2 text-white">{focus.title}</h4>
                <p className="text-gray-400">{focus.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
