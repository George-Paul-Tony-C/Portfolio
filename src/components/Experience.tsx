"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Associate Product Engineer Intern",
    company: "DeltaX",
    period: "January 2026 – Present",
    highlights: [
      "Contributing to the development and maintenance of enterprise-scale advertising technology products.",
      "Working on software development, debugging, feature enhancements, and performance optimization.",
      "Collaborating with cross-functional teams to deliver scalable and reliable product solutions.",
      "Participating in code reviews, issue resolution, testing, and agile development processes.",
      "Gaining hands-on experience with production-grade systems, backend services, APIs, and databases."
    ],
    current: true
  },
  {
    role: "Web Development Intern",
    company: "Arjun Vision Tech Solutions",
    period: "June 2024 – July 2024",
    highlights: [
      "Developed high-throughput REST APIs and worked extensively on scalable e-commerce architecture.",
      "Implemented streamlined product and category management system components.",
      "Handled database integrations, active code reviews, and cross-functional team collaborations."
    ],
    current: false
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Professional Experience
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Engineering reliable solutions across enterprise platforms and production-scale systems.
        </p>
      </motion.div>

      <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative"
          >
            {/* Timeline node marker */}
            <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-4 border-[#060606] ${exp.current ? 'bg-blue-500 shadow-lg shadow-blue-500/50' : 'bg-gray-600'}`} />
            
            <div className="p-6 bg-[#0d0d0d]/60 border border-white/5 rounded-xl backdrop-blur-sm hover:border-white/10 transition-colors">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <p className="text-blue-400 font-medium text-sm mt-0.5">{exp.company}</p>
                </div>
                <span className="text-xs font-mono text-gray-500 mt-2 md:mt-0 px-2.5 py-1 bg-white/5 border border-white/5 rounded-md self-start">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-gray-400 list-disc list-inside">
                {exp.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="leading-relaxed">
                    <span className="text-gray-300 ml-1">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}