"use client";

import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { UploadCloud, Image as ImageIcon } from "lucide-react";
import { useAppStore } from "@/stores/appStore";

export const SmartDropZone = () => {
  const setUploadedFile = useAppStore((state) => state.setUploadedFile);
  const uploadedUrl = useAppStore((state) => state.uploadedUrl);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        setUploadedFile(acceptedFiles[0]);
        
        // Auto-scroll to tools section
        setTimeout(() => {
          const toolsSection = document.getElementById('tools-section');
          if (toolsSection) {
            toolsSection.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
          }
        }, 100);
      }
    },
    [setUploadedFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
      "image/bmp": [".bmp"],
      "image/tiff": [".tiff"],
    },
    maxSize: 20 * 1024 * 1024, // 20MB
    multiple: false,
  });

  if (uploadedUrl) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-2xl mx-auto relative group rounded-2xl overflow-hidden border border-[var(--color-primary-blue-light)]/30 shadow-2xl bg-white/50 backdrop-blur-md"
      >
        <div className="relative aspect-video w-full flex items-center justify-center p-4">
          <img
            src={uploadedUrl}
            alt="Uploaded preview"
            className="max-h-[60vh] object-contain rounded-xl shadow-md"
          />
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setUploadedFile(null)}
            className="px-6 py-3 bg-[var(--color-accent-rose)] text-white font-semibold rounded-full shadow-lg flex items-center gap-2"
          >
            <ImageIcon size={20} />
            Ganti Foto
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div {...getRootProps()} className="w-full max-w-2xl mx-auto cursor-pointer">
      <input {...getInputProps()} />
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full h-full p-10 border-2 border-dashed rounded-3xl transition-colors duration-300 ${
          isDragActive
            ? "border-[var(--color-primary-blue)] bg-[var(--color-primary-blue)]/5 shadow-[0_0_30px_rgba(37,99,235,0.3)]"
            : "border-slate-300 hover:border-[var(--color-primary-yellow)] hover:bg-[var(--color-primary-yellow)]/5 bg-white/50 backdrop-blur-sm"
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <motion.div
          animate={{ y: isDragActive ? -10 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`p-4 rounded-full ${
            isDragActive ? "bg-[var(--color-primary-blue)]/20" : "bg-slate-100"
          }`}
        >
          <UploadCloud
            size={48}
            className={
              isDragActive ? "text-[var(--color-primary-blue)]" : "text-slate-400"
            }
          />
        </motion.div>
        
        <div>
          <p className="text-xl font-semibold text-slate-700">
            {isDragActive ? "Lepas fotomu di sini..." : "Seret & lepas fotomu di sini"}
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Bisa format JPG, PNG, WebP, BMP (Maks. 20MB)
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 px-6 py-2 bg-[var(--color-primary-blue)] text-white rounded-full font-medium shadow-md shadow-blue-500/30"
        >
          Cari File
        </motion.button>
      </div>
      </motion.div>
    </div>
  );
};
