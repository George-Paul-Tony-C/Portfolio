"use client";

import { motion } from "framer-motion";

export default function Credentials() {
  return (
    <section id="credentials" className="py-24 px-6 max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
      
      {/* Education & Achievements Column */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 tracking-tight">Education</h2>
          <div className="p-6 bg-[#0d0d0d]/60 border border-white/5 rounded-xl space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Saveetha Engineering College</h3>
              <p className="text-sm text-blue-400">Bachelor of Engineering — Computer Science and Engineering</p>
              <div className="flex justify-between items-center text-xs text-gray-500 font-mono mt-2">
                <span>CGPA: 8.74</span>
                <span>2022 - 2026</span>
              </div>
            </div>
            <div className="border-t border-white/5 pt-3">
              <h4 className="text-sm font-semibold text-gray-300">Don Bosco Hr. Sec. School</h4>
              <div className="flex justify-between text-xs text-gray-500 font-mono mt-1">
                <span>HSC: 81.1%</span>
                <span>SSLC: 93.8%</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 tracking-tight">Achievements & Leadership</h2>
          <div className="p-6 bg-[#0d0d0d]/60 border border-white/5 rounded-xl space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-sm font-semibold text-white">TCS CodeVita</h4>
                <p className="text-xs text-gray-400">Round 2 Coding Candidate</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Technical</span>
            </div>
            <div className="flex justify-between items-start border-t border-white/5 pt-3">
              <div>
                <h4 className="text-sm font-semibold text-white">Chess (Divisional Level)</h4>
                <p className="text-xs text-gray-400">Zonal 1st Place | District 2nd Place</p>
              </div>
              <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">Sports</span>
            </div>
            <div className="flex justify-between items-start border-t border-white/5 pt-3">
              <div>
                <h4 className="text-sm font-semibold text-white">Scouts Captain & Internship Leader</h4>
                <p className="text-xs text-gray-400">Commanded functional peer clusters and event management tracks</p>
              </div>
              <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">Leadership</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Certifications Column */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col justify-between"
      >
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 tracking-tight">Verified Technical Certifications</h2>
          <div className="space-y-3">
            {[
              "IBM DevOps & Software Engineering Professional Certificate",
              "Google Cloud Engineer Learning Track",
              "Meta Front-End Development Specialization",
              "Meta JavaScript Programming",
              "IBM Cloud Computing Foundations"
            ].map((cert, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#0d0d0d]/60 border border-white/5 rounded-xl flex items-center justify-between group hover:border-white/10 transition-colors"
              >
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {cert}
                </span>
                <svg className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Integrated Clean Contact Block */}
        <div id="contact" className="mt-8 p-6 bg-gradient-to-r from-blue-900/10 to-transparent border border-blue-500/10 rounded-xl">
          <h4 className="text-base font-bold text-white mb-2">Let's build something deterministic.</h4>
          <p className="text-xs text-gray-400 mb-4 font-light">Available for systems consulting and backend architecture roles.</p>
          <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400">
            <a href="mailto:cgeorgept18112004@gmail.com" className="hover:text-white transition-colors">cgeorgept18112004@gmail.com</a>
            <span>Chennai, TN, India</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}