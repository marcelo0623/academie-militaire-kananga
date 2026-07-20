"use client";
import Image from 'next/image';
import { motion } from "framer-motion";
import siteData from "@/data/siteData.json";
import { Shield, Target, Award, BookOpen } from "lucide-react";

export default function About() {
  const { about, commandant } = siteData;

  // Petit dictionnaire pour lier nos icônes aux valeurs
  const icons = [Shield, Target, Award];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto space-y-24 bg-white">
      {/* 1. BLOC HISTOIRE, MISSION, VISION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 bg-zinc-50 border-l-4 border-primary rounded-r-lg shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4 text-primary">
            <BookOpen className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-bold uppercase">Notre Histoire</h3>
          </div>
          <p className="text-zinc-600 text-sm leading-relaxed">{about.history}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="p-6 bg-zinc-50 border-l-4 border-primary rounded-r-lg shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4 text-primary">
            <Target className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-bold uppercase">Notre Mission</h3>
          </div>
          <p className="text-zinc-600 text-sm leading-relaxed">{about.mission}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="p-6 bg-zinc-50 border-l-4 border-primary rounded-r-lg shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4 text-primary">
            <Shield className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-bold uppercase">Notre Vision</h3>
          </div>
          <p className="text-zinc-600 text-sm leading-relaxed">{about.vision}</p>
        </motion.div>
      </div>

      {/* 2. BLOC NOS VALEURS CARDINALES */}
      <div className="text-center space-y-12">
        <h2 className="text-3xl font-extrabold text-primary uppercase tracking-wider">
          Nos Valeurs Cardinales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {about.values.map((val, index) => {
            const IconComponent = icons[index] || Shield;
            return (
              <motion.div
                key={val.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 border border-zinc-200 rounded-xl hover:border-accent transition-all duration-300 group bg-zinc-50/50"
              >
                <div className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded-lg mx-auto mb-4 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-2 uppercase">{val.name}</h4>
                <p className="text-zinc-500 text-sm">{val.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 3. LE MOT DU COMMANDANT AVEC IMAGE D'OFFICIER */}
      <div className="bg-primary text-white rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-3 items-center">
        <div className="p-8 lg:p-12 lg:col-span-2 space-y-6">
          <span className="text-accent font-bold uppercase tracking-widest text-xs border border-accent/30 px-3 py-1 rounded-full">
            {commandant.grade}
          </span>
          <h2 className="text-3xl font-bold tracking-tight">{commandant.title}</h2>
          <p className="text-zinc-300 italic font-light leading-relaxed text-lg">
            &ldquo;{commandant.message}&rdquo;
          </p>
          <div>
            <h4 className="font-bold text-accent text-lg">{commandant.name}</h4>
            <p className="text-xs text-zinc-400 uppercase tracking-wider">{"Commandant de l'Académie Militaire"}</p>
          </div>
        </div>
        <div className="h-full min-h-[350px] relative bg-zinc-800">
          <Image
            src={commandant.avatar} // Va charger /general.jpg depuis ton dossier public
            alt={commandant.name}
            fill
            loading="eager" // <-- Ajoute cette ligne ici
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
}