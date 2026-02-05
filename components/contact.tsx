"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-cyber-black relative overflow-hidden">
      
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyber-primary/20 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyber-secondary/20 rounded-full blur-[80px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Start a <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary">New Project</span>
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Have an idea for a drone system, IoT project, or a futuristic website? My inbox is always open for collaboration.
            </p>           
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyber-dark rounded-full flex items-center justify-center text-cyber-primary border border-slate-800">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-slate-200 font-medium">Email Me</h4>
                  <p className="text-slate-500 text-sm">santakadek81@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyber-dark rounded-full flex items-center justify-center text-cyber-secondary border border-slate-800">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-slate-200 font-medium">Location</h4>
                  <p className="text-slate-500 text-sm">Gianyar, Bali - Indonesia</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-cyber-dark/50 backdrop-blur-xl p-8 rounded-2xl border border-slate-800 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Name</label>
                  <input type="text" className="w-full bg-cyber-black/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Email</label>
                  <input type="email" className="w-full bg-cyber-black/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Message</label>
                <textarea rows={4} className="w-full bg-cyber-black/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all resize-none" placeholder="Tell me about your project..."></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-cyber-primary/25 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
                Send Transmission <Send size={18} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;