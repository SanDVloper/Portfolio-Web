"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; 
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = ["Home", "Portofolio", "Service", "Hobbies", "Contact", "History"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-cyber-black/80 backdrop-blur-md border-cyber-primary/20 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/">
          <div className="text-2xl font-bold tracking-tighter cursor-pointer group">
            <span className="text-slate-100">SanD</span>
            <span className="text-cyber-primary group-hover:text-cyber-accent transition-colors">-Vloper</span>
          </div>
        </Link>

        <div className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`}>
              <span className="relative text-sm font-medium uppercase tracking-widest text-slate-400 hover:text-white transition-colors cursor-pointer group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-cyber-primary group-hover:w-full transition-all duration-300 shadow-[0_0_8px_#A855F7]"></span>
              </span>
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-white p-2 border border-cyber-primary/30 rounded bg-cyber-black/50"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cyber-black/95 border-b border-cyber-primary/20 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col items-center py-6 space-y-6">
              {menuItems.map((item) => (
                <Link key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)}>
                  <span className="text-lg font-medium text-slate-300 hover:text-cyber-primary uppercase tracking-widest">
                    {item}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;