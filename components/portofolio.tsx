"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code, Cpu, Plane } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    title: "Fixed-Wing Racing Plane UAV",
    category: "Aeromodeling & Robotics",
    description: "This project is a Fixed-Wing Racing Plane UAV, meticulously designed for the Aeromodeling & Robotics category. It combines aerodynamic efficiency with high-torque propulsion to achieve maximum velocity and agility.Developing specialized tilt-rotor UAV configurations using ArduPilot and Mission Planner. Focused on aerodynamics and telemetry optimization.",
    image: "/MissionPlanner.png", // Ganti dengan foto drone Tuanku nanti
    tech: ["Micro Controler", "Mission Planner", "Fusion 360"],
    icon: <Plane size={20} />,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Smart Chicken Coop IoT",
    category: "Internet of Things",
    description: "Automated coop management system using ESP32 & ESP32-CAM. Features real-time monitoring, auto-feeding, and environmental control.",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=1000&auto=format&fit=crop", // Ganti foto IoT
    tech: ["ESP32", "C++", "IoT Platform"],
    icon: <Cpu size={20} />,
    color: "from-emerald-500 to-green-500"
  },
  {
    title: "Cyber Portfolio Web",
    category: "Web Development",
    description: "A futuristic personal portfolio built with Next.js 14 and Tailwind CSS. Features custom animations, dark mode, and responsive design.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    icon: <Code size={20} />,
    color: "from-purple-500 to-pink-500"
  }
];

const Portfolio = () => {
  return (
    <section id="portofolio" className="py-20 bg-cyber-black relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyber-accent text-sm tracking-widest uppercase font-medium">My Masterpieces</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-primary mx-auto rounded-full shadow-[0_0_10px_#A855F7]"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative rounded-xl bg-cyber-dark border border-slate-800 hover:border-cyber-primary/50 transition-all duration-300 overflow-hidden hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]"
            >
              
              <div className="h-48 overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20 z-10 group-hover:opacity-0 transition-opacity duration-300`}></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                
                <div className="absolute top-4 right-4 z-20 bg-cyber-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 flex items-center gap-2 text-xs font-medium text-slate-200">
                  {project.icon}
                  {project.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyber-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded bg-slate-800 text-cyber-accent border border-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                  <Link href="#" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <Github size={16} /> Code
                  </Link>
                  <Link href="#" className="flex items-center gap-2 text-sm text-cyber-secondary hover:text-cyber-primary transition-colors">
                    Live Demo <ExternalLink size={16} />
                  </Link>
                </div>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyber-primary/30 rounded-xl pointer-events-none transition-all duration-300"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;