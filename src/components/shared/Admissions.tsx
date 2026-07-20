"use client";

import { motion } from "framer-motion";
import siteData from "@/data/siteData.json";
import { ClipboardCheck, FileText } from "lucide-react";

export default function Admissions() {
  const { admissions } = siteData;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-extrabold text-primary uppercase tracking-wider">Rejoindre les Rangs</h2>
        <p className="text-zinc-600 max-w-xl mx-auto text-sm">Découvrez les critères et les étapes obligatoires pour prétendre à l&apos;admission au sein de l&apos;Académie.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Étapes du processus */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-primary flex items-center gap-2">
            <ClipboardCheck className="text-accent" /> Processus de Recrutement
          </h3>
          <div className="relative border-l border-zinc-200 ml-4 space-y-8 pt-4">
            {admissions.process.map((step, idx) => (
              <motion.div 
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-6"
              >
                <div className="absolute -left-[13px] top-0 w-6 h-6 bg-primary text-accent border-2 border-white rounded-full flex items-center justify-center text-xs font-bold">
                  {step.step}
                </div>
                <h4 className="font-bold text-primary text-base">{step.title}</h4>
                <p className="text-zinc-500 text-sm mt-1">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pièces à fournir */}
        <div className="bg-primary text-white p-8 rounded-2xl shadow-xl space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2 text-accent">
            <FileText /> Pièces à Fournir Obligatoirement
          </h3>
          <ul className="space-y-4">
            {admissions.documents.map((doc, idx) => (
              <motion.li 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 bg-zinc-900/40 p-3 rounded-lg border border-white/10"
              >
                <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                <span className="text-sm text-zinc-200">{doc}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}