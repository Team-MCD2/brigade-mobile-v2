"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ArrowRight, Store } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site-config";
import { Card, CardContent } from "@/components/ui/card";

export default function BoutiqueClient() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-b from-primary/5 to-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                <Store className="w-4 h-4" /> Notre Atelier
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900">
                La Boutique <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Toulousaine</span>
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-8">
                Venez nous rencontrer directement dans notre atelier de réparation au cœur de Toulouse. 
                Nos techniciens sont sur place pour diagnostiquer et réparer vos appareils dans l&apos;heure.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <ButtonLink href="/devis" size="lg" className="rounded-full shadow-lg shadow-primary/30 h-14 px-8 text-lg">
                  Lancer un diagnostic <ArrowRight className="ml-2 w-5 h-5" />
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="lg" className="rounded-full bg-white h-14 px-8 text-lg border-gray-200">
                  Nous contacter
                </ButtonLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info & Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Info Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="border-gray-100 shadow-sm hover:border-primary/20 transition-all">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Adresse</h3>
                    <p className="text-gray-500 leading-relaxed">
                      123 Avenue des Minimes<br />
                      31200 Toulouse, France
                    </p>
                    <p className="text-sm text-primary font-medium mt-2">Stationnement gratuit à proximité</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 shadow-sm hover:border-primary/20 transition-all">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Horaires d&apos;Ouverture</h3>
                    <ul className="text-gray-500 space-y-1">
                      <li className="flex justify-between w-48"><span>Lun - Ven :</span> <span className="font-medium text-gray-900">09h00 - 19h00</span></li>
                      <li className="flex justify-between w-48"><span>Samedi :</span> <span className="font-medium text-gray-900">10h00 - 18h00</span></li>
                      <li className="flex justify-between w-48"><span>Dimanche :</span> <span className="text-red-500 font-medium">Fermé</span></li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 shadow-sm hover:border-primary/20 transition-all">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Téléphone & Email</h3>
                    <p className="text-gray-900 font-medium text-lg mb-1">{siteConfig.contact.phoneDisplay}</p>
                    <p className="text-gray-500">{siteConfig.contact.email}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map Placeholder/Iframe */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-full min-h-[400px] w-full bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 relative shadow-inner"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2888.6656722881144!2d1.4334335154946633!3d43.61351117912239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aebb101c5f3b61%3A0x6fb7e21fb5a9992f!2sToulouse%2C%20France!5e0!3m2!1sen!2sus!4v1683100000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps La Brigade Mobile"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cross-linking Funnel Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Pas le temps de vous déplacer ?
            </h2>
            <p className="text-gray-500 mb-10 text-lg leading-relaxed max-w-2xl mx-auto">
              Nous savons que votre temps est précieux. C&apos;est pourquoi nous proposons également un service de réparation sur votre lieu de travail ou à domicile, ainsi qu&apos;un envoi par la poste.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">Réparation à Domicile</h3>
                <p className="text-sm text-gray-500 mb-4">Un technicien se déplace chez vous en moins de 2h sur Toulouse.</p>
                <ButtonLink href="/devis" variant="outline" className="w-full text-primary border-primary/20 hover:bg-primary/5">
                  Réserver un créneau
                </ButtonLink>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">Envoi Postal</h3>
                <p className="text-sm text-gray-500 mb-4">Envoyez-nous votre appareil en toute sécurité depuis toute la France.</p>
                <ButtonLink href="/devis" variant="outline" className="w-full text-primary border-primary/20 hover:bg-primary/5">
                  Obtenir l&apos;étiquette
                </ButtonLink>
              </div>
            </div>

            <ButtonLink href="/devis" size="lg" className="rounded-full px-12 text-lg h-14 shadow-xl shadow-primary/30 w-full sm:w-auto">
              Simuler mon devis gratuit <ArrowRight className="ml-2 w-5 h-5" />
            </ButtonLink>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
