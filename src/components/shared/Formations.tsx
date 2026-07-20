"use client";

import { motion } from "framer-motion";
import siteData from "@/data/siteData.json";
import { GraduationCap, Clock, CheckCircle2 } from "lucide-react";

export default function Formations() {
  const { formations } = siteData;

  return (
    <section 
      id="formations" 
      className="py-20 px-4 max-w-7xl mx-auto space-y-12 bg-zinc-50/50 rounded-3xl my-12 border border-zinc-200 scroll-mt-6"
    >
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-accent font-bold uppercase tracking-widest text-xs border border-accent/30 px-3 py-1 rounded-full">
          Offre Académique & Tactique
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
          Nos Formations d&apos;Excellence
        </h2>
        <p className="text-zinc-600 text-sm">
          Des programmes rigoureux conçus pour façonner les commandants de demain, alliant savoirs théoriques universitaires et épreuve du terrain.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {formations.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-accent" />
                </div>
                <span className="flex items-center gap-1 text-xs font-semibold bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  {item.duration}
                </span>
              </div>

              <h3 className="text-xl font-bold text-primary">{item.title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">{item.description}</p>
            </div>

            <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-100 space-y-2">
              <div className="flex items-start gap-2 text-xs text-zinc-500">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span><strong className="text-zinc-700">Conditions :</strong> {item.requirements}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}