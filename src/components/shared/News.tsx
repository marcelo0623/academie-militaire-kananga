"use client";

import Image from "next/image";
import siteData from "@/data/siteData.json";
import { Calendar } from "lucide-react";

export default function News() {
  const { actualites } = siteData;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto space-y-12 bg-zinc-50/50 rounded-3xl">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold text-primary uppercase">Actualités de l&apos;Académie</h2>
        <p className="text-zinc-600 text-sm">Suivez la vie institutionnelle, les exercices et les événements officiels.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {actualites.map((item, index) => (
          <div key={item.id} className="bg-white rounded-xl overflow-hidden border border-zinc-200 flex flex-col sm:flex-row">
            <div className="sm:w-1/3 relative h-48 sm:h-auto bg-zinc-100">
              <Image
                src={item.image || "/ceremonie.jpg"} // Si item.image est vide "", il prendra /ceremonie.jpg
                alt={item.title}
                fill
                priority={index < 2} // Charge immédiatement les deux premières actualités visibles à l'écran (LCP Fix)
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:w-2/3 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  {item.date}
                </span>
                <h3 className="text-lg font-bold text-primary line-clamp-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm line-clamp-3">{item.excerpt}</p>
              </div>
              <button className="text-sm font-bold text-accent hover:text-primary transition-colors cursor-pointer self-start">
                Lire la suite &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}