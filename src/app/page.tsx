"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { motion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";

// 3D Animated Sphere Component representing backend nodes/architecture
function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2.2}>
      <MeshDistortMaterial
        color="#3b82f6" // Professional tech blue
        attach="material"
        distort={0.4}
        speed={1.5}
        roughness={0.2}
        wireframe={true}
      />
    </Sphere>
  );
}

export default function MaintenancePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 2, 2]} intensity={1} />
          <AnimatedSphere />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
            George Paul Tony C
          </h1>
          <h2 className="text-xl md:text-2xl text-blue-400 font-medium mb-6">
            Full Stack Software Engineer | Backend Specialist
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm md:text-base leading-relaxed mb-10">
            Building scalable web applications with Java, Spring Boot, React, and AI. <br />
            Currently an Associate Product Engineer Intern at <span className="text-green-700 font-bold">DeltaX</span> <br />
            <span className="inline-block mt-4 text-white font-semibold tracking-wide border-b border-blue-500 pb-1">
              Portfolio undergoing architectural rewrite.
            </span>
          </p>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mt-4"
        >
          <a
            href="mailto:cgeorgept18112004@gmail.com"
            className="px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors duration-300 font-medium text-sm"
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/george-paul-tony-c-794546311?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-300 font-medium text-sm shadow-lg shadow-blue-500/30"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/George-Paul-Tony-C" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors duration-300 font-medium text-sm"
          >
            GitHub
          </a>
        </motion.div>
      </div>
    </main>
  );
}