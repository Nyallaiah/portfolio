import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Artificial Intelligence',
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'OCR Systems'],
  },
  {
    category: 'Generative AI',
    skills: ['LLMs', 'RAG', 'LangChain', 'LangGraph', 'Vector Databases', 'Prompt Engineering'],
  },
  {
    category: 'Frameworks',
    skills: ['TensorFlow', 'PyTorch', 'Keras', 'OpenCV', 'Scikit-learn'],
  },
  {
    category: 'Backend & Web',
    skills: ['Python', 'FastAPI', 'Flask', 'Django', 'React.js', 'Node.js', 'Spring Boot'],
  },
  {
    category: 'Cloud & Database',
    skills: ['AWS', 'Docker', 'MLOps', 'MongoDB', 'PostgreSQL', 'MySQL', 'Amazon RDS'],
  },
  {
    category: 'Programming',
    skills: ['Python', 'Java', 'C', 'JavaScript', 'HTML/CSS'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-secondary">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass p-8 glass-hover group"
            >
              <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 group-hover:from-white group-hover:to-primary transition-all">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 text-sm bg-background/50 border border-gray-700 rounded-full text-gray-300 group-hover:border-primary/30 transition-all hover:bg-primary/10 hover:text-primary cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
