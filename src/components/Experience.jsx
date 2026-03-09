import React from 'react';
import { motion } from 'framer-motion';

const expData = [
  {
    role: "AI / ML Engineer Intern",
    company: "AppXcelerate Solutions Pvt. Ltd., Bangalore",
    date: "June 2025 – Present",
    desc: [
      "Built enterprise AI systems using Large Language Models.",
      "Designed RAG-based document intelligence platforms.",
      "Developed REST APIs using FastAPI and Flask.",
      "Deployed scalable AI services using AWS (S3, Lambda, EC2, SageMaker)."
    ]
  },
  {
    role: "B.Tech – Computer Science (AI & IPA)",
    company: "KL University, Guntur, India",
    date: "2022 – 2026",
    desc: [
      "Specialization in AI & Intelligent Process Automation.",
      "CGPA: 9.12+",
      "Developed scalable Full Stack and Deep Learning projects."
    ]
  },
  {
    role: "Intermediate (MPC)",
    company: "Sri Chaitanya Junior College, Repalle",
    date: "2020 – 2022",
    desc: [
      "Maths, Physics, Chemistry",
      "Score: 86%"
    ]
  },
  {
    role: "10th Class",
    company: "Bhashyam High School, Repalle",
    date: "2019 – 2020",
    desc: [
      "CGPA: 10.0"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Journey & <span className="text-primary">Experience</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-700 before:to-transparent">
          {expData.map((item, idx) => (
            <motion.div
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: idx * 0.2 }}
               className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,229,255,0.4)] z-10">
                 <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl glass-hover">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{item.role}</h3>
                  <span className="text-sm text-secondary font-mono">{item.date}</span>
                </div>
                <h4 className="text-md text-primary mb-4">{item.company}</h4>
                <ul className="list-none space-y-2">
                  {item.desc.map((d, i) => (
                    <li key={i} className="text-gray-400 text-sm relative pl-4 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-secondary before:rounded-full">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
