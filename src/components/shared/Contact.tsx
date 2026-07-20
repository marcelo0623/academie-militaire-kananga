"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Sécurité de base : Validation des champs vides
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Simulation de transmission sécurisée
    setStatus("Message envoyé avec succès. Nos services administratifs prendront contact.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section 
      id="contact" 
      className="py-20 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 scroll-mt-12"
    >
      <div className="lg:col-span-1 space-y-6">
        <h2 className="text-3xl font-extrabold text-primary uppercase">Nous Contacter</h2>
        <p className="text-zinc-600 text-sm">
          Le secrétariat général de l&apos;Académie répond à vos requêtes d&apos;information administratives et d&apos;admissions.
        </p>
        
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-3 text-zinc-700">
            <MapPin className="text-accent shrink-0" />
            <span className="text-sm">Kananga, Province du Kasaï-Central, RDC</span>
          </div>
          <div className="flex items-center gap-3 text-zinc-700">
            <Phone className="text-accent shrink-0" />
            <span className="text-sm">+243 812 345 678</span>
          </div>
          <div className="flex items-center gap-3 text-zinc-700">
            <Mail className="text-accent shrink-0" />
            <span className="text-sm">contact@academiemilitaire-kananga.cd</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white border border-zinc-200 p-8 rounded-2xl shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-primary uppercase">Nom Complet</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-zinc-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent" 
                placeholder="Ex: Marcelo Dimi"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-primary uppercase">Adresse Email</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border border-zinc-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent" 
                placeholder="votre@email.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-primary uppercase">Votre Message</label>
            <textarea 
              rows={4} 
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full border border-zinc-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent" 
              placeholder="Votre demande d'information..."
            />
          </div>
          
          {status && <p className="text-xs text-primary font-medium bg-zinc-100 p-3 rounded-md">{status}</p>}

          <button type="submit" className="w-full bg-primary text-white py-3 rounded-md font-bold text-sm flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors cursor-pointer shadow-md">
            <Send className="w-4 h-4" /> Transmettre le Message
          </button>
        </form>
      </div>
    </section>
  );
}