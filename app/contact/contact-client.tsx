"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { submitContact } from "./actions";

export default function ContactClient() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: Record<string, string>) => {
    setIsSubmitting(true);
    try {
      const res = await submitContact(data);
      if (res.ok) {
        toast.success("Votre message a été envoyé avec succès !");
        form.reset();
      } else {
        toast.error("Erreur lors de l'envoi : " + res.error);
      }
    } catch {
      toast.error("Erreur réseau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-24 max-w-6xl bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Left Column - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Nous Contacter</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Discutons de votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">projet de réparation</span>.</h1>
          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            Notre atelier est situé au cœur de Toulouse, mais notre force est d&apos;intervenir partout où vous en avez besoin. Posez-nous vos questions !
          </p>

          <div className="space-y-8">
            {[
              { icon: MapPin, title: "Adresse de l'atelier", desc: "123 Avenue des Minimes, 31200 Toulouse (Sur rendez-vous)" },
              { icon: Phone, title: "Téléphone", desc: "05 12 34 56 78 (Appel gratuit)" },
              { icon: Mail, title: "Email", desc: "contact@labrigademobile.fr" },
              { icon: Clock, title: "Horaires", desc: "Du Lundi au Samedi, 09h00 - 19h00" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{item.title}</h3>
                  <p className="text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-white border-gray-100 shadow-xl">
            <CardContent className="p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Nom</FormLabel>
                          <FormControl>
                            <Input placeholder="Jean Dupont" className="bg-white border-gray-200" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Téléphone</FormLabel>
                          <FormControl>
                            <Input placeholder="06 00 00 00 00" className="bg-white border-gray-200" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jean@exemple.com" className="bg-white border-gray-200" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Votre message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Comment pouvons-nous vous aider ?" className="bg-white border-gray-200 min-h-[150px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 text-lg shadow-md shadow-primary/30" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Envoi...</>
                    ) : (
                      <><Send className="mr-2 w-5 h-5" /> Envoyer le message</>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
