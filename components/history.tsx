"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Calendar, MapPin, ChevronDown } from "lucide-react";

const educationData = [
  {
    level: "University - Bachelor Degree",
    school: "Universitas Pendidikan Ganesha",
    year: "2024 - Present",
    location: "Singaraja, Bali",
    desc: "Majoring in Pendidikan Teknik Informatika. Active in robotics research, programming algorithms (Java OOP), and web technologies.",
    color: "bg-cyber-primary",
    achievements: [
      "Robotics Research Team Member",
      "Java OOP & Algorithm Projects",
      "Web Technology Implementation",
      "Smart Chicken Coop IoT Developer"
    ]
  },
  {
    level: "Senior High School",
    school: "SMA Negeri 1 Blahbatuh",
    year: "2021 - 2024",
    location: "Gianyar, Bali",
    desc: "Active on Scout Activity, Interest on Web Design, and has led scouts at school since 2022 to 2023.",
    color: "bg-cyber-secondary",
    achievements: [
      "Scout Leader / Pradana (2022-2023)",
      "Active Scout Member (2021-2024)",
      "Web Design Enthusiast & Creator"
    ]
  },
  {
    level: "Junior High School",
    school: "SMP Negeri 1 Blahbatuh",
    year: "2018 - 2021",
    location: "Gianyar, Bali",
    desc: "Active on Scout Activity, and actively participating in competitions.",
    color: "bg-cyber-accent",
    achievements: [
      "Active Competition Participant",
      "Scout Activity Member",
      "Academic Achievements"
    ]
  },
];

const History = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="history" className="py-24 bg-cyber-black relative overflow-hidden">
      
      <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-cyber-primary/5 to-transparent pointer-events-none"></div>
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-cyber-primary/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Academic <span className="text-cyber-accent">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-cyber-secondary mx-auto rounded-full shadow-[0_0_15px_#EC4899]"></div>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-slate-800/50 rounded-full z-0"></div>

          {educationData.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative w-full flex flex-col md:flex-row items-center justify-between mb-12 md:mb-24 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              
              <div className="hidden md:block w-5/12"></div>

              <div className={`absolute left-4 md:left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full border-4 border-cyber-black z-10 ${item.color} shadow-[0_0_15px_currentColor] transition-transform duration-300 ${hoveredIndex === index ? 'scale-150' : 'scale-100'}`}></div>

              <div className="w-full md:w-5/12 ml-12 md:ml-0 p-1 relative group">
                
                <div className={`relative z-20 bg-cyber-dark/90 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6 transition-all duration-300 ${hoveredIndex === index ? 'border-cyber-primary shadow-[0_0_20px_rgba(168,85,247,0.2)]' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full text-white ${item.color} bg-opacity-20 border border-white/10`}>
                        {item.level}
                      </span>
                      <div className="flex items-center text-xs text-slate-500 font-mono">
                        <Calendar size={12} className="mr-1" />
                        {item.year}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-100 mb-1">{item.school}</h3>
                    <div className="flex items-center text-sm text-slate-400 mb-4">
                      <MapPin size={14} className="mr-1 text-cyber-primary" />
                      {item.location}
                    </div>
                    
                    <p className="text-sm text-slate-400 leading-relaxed border-l-2 border-slate-700 pl-3">
                      {item.desc}
                    </p>

                     {/* Indikator Mobile Only */}
                     <div className="mt-4 flex justify-center md:hidden">
                       <ChevronDown size={20} className={`text-slate-600 ${hoveredIndex === index ? 'rotate-180' : 'animate-bounce'}`} />
                    </div>
                </div>

                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }} // Animasi dari arah timeline
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                      transition={{ duration: 0.3 }}
                      className={`hidden md:block absolute top-0 w-[100%] h-full z-10 bg-cyber-black/90 backdrop-blur-md border border-slate-700 rounded-xl flex flex-col justify-center p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]
                        ${index % 2 === 0 ? 'left-[105%]' : 'right-[105%]'}
                      `}
                    >
                      <h4 className={`text-sm font-bold mb-3 flex items-center gap-2 ${item.color.replace('bg-', 'text-')}`}>
                         <Award size={16} /> ACHIEVEMENTS
                      </h4>
                      <ul className="space-y-3">
                         {item.achievements.map((achieve, i) => (
                           <motion.li 
                             key={i}
                             initial={{ opacity: 0, x: -10 }}
                             animate={{ opacity: 1, x: 0 }}
                             transition={{ delay: 0.1 + (i * 0.1) }}
                             className="text-sm text-slate-300 flex items-start gap-2 leading-tight"
                           >
                             <span className={`mt-1.5 w-1.5 h-1.5 min-w-[6px] rounded-full ${item.color}`}></span>
                             {achieve}
                           </motion.li>
                         ))}
                       </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-slate-900/50 border-t border-slate-700/50 rounded-b-xl"
                      >
                        <div className="p-6 pt-2">
                          <h4 className="text-cyber-accent text-sm font-bold mb-3 flex items-center gap-2">
                            <Award size={16} /> ACHIEVEMENTS
                          </h4>
                          <ul className="space-y-2">
                            {item.achievements.map((achieve, i) => (
                              <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyber-secondary"></span>
                                {achieve}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default History;