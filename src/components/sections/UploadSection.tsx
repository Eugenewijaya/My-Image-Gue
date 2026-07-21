"use client";

import React from "react";
import { motion } from "framer-motion";
import { SmartDropZone } from "@/components/ui/SmartDropZone";
import { useAppStore } from "@/stores/appStore";

export const UploadSection = () => {
  // uploadedUrl is not directly needed for rendering in this section unless we display it here
  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-5xl w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight mb-4">
            Upload Fotomu Di Sini!
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Tinggal seret dan lepas foto yang mau kamu edit, sisanya biar kita yang urus. 
            Santai, foto kamu diproses langsung di komputermu, nggak bakal bocor kemana-mana.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SmartDropZone />
        </motion.div>
      </div>
    </section>
  );
};
