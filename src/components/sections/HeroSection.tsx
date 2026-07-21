"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section id="hero-section" className="relative pt-32 pb-16 md:pt-40 md:pb-20 flex flex-col items-center justify-center overflow-hidden z-10">
      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-4 max-w-3xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-50/50 backdrop-blur-sm text-blue-700 font-medium text-sm shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Aman 100%, semua diproses langsung di devicemu. Nggak ada data yang nyangkut di server.
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-blue-900 to-blue-600 tracking-tighter leading-tight"
        >
          My Image Gue
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium"
        >
          Bikin foto kamu makin kece badai! Mau jernihin foto buram, hapus background ribet, atau ubah jadi vektor rapi? Semuanya tinggal sat-set langsung dari browser kamu.
        </motion.p>
      </motion.div>
    </section>
  );
};
