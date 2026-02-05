"use client";

import React from "react";
import { motion } from "framer-motion";
import { Gamepad2, Wand2, Cpu, Music } from "lucide-react";

const hobbies = [
  {
    title: "Strategic Gaming",
    desc: "Building complex metropolises and managing logistics in city-building simulations like TheoTown.",
    icon: <Gamepad2 size={28} />,
    color: "bg-blue-500",
    delay: 0.1
  },
  {
    title: "Fantasy Lore",
    desc: "Delving into magical worlds and spell mechanics, exploring the depth of fantasy universes.",
    icon: <Wand2 size={28} />,
    color: "bg-purple-500",
    delay: 0.2
  },
  {
    title: "Electronics Tinkering",
    desc: "Experimenting with microcontrollers and sensors to bring hardware ideas to life.",
    icon: <Cpu size={28} />,
    color: "bg-emerald-500",
    delay: 0.3
  },
  {
    title: "Digital Art & Music",
    desc: "Finding inspiration in cyberpunk aesthetics and synthwave rhythms while coding.",
    icon: <Music size={28} />,
    color: "bg-pink-500",
    delay: 0.4
  }
];

const Hobbies = () => {
  return (
    <section id="hobbies" className="py-20 relative bg-cyber-dark/30">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Beyond the <span className="text-cyber-accent">Code</span>
          </h2>
          <p className="text-slate-400">What keeps my creative core running.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: hobby.delay }}
              className="relative group bg-cyber-black border border-slate-800 p-6 rounded-2xl hover:border-cyber-primary/50 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${hobby.color}`}></div>
              
              <div className={`w-12 h-12 rounded-lg ${hobby.color} flex items-center justify-center mb-4 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                {hobby.icon}
              </div>
              
              <h3 className="text-lg font-bold text-slate-200 mb-2">{hobby.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-300 transition-colors">
                {hobby.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hobbies;