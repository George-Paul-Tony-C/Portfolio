"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend & Systems",
    skills: ["Spring Boot", "Node.js", "Express.js", "REST APIs", ".NET Core", "Flask"],
    color: "border-blue-500/20 text-blue-400"
  },
  {
    title: "Languages",
    skills: ["Java", "C#", "Python", "JavaScript", "SQL", "C++", "C"],
    color: "border-emerald-500/20 text-emerald-400"
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    color: "border-purple-500/20 text-purple-400"
  },
  {
    title: "Databases & Cloud",
    skills: ["MySQL", "MongoDB", "SQL Server", "JPA/Hibernate", "Google Cloud", "Git/GitHub"],
    color: "border-amber-500/20 text-amber-400"
  },
  {
    title: "Core CS & Design",
    skills: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "System Design"],
    color: "border-cyan-500/20 text-cyan-400"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Technical Capabilities
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          A comprehensive breakdown of architectural stacks, programming languages, and core engineering foundations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.15)" }}
            className={`p-6 bg-[#0d0d0d]/80 border rounded-xl backdrop-blur-sm transition-all duration-300`}
          >
            <h3 className="text-lg font-semibold text-white mb-4 border-b border-white/5 pb-2">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-md hover:border-blue-500/40 hover:bg-blue-500/5 transition-all text-gray-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}