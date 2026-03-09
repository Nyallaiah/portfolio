import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Server, Workflow, Database, Cpu } from 'lucide-react';

const InterstsData = [
  { icon: <BrainCircuit size={32} />, title: "Transformers", desc: "Attention mechanisms & vast seq-to-seq models." },
  { icon: <Workflow size={32} />, title: "LLMs & RAG", desc: "Grounding large language models with enterprise knowledge." },
  { icon: <Cpu size={32} />, title: "GANs", desc: "Generative adversarial networks for image synthesis." },
  { icon: <Database size={32} />, title: "Recommendation Systems", desc: "Collaborative filtering & matrix factorization algorithms." }
];

const Interests = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Research & <span className="text-secondary">Interests</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {InterstsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 text-center glass-hover flex flex-col items-center justify-center group"
            >
              <div className="text-primary mb-4 p-4 rounded-full bg-primary/10 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
