"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyber-primary/30 rounded-full blur-[120px] opacity-50 animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyber-secondary/20 rounded-full blur-[120px] opacity-50"></div>

      <div className="container mx-auto px-6 z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-block px-3 py-1 mb-4 border border-cyber-accent/30 rounded-full bg-cyber-accent/10 backdrop-blur-sm">
            <span className="text-cyber-accent text-sm font-medium tracking-wider">WELCOME TO MY UNIVERSE</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">Santa</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-slate-300 mb-6 font-light">
            I am a <span className="font-semibold text-slate-100">Informatics Student</span> & <span className="font-semibold text-slate-100">Tech Enthusiast</span>
          </h2>
          
          <p className="text-slate-400 max-w-lg mb-8 leading-relaxed">
            Exploring the boundaries of <span className="text-cyber-accent">Web Development</span>, <span className="text-cyber-secondary">IoT Systems</span>, and <span className="text-cyber-primary">UAV Technology</span>. Building future-ready solutions from Bali to the world.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="#portofolio">
              <button className="px-8 py-3 bg-cyber-primary hover:bg-cyber-primary/80 text-white rounded-lg font-medium transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center gap-2 group">
                View Work 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            
            <button className="px-8 py-3 border border-slate-700 hover:border-cyber-accent text-slate-300 hover:text-cyber-accent rounded-lg font-medium transition-all flex items-center gap-2 bg-cyber-black/50 backdrop-blur-md">
              Download CV <Download size={18} />
            </button>
          </div>

          <div className="mt-10 flex gap-6 text-slate-400">
            {[Github, Linkedin, Instagram].map((Icon, index) => (
              <a key={index} href="#" className="hover:text-cyber-primary hover:scale-110 transition-all duration-300">
                <Icon size={24} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:flex justify-center"
        >
          <div className="absolute w-[400px] h-[400px] border border-cyber-primary/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute w-[380px] h-[380px] border border-dashed border-cyber-secondary/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
          
        <div className="w-[350px] h-[350px] rounded-full bg-gradient-to-b from-cyber-dark to-cyber-black border-2 border-cyber-primary/50 relative overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.3)] flex items-center justify-center group z-10">
  
            <div 
                className="absolute inset-0 bg-[url('/profile.jpg')] bg-cover bg-center opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
            ></div>
            <div className="absolute inset-0 bg-cyber-black/20 group-hover:bg-transparent transition-all duration-500"></div>
            </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;