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
      <UploadSection />
      <ToolsSection />
      <ResultSection />
      
      <Footer />
    </main>
  );
}
