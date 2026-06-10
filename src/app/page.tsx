"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { motion, Variants } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";
import Logo from "@/components/Logo";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Credentials from "@/components/Credentials";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.12;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.22;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2.3}>
      <MeshDistortMaterial
        color="#1d4ed8"
        attach="material"
        distort={0.35}
        speed={1.4}
        roughness={0.4}
        wireframe={true}
      />
    </Sphere>
  );
}

const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: delay, ease: "easeOut" }
  })
};

export default function PortfolioLanding() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white select-none selection:bg-blue-500/20 selection:text-blue-300">
      
      {/* Fixed Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-[#050505]/60 border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <Logo />
        <nav className="hidden md:flex space-x-8 text-xs font-mono uppercase tracking-widest text-gray-400">
          <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
          <a href="#credentials" className="hover:text-blue-400 transition-colors">Credentials</a>
        </nav>
        <a 
          href="#contact" 
          className="text-xs font-mono border border-blue-500/20 px-3 py-1.5 rounded bg-blue-500/5 text-blue-400 hover:bg-blue-500/10 transition-all"
        >
          Active // 2026
        </a>
      </header>

      {/* Global Canvas Overlay Background */}
      <div className="fixed inset-0 z-0 opacity-25 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[1, 4, 2]} intensity={0.7} />
          <AnimatedSphere />
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* Section 1: Hero Container */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-6 pt-16">
        <motion.div 
          custom={0.2} initial="hidden" animate="visible" variants={fadeInUpVariants}
          className="px-3 py-1 mb-5 rounded bg-white/5 border border-white/10 text-[10px] font-mono tracking-widest text-gray-400 uppercase"
        >
          Associate Product Engineer Intern @ DeltaX
        </motion.div>

        <motion.h1 
          custom={0.4} initial="hidden" animate="visible" variants={fadeInUpVariants}
          className="text-4xl md:text-7xl font-black tracking-tight text-white mb-3"
        >
          George Paul Tony C
        </motion.h1>

        <motion.h2 
          custom={0.6} initial="hidden" animate="visible" variants={fadeInUpVariants}
          className="text-lg md:text-2xl text-gray-300 font-medium max-w-2xl mb-6 px-4 leading-snug"
        >
          Full Stack Software Engineer & <span className="text-blue-500">Backend Specialist</span>
        </motion.h2>

        <motion.p 
          custom={0.8} initial="hidden" animate="visible" variants={fadeInUpVariants}
          className="max-w-xl text-gray-500 text-xs md:text-sm font-light leading-relaxed mb-10 px-2"
        >
          Designing core backend software configurations, executing fine-grained query loop optimizations, and implementing custom multi-agent intelligent processing routines.
        </motion.p>

        <motion.div 
          custom={1.0} initial="hidden" animate="visible" variants={fadeInUpVariants}
          className="flex space-x-4"
        >
          <a
            href="#experience"
            className="px-5 py-2.5 bg-blue-600 text-white text-xs font-mono uppercase tracking-wider rounded hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10"
          >
            Review Profile
          </a>
          <a
            href="mailto:cgeorgept18112004@gmail.com"
            className="px-5 py-2.5 bg-white/5 border border-white/10 text-gray-300 text-xs font-mono uppercase tracking-wider rounded hover:bg-white/10 hover:text-white transition-all"
          >
            Signal Intention
          </a>
        </motion.div>
      </section>

      {/* Main Structural Components Stacking Sequentially */}
      <Experience />
      <Skills />
      <Projects />
      <Credentials />

      {/* Footer Branding Component */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center text-[10px] font-mono text-gray-600 tracking-wider">
        &copy; 2026 GEORGE PAUL TONY C. ALL LOGICAL RIGHTS RESERVED.
      </footer>
    </div>
  );
}