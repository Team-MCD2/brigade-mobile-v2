"use client";

import { motion } from "framer-motion";
import { Smartphone, Battery, Droplets, Cable, Power, Cpu, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button-link";

const services = [
  {
    title: "Écran Cassé",
    desc: "Remplacement d'écran OLED/LCD avec des pièces certifiées d'origine ou compatibles de haute qualité. Résultat garanti comme neuf.",
    icon: Smartphone,
    price: "À partir de 49€",
  },
  {
    title: "Batterie Faible",
    desc: "Votre téléphone s'éteint trop vite ? Nous remplaçons votre batterie par une cellule neuve de qualité OEM pour retrouver une autonomie optimale.",
    icon: Battery,
    price: "À partir de 35€",
  },
  {
    title: "Oxydation / Dégât des Eaux",
    desc: "Téléphone tombé dans l'eau ? Nous procédons à un nettoyage ultrasonique et une désoxydation complète de la carte mère.",
    icon: Droplets,
    price: "À partir de 59€",
  },
  {
    title: "Connecteur de Charge",
    desc: "Votre appareil ne charge plus correctement ? Remplacement du port de charge USB-C ou Lightning en quelques minutes.",
    icon: Cable,
    price: "À partir de 39€",
  },
  {
    title: "Boutons & Haut-parleurs",
    desc: "Bouton power, volume, ou haut-parleur défaillant ? Nous remplaçons ces composants pour un fonctionnement parfait.",
    icon: Power,
    price: "À partir de 29€",
  },
  {
    title: "Problème Logiciel",
    desc: "Appareil lent, bloqué ou infecté ? Nous effectuons diagnostic, réinitialisation, mise à jour et récupération de données.",
    icon: Cpu,
    price: "À partir de 25€",
  },
];

export default function ServicesClient() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              Nos Services
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900">
              Réparation <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">express</span> pour tous vos appareils.
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Des techniciens certifiés qui se déplacent chez vous ou sur votre lieu de travail. Garantie 1 an sur toutes nos interventions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href="/devis" className="block h-full group">
                  <Card className="bg-white border-gray-100 hover:border-primary/40 hover:shadow-lg transition-all h-full">
                    <CardContent className="p-8 flex flex-col h-full">
                      <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                        <service.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">{service.title}</h3>
                      <p className="text-gray-500 leading-relaxed flex-1 mb-4">{service.desc}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-primary font-bold text-lg">{service.price}</span>
                        <span className="text-gray-400 text-sm flex items-center group-hover:text-primary font-medium transition-colors">
                          Demander un Devis <ArrowRight className="ml-1 w-4 h-4" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Prêt à faire réparer votre appareil ?</h2>
            <p className="text-gray-500 mb-8 max-w-lg mx-auto">
              Obtenez un devis gratuit en moins de 2 minutes. Nous vous recontactons dans l&apos;heure.
            </p>
            <ButtonLink href="/devis" size="lg" className="rounded-full px-10 text-lg h-14 shadow-lg shadow-primary/40">
              Obtenir un devis gratuit <ArrowRight className="ml-2 w-5 h-5" />
            </ButtonLink>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
