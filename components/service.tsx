"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Plane, Database, Zap, Globe } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Building lightning-fast web apps using Next.js, React, and Tailwind CSS with modern UI/UX principles.",
    icon: <Code2 size={32} />,
    color: "text-cyber-primary",
    border: "group-hover:border-cyber-primary"
  },
  {
    title: "IoT Solutions",
    desc: "Designing smart systems with ESP32 & Arduino. Integrating sensors, automation, and real-time monitoring.",
    icon: <Cpu size={32} />,
    color: "text-cyber-secondary",
    border: "group-hover:border-cyber-secondary"
  },
  {
    title: "UAV & Drones",
    desc: "Configuring and simulating Tilt-Rotor UAVs using ArduPilot & Mission Planner for autonomous flight missions.",
    icon: <Plane size={32} />,
    color: "text-cyber-accent",
    border: "group-hover:border-cyber-accent"
  },
  {
    title: "Database Design",
    desc: "Structuring efficient databases using Prisma, Supabase, and SQL for scalable backend performance.",
    icon: <Database size={32} />,
    color: "text-purple-400",
    border: "group-hover:border-purple-400"
  },
];

const Services = () => {
  return (
    <section id="service" className="py-20 bg-cyber-black relative">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary">Expertise</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Combining software engineering with hardware mastery to create holistic digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`group p-6 bg-cyber-dark/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:bg-cyber-dark transition-all duration-300 ${item.border}`}
            >
              <div className={`mb-4 ${item.color} p-3 bg-slate-900/50 rounded-lg inline-block shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;