"use client";

import { motion } from "framer-motion";
import siteData from "@/data/siteData.json";

export default function Hero() {
  const { hero } = siteData;

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-zinc-950 text-white">
      {/* 1. Overlay de protection (z-10) */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* 2. Image de fond (z-0) */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url('images.jpg')` }}
      />

      {/* 3. Contenu textuel et liens (z-20 pour être au-dessus de l'overlay et cliquable) */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-6">
        <motion.span 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-accent font-bold uppercase tracking-widest text-sm sm:text-base inline-block border-b-2 border-accent pb-2"
        >
          {hero.subtitle}
        </motion.span>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight uppercase"
        >
          {hero.title}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg sm:text-xl text-zinc-300 font-light max-w-2xl mx-auto"
        >
          {hero.description}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* LIEN 1 : Vers les formations */}
          <a 
            href="#formations" 
            className="w-full sm:w-auto text-center px-8 py-3 bg-accent text-primary font-bold rounded-md shadow-lg hover:bg-amber-400 transition-colors cursor-pointer z-30"
          >
            {hero.ctaPrimary}
          </a>
          
          {/* LIEN 2 : Vers le formulaire de contact */}
          <a 
            href="#contact" 
            className="w-full sm:w-auto text-center px-8 py-3 bg-transparent text-white font-semibold rounded-md border border-white/40 hover:bg-white/10 transition-colors cursor-pointer z-30"
          >
            {hero.ctaSecondary}
          </a>
        </motion.div>
      </div>
    </section>
  );
}