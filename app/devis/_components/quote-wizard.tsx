"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

import { quoteSubmitSchema, type QuoteSubmitInput } from "@/lib/devis/schemas";
import { submitQuote } from "../actions";
import { DEVICE_CATEGORY_LABELS, BRANDS, type DeviceCategoryId } from "@/lib/data/brands";
import { PICKUP_MODE_META } from "@/lib/data/pickupModes";

const STEPS = [
  { id: "device", title: "Appareil" },
  { id: "repair", title: "Pannes" },
  { id: "pickup", title: "Prise en charge" },
  { id: "contact", title: "Coordonnées" },
];

export function QuoteWizard() {
  const [step, setStep] = React.useState(0);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const form = useForm<QuoteSubmitInput>({
    resolver: zodResolver(quoteSubmitSchema),
    defaultValues: {
      category: "smartphone",
      brandId: "",
      modelId: "unknown",
      repairs: [],
      pickupMode: "boutique",
      appointmentDate: new Date().toISOString().split("T")[0],
      appointmentSlot: "Matin",
      contact: {
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
        notes: "",
        consent: false,
      },
    },
  });

  const onSubmit = async (data: QuoteSubmitInput) => {
    setIsSubmitting(true);
    try {
      const res = await submitQuote(data);
      if (res.ok) {
        setIsSuccess(true);
        toast.success(`Devis envoyé ! Référence: ${res.ref}`);
      } else {
        toast.error(res.error || "Une erreur est survenue.");
      }
    } catch (e) {
      toast.error("Erreur réseau. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    // Validate current step fields before proceeding
    const fieldsToValidate = getFieldsForStep(step);
    const isValid = await form.trigger(fieldsToValidate as any);
    if (isValid) {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }
  };

  const prevStep = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  const getFieldsForStep = (s: number) => {
    switch (s) {
      case 0: return ["category", "brandId"];
      case 1: return ["repairs"];
      case 2: return ["pickupMode", "appointmentDate"];
      case 3: return ["contact.name", "contact.email", "contact.phone", "contact.consent"];
      default: return [];
    }
  };

  if (isSuccess) {
    return (
      <Card className="bg-white/80 border-black/5 backdrop-blur-md">
        <CardContent className="pt-12 pb-12 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Demande Envoyée !</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Nous avons bien reçu votre demande de devis. Notre équipe vous contactera très rapidement pour confirmer l'intervention.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/90 border-black/5 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-black/5">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: "0%" }}
          animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <CardHeader className="pt-8 pb-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Étape {step + 1} sur {STEPS.length}
          </span>
          <span className="text-sm text-muted-foreground font-medium">
            {STEPS[step].title}
          </span>
        </div>
        <CardTitle className="text-2xl">Dites-nous tout sur votre appareil</CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 min-h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {/* STEP 0: CATEGORY & BRAND */}
                {step === 0 && (
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Catégorie de l'appareil</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                            >
                              {(Object.keys(DEVICE_CATEGORY_LABELS) as DeviceCategoryId[]).map((cat) => (
                                <FormItem key={cat}>
                                  <FormControl>
                                    <RadioGroupItem value={cat} className="peer sr-only" />
                                  </FormControl>
                                  <FormLabel className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-white/5 hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 [&:has([data-state=checked])]:border-primary cursor-pointer transition-all">
                                    <span className="font-semibold text-base">{DEVICE_CATEGORY_LABELS[cat].title}</span>
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="brandId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Marque</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-white border-black/10">
                                <SelectValue placeholder="Sélectionnez une marque" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {BRANDS.filter(b => b.categories.includes(form.watch("category") as any)).map(b => (
                                <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* STEP 1: REPAIRS */}
                {step === 1 && (
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="repairs"
                      render={() => (
                        <FormItem>
                          <div className="mb-4">
                            <FormLabel className="text-base">Quelles sont les pannes ?</FormLabel>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {["ecran_casse", "batterie_hs", "connecteur_charge", "boutons", "oxydation", "logiciel", "autre"].map((item) => (
                              <FormField
                                key={item}
                                control={form.control}
                                name="repairs"
                                render={({ field }) => {
                                  return (
                                    <FormItem
                                      key={item}
                                      className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-black/10 p-4 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
                                    >
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(item)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...field.value, item])
                                              : field.onChange(
                                                  field.value?.filter((value) => value !== item)
                                                )
                                          }}
                                        />
                                      </FormControl>
                                      <FormLabel className="font-normal cursor-pointer flex-1">
                                        {item.replace("_", " ").toUpperCase()}
                                      </FormLabel>
                                    </FormItem>
                                  )
                                }}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* STEP 2: PICKUP */}
                {step === 2 && (
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="pickupMode"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Mode de prise en charge</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="flex flex-col space-y-3"
                            >
                              {Object.entries(PICKUP_MODE_META).map(([key, meta]) => (
                                <FormItem key={key} className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value={key} />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    <span className="font-semibold block">{meta.title} <span className="text-primary text-sm font-bold ml-2">(+{meta.priceEuro}€)</span></span>
                                    <span className="text-muted-foreground text-sm">{meta.description}</span>
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="appointmentDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date souhaitée</FormLabel>
                            <FormControl>
                              <Input type="date" className="bg-white border-black/10" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="appointmentSlot"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Créneau</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-white border-black/10">
                                  <SelectValue placeholder="Créneau" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Matin">Matin</SelectItem>
                                <SelectItem value="Après-midi">Après-midi</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3: CONTACT */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="contact.name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom Complet</FormLabel>
                            <FormControl>
                              <Input placeholder="Jean Dupont" className="bg-white border-black/10" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="contact.email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="jean@exemple.com" className="bg-white border-black/10" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="contact.phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Téléphone</FormLabel>
                            <FormControl>
                              <Input placeholder="06 12 34 56 78" className="bg-white border-black/10" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="contact.city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ville</FormLabel>
                            <FormControl>
                              <Input placeholder="Toulouse" className="bg-white border-black/10" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="contact.notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message ou détail (optionnel)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Précisez la panne ou le code modèle de l'appareil..." className="bg-white border-black/10 resize-none" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="contact.consent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-black/10 p-4 bg-white mt-4">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>J'accepte que mes données soient utilisées pour ce devis.</FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            
            <CardFooter className="px-0 pt-6 flex justify-between border-t border-black/5">
              <Button type="button" variant="ghost" onClick={prevStep} disabled={step === 0 || isSubmitting}>
                <ArrowLeft className="mr-2 w-4 h-4" /> Retour
              </Button>
              {step < STEPS.length - 1 ? (
                <Button type="button" onClick={nextStep} className="rounded-full shadow-md shadow-primary/30">
                  Suivant <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="rounded-full shadow-md shadow-primary/30">
                  {isSubmitting ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Envoi...</>
                  ) : (
                    <><Check className="mr-2 w-4 h-4" /> Valider le devis</>
                  )}
                </Button>
              )}
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
