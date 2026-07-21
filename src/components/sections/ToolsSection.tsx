"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Maximize2, Scissors, PenTool } from "lucide-react";
import { useAppStore, ToolType } from "@/stores/appStore";
import { resizeImage } from "@/lib/utils/image";

export const ToolsSection = () => {
  const uploadedUrl = useAppStore((state) => state.uploadedUrl);
  const activeTool = useAppStore((state) => state.activeTool);
  const setActiveTool = useAppStore((state) => state.setActiveTool);
  const processStatus = useAppStore((state) => state.processStatus);
  const processMessage = useAppStore((state) => state.processMessage);
  const processProgress = useAppStore((state) => state.processProgress);
  const setProcessStatus = useAppStore((state) => state.setProcessStatus);
  const setResult = useAppStore((state) => state.setResult);

  // Auto-scroll to results when processing succeeds
  useEffect(() => {
    if (processStatus === 'success') {
      setTimeout(() => {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
      }, 500);
    }
  }, [processStatus]);

  const tools = [
    {
      id: "upscale" as ToolType,
      title: "AI Bikin HD",
      description: "Bikin foto pecah jadi tajem lagi pakai Super-Resolution AI.",
      icon: <Maximize2 size={32} />,
      color: "from-blue-500 to-cyan-400",
      initial: { x: -100, opacity: 0, rotate: -10 },
    },
    {
      id: "removeBg" as ToolType,
      title: "Hapus Background",
      description: "Otomatis ngehapus background foto kamu dengan presisi tinggi.",
      icon: <Scissors size={32} />,
      color: "from-fuchsia-500 to-rose-400",
      initial: { y: 100, opacity: 0, rotate: 0 },
    },
    {
      id: "vectorize" as ToolType,
      title: "Ubah ke Vektor",
      description: "Convert foto biasa jadi format vektor SVG yang nggak pecah di-zoom.",
      icon: <PenTool size={32} />,
      color: "from-amber-500 to-orange-400",
      initial: { x: 100, opacity: 0, rotate: 10 },
    },
  ];

  if (!uploadedUrl) return null;

  return (
    <section id="tools-section" className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight">
            Pilih Alatnya
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={tool.initial}
              whileInView={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                type: "spring",
                bounce: 0.4,
              }}
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTool(tool.id)}
              className={`relative overflow-hidden rounded-3xl p-8 cursor-pointer transition-shadow duration-300 ${
                activeTool === tool.id
                  ? "shadow-2xl ring-4 ring-offset-4 ring-offset-[var(--color-base-slate)] ring-[var(--color-primary-blue)]"
                  : "shadow-lg hover:shadow-xl ring-1 ring-slate-200"
              } bg-white backdrop-blur-md`}
            >
              <div
                className={`absolute inset-0 opacity-10 bg-gradient-to-br ${tool.color}`}
              />
              <div
                className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white bg-gradient-to-br shadow-inner ${tool.color}`}
              >
                {tool.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                {tool.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {tool.description}
              </p>
              
              {activeTool === tool.id && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400"
                />
              )}
            </motion.div>
          ))}
        </div>
        
        {/* Process button & Progress UI */}
        {activeTool && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 flex flex-col items-center justify-center max-w-md mx-auto"
          >
            {processStatus !== 'processing' ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={async () => {
                  setProcessStatus('processing', 'Initializing AI models...');
                  
                  try {
                    let result: string | null = null;
                    let type: 'image' | 'svg' = 'image';
                    
                    if (activeTool === 'upscale') {
                      const { processUpscale } = await import('@/lib/ai/upscale');
                      // Optimize image down to 1024 to prevent memory issues in Web Worker
                      const { url: processedUrl } = await resizeImage(uploadedUrl, 1024);
                      result = await processUpscale(processedUrl, (p) => {
                        if (p.status === 'progress') {
                          setProcessStatus('processing', `Downloading AI Model...`, p.progress);
                        } else if (p.status === 'inferencing') {
                          setProcessStatus('processing', `Running AI Model...`, 90);
                        } else {
                          setProcessStatus('processing', `Processing Image...`, 100);
                        }
                      });
                    } else if (activeTool === 'removeBg') {
                      const { processRemoveBg } = await import('@/lib/ai/removeBg');
                      const { url: processedUrl } = await resizeImage(uploadedUrl, 1024);
                      result = await processRemoveBg(processedUrl, (p) => {
                         if (p.status === 'progress') {
                          setProcessStatus('processing', `Downloading AI Model...`, p.progress);
                        } else if (p.status === 'inferencing') {
                          setProcessStatus('processing', `Running AI Model...`, 90);
                        } else {
                          setProcessStatus('processing', `Removing Background...`, 100);
                        }
                      });
                    } else if (activeTool === 'vectorize') {
                      const { processVectorize } = await import('@/lib/ai/vectorize');
                      result = await processVectorize(uploadedUrl, (p) => {
                         setProcessStatus('processing', `Vectorizing SVG...`, p);
                      });
                      type = 'svg';
                    }
                    
                    if (result) {
                      setResult(result, type);
                    }
                  } catch (e: any) {
                    // Cek jika error terkait Web Worker / timeout
                    const errorMessage = e.message || 'Waduh, ada masalah saat memproses gambar nih.';
                    setProcessStatus('error', errorMessage);
                  }
                }}
                className="px-8 py-4 bg-[var(--color-primary-blue)] text-white font-bold rounded-full shadow-lg shadow-blue-500/40 text-lg w-full"
              >
                Mulai Proses Ajaib
              </motion.button>
            ) : (
              <div className="w-full bg-white p-6 rounded-2xl shadow-xl ring-1 ring-slate-200">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-700 font-semibold">{processMessage}</span>
                  <span className="text-[var(--color-primary-blue)] font-bold">{Math.round(processProgress)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <motion.div 
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${processProgress}%` }}
                    transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
                  />
                </div>
              </div>
            )}
            
            {processStatus === 'error' && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-[var(--color-accent-rose)] font-semibold"
              >
                {processMessage || 'Error processing image.'}
              </motion.p>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};
