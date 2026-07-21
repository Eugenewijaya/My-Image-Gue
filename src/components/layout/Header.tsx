"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-white/70 border-b border-slate-200/50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-md relative">
            <Image src="/logo.png" alt="My Image Gue Logo" fill className="object-cover" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">My Image Gue</span>
        </motion.div>
        
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-8"
        >
          <a href="#hero-section" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Home</a>
          <a href="#upload-section" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Workspace</a>
          <a href="#tools-section" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Tools</a>
        </motion.nav>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors">
            GitHub
          </a>
          <button 
            onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors shadow-md"
          >
            Start Magic
          </button>
        </motion.div>
      </div>
    </header>
  );
};
