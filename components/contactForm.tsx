"use client";

import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mzdapvpp");

  if (state.succeeded) {
    return (
      <div className="text-center py-12 space-y-4">
        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/50">
           <Send className="text-green-400" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-white">Transmission Sent!</h3>
        <p className="text-slate-400">
          Terima kasih, pesan Tuanku sudah masuk ke sistem saya.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm text-slate-400">Name</label>
          <input
            id="name"
            type="text"
            name="name" 
            required
            className="w-full bg-cyber-black/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all"
            placeholder="John Doe"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm text-slate-400">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            className="w-full bg-cyber-black/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all"
            placeholder="john@example.com"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs" />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm text-slate-400">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full bg-cyber-black/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all resize-none"
          placeholder="Tell me about your project..."
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-xs" />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="w-full bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-cyber-primary/25 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {state.submitting ? (
           "Transmitting..."
        ) : (
           <>Send Transmission <Send size={18} /></>
        )}
      </button>
    </form>
  );
}