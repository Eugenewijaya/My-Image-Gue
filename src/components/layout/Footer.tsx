"use client";

import React from "react";
import { Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 border-t border-slate-200/50 bg-white/30 backdrop-blur-sm mt-20 relative z-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-xl text-slate-800 tracking-tight mb-2">My Image Gue</span>
          <p className="text-sm text-slate-500 max-w-xs text-center md:text-left leading-relaxed">
            100% Client-Side AI Image Processing. Your files never leave your device.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 text-sm text-slate-500">
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-rose-500 fill-rose-500" /> for absolute privacy.
          </p>
          <p>&copy; {new Date().getFullYear()} My Image Gue. All rights reserved.</p>
        </div>

        <div className="flex gap-4">
          <a href="https://github.com" className="text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors">
            GitHub
          </a>
          <a href="https://twitter.com" className="text-sm font-semibold text-slate-500 hover:text-blue-500 transition-colors">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
};
