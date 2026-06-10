"use client";

import { motion } from "framer-motion";

const majorProjects = [
  {
    title: "AI-Powered Personalized Learning Platform",
    description: "Flagship system engineered with a multi-agent AI architecture to track learning progress, perform deep skill gap analysis, and output tailored educational recommendations.",
    tech: ["React", "Node.js", "Express", "Flask", "MongoDB", "Gemini API"],
    highlights: ["Multi-agent system validation", "Skill gap analysis models", "Corporate training optimizations"]
  },
  {
    title: "House Sharing Platform",
    description: "Full-stack rental property application optimized for performance. Features multi-role authentication workflows and real-time availability processing loops.",
    tech: ["Spring Boot", "React", "MySQL", "JPA/Hibernate"],
    highlights: ["Binary Search query optimization", "Real-time state tracking", "Secure JWT authentication"]
  },
  {
    title: "Personal Assistant Platform",
    description: "High-utility productivity application managing secure cloud file uploads, multi-category relational data mapping, and granular task workflows.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    highlights: ["SQL JOIN optimization profiles", "Granular CRUD operations", "Optimized file stream handling"]
  }
];

const upcomingProjects = [
  "Bus Ticketing & Payment System (MERN)",
  "Automated Attendance Tracker",
  "Cab Booking Platform",
  "Scalable LMS Platform",
  "Smart Home Concepts Container"
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Featured Engineering Systems
        </h2>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
          Demonstrating architectural design patterns, intelligent systems, and targeted performance optimizations.
        </p>
      </motion.div>

      {/* Flagship Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {majorProjects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col p-6 bg-[#0d0d0d]/80 border border-white/5 rounded-xl backdrop-blur-sm justify-between hover:border-blue-500/30 transition-all duration-300 group"
          >
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-3">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6 font-light">
                {project.description}
              </p>
              <div className="space-y-2 mb-6">
                {project.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-center text-xs text-gray-300 font-medium">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                    {h}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
              {project.tech.map((t, tIdx) => (
                <span key={tIdx} className="px-2 py-0.5 text-[10px] font-mono bg-white/5 text-gray-400 rounded">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Ongoing Breadth Track */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="p-6 bg-[#0d0d0d]/30 border border-white/5 rounded-xl backdrop-blur-sm"
      >
        <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400 mb-4">
          Ongoing Systems Development & Breadth Track
        </h3>
        <div className="flex flex-wrap gap-3">
          {upcomingProjects.map((proj, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 text-xs bg-white/5 border border-white/5 text-gray-400 rounded-md font-mono"
            >
              {proj}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}