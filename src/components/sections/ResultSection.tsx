'use client';

import { useAppStore } from '@/stores/appStore';
import { motion } from 'framer-motion';
import { Download, RotateCcw } from 'lucide-react';
import { useState, useRef } from 'react';

export const ResultSection = () => {
  const { resultUrl, resultType, uploadedUrl, reset } = useAppStore();
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  
  if (!resultUrl || !uploadedUrl) return null;
  
  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX = 0;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }
    
    const x = Math.max(0, Math.min(clientX - left, width));
    setSliderPosition((x / width) * 100);
  };
  
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = resultType === 'svg' ? 'my-image-gue-result.svg' : 'my-image-gue-result.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center p-8 pt-32">
      <div className="max-w-6xl w-full mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-cyan)] to-[var(--color-primary-blue)] mb-6 tracking-tight">
            Voila! Ini Hasilnya
          </h2>
          <p className="text-xl md:text-2xl text-[var(--color-text-muted)] font-medium max-w-2xl mx-auto">
            Foto kamu udah kelar diproses, aman langsung dari browser.
          </p>
        </motion.div>
        
        {/* Before/After Slider */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="w-full max-w-4xl aspect-[4/3] md:aspect-[16/9] bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative select-none cursor-ew-resize"
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After (Processed) Image */}
          <div className="absolute inset-0 w-full h-full">
            {resultType === 'svg' ? (
              <img src={resultUrl} alt="Processed SVG" className="w-full h-full object-contain" />
            ) : (
              <div 
                className="w-full h-full bg-contain bg-center bg-no-repeat" 
                style={{ backgroundImage: `url(${resultUrl})` }} 
              />
            )}
          </div>
          
          {/* Before (Original) Image - clipped */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          >
             <div 
                className="w-full h-full bg-contain bg-center bg-no-repeat" 
                style={{ backgroundImage: `url(${uploadedUrl})` }} 
              />
          </div>
          
          {/* Slider line */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            style={{ left: `calc(${sliderPosition}% - 2px)` }}
          >
            <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-[var(--color-primary-blue)]"></div>
            </div>
          </div>
        </motion.div>
        
        {/* Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4 sm:px-0"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            className="px-8 py-4 bg-[var(--color-primary-cyan)] text-[var(--color-background)] font-bold rounded-full text-lg flex items-center justify-center gap-3 w-full sm:w-auto"
          >
            <Download size={24} />
            Download {resultType === 'svg' ? 'SVG' : 'Foto'}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={reset}
            className="px-8 py-4 bg-white/10 text-white font-bold rounded-full text-lg flex items-center justify-center gap-3 border border-white/20 hover:bg-white/20 transition-colors w-full sm:w-auto"
          >
            <RotateCcw size={24} />
            Mulai Lagi
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
