"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import { useAppStore } from "@/stores/appStore";

export const Header = () => {
  const setUploadedFile = useAppStore((state) => state.setUploadedFile);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0]);
      setTimeout(() => {
        document.getElementById('tools-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    // Reset input value so the same file can be selected again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-6 py-4 backdrop-blur-md bg-white/70 border-b border-slate-200/50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer z-10"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden border-2 border-white shadow-md relative">
            <Image src="/logo.png" alt="My Image Gue Logo" fill className="object-cover" />
          </div>
          <span className="font-bold text-lg md:text-xl text-slate-800 tracking-tight whitespace-nowrap">My Image Gue</span>
        </motion.div>
        
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-8"
        >
          <a href="#hero-section" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Beranda</a>
          <a href="#fitur-section" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Fitur Kece</a>
          <a href="#upload-section" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Cobain Yuk</a>
        </motion.nav>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 md:gap-4 z-10"
        >
          <a href="https://github.com/Eugenewijaya/My-Image-Gue" target="_blank" rel="noopener noreferrer" className="hidden md:block text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors">
            GitHub
          </a>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/jpeg,image/png,image/webp,image/bmp,image/tiff" 
          />
          <button 
            onClick={handleUploadClick}
            className="px-4 md:px-5 py-2 md:py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full text-xs md:text-sm font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
          >
            Upload Foto
          </button>
        </motion.div>
      </div>
    </header>
  );
};
