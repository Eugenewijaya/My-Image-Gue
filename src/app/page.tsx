"use client";

import React, { useEffect } from "react";
import { ParticleBackground } from "@/components/canvas/ParticleBackground";
import { HeroSection } from "@/components/sections/HeroSection";
import { UploadSection } from "@/components/sections/UploadSection";
import { ToolsSection } from "@/components/sections/ToolsSection";
import { ResultSection } from "@/components/sections/ResultSection";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  // Prevent hydration mismatch for Three.js / Canvas elements
  const [mounted, setMounted] = React.useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen">
      <Header />
      
      {/* Background Layer */}
      <ParticleBackground />

      {/* Scrollytelling Sections */}
      <HeroSection />
      
      {/* Placeholder Fitur Section */}
      <section id="fitur-section" className="relative py-20 px-4 z-10 flex items-center justify-center min-h-[40vh] border-y border-white/20 bg-white/5 backdrop-blur-sm">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-700 mb-4">Fitur Kece Lainnya (Segera Hadir)</h2>
          <p className="text-slate-500 max-w-md mx-auto">Bagian ini sengaja dikosongin dulu buat tempat fitur-fitur baru ke depannya. Santai, yang penting upload jalan!</p>
        </div>
      </section>

      <UploadSection />
      <ToolsSection />
      <ResultSection />
      
      <Footer />
    </main>
  );
}
