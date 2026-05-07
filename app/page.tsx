"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Wrench, ShieldCheck, Clock, Smartphone, Battery, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 flex items-center min-h-[85vh] bg-white">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              Réparation Premium & Déplacement Inclus
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight text-gray-900">
              Ne laissez pas un écran <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                gâcher votre journée.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              La Brigade Mobile répare votre smartphone ou tablette directement chez vous ou sur votre lieu de travail. Devis instantané, intervention en 30 minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <ButtonLink href="/devis" size="lg" className="rounded-full px-8 text-lg h-14 shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/60 transition-all group w-full sm:w-auto">
                Obtenir un devis gratuit
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 border-gray-200 hover:bg-gray-50 text-gray-700 w-full sm:w-auto">
                Voir nos services
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-gray-100 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {[
              { icon: Clock, title: "Intervention rapide", desc: "Réparation en 30 minutes sur place" },
              { icon: ShieldCheck, title: "Garantie 1 an", desc: "Pièces de qualité originale" },
              { icon: Wrench, title: "Techniciens experts", desc: "Certifiés et expérimentés" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center pt-8 md:pt-0 first:pt-0"
              >
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 relative bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Nos Spécialités</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">
              Nous couvrons 99% des pannes sur les modèles Apple, Samsung, et plus encore.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Écran Cassé", desc: "Remplacement d'écran OLED/LCD avec des pièces d'origine ou compatibles.", icon: Smartphone },
              { title: "Batterie Faible", desc: "Votre téléphone s'éteint vite ? Redonnez-lui une autonomie neuve.", icon: Battery },
              { title: "Oxydation", desc: "Téléphone tombé dans l'eau ? Nous procédons à une désoxydation complète.", icon: Droplets },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-white border-gray-100 hover:border-primary/50 hover:shadow-lg transition-all group cursor-pointer overflow-hidden relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-8 relative z-10 flex flex-col items-start text-left h-full">
                    <s.icon className="w-12 h-12 text-primary mb-6" />
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{s.title}</h3>
                    <p className="text-gray-500 leading-relaxed flex-1">{s.desc}</p>
                    <div className="mt-6 flex items-center text-primary font-medium group-hover:underline">
                      En savoir plus <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
