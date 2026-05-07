"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, Loader2, ArrowLeft, Info } from "lucide-react";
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
import { REPAIR_DATA, getRepairsForCategory, type RepairId } from "@/lib/data/repairs";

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

  const selectedCategory = form.watch("category");
  const selectedRepairs = form.watch("repairs");

  // Reset repairs when category changes
  React.useEffect(() => {
    form.setValue("repairs", []);
  }, [selectedCategory, form]);

  // Back Market style Additive/Digressive Pricing Algorithm
  const calculateEstimate = () => {
    if (!selectedRepairs || selectedRepairs.length === 0) return 0;
    
    // Get full repair info for selected repairs
    const repairsInfo = selectedRepairs.map(id => REPAIR_DATA[id as RepairId]);
    
    // Sort by base price descending (most expensive first)
    const sortedRepairs = repairsInfo.sort((a, b) => b.basePrice - a.basePrice);
    
    let total = 0;
    sortedRepairs.forEach((repair, index) => {
      if (index === 0) {
        // First (most expensive) repair gets full price
        total += repair.basePrice;
      } else {
        // Subsequent repairs get the discounted multiplier due to overlapping labor
        total += repair.basePrice * repair.secondaryMultiplier;
      }
    });

    return Math.round(total);
  };

  const estimate = calculateEstimate();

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
    } catch {
      toast.error("Erreur réseau. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    // Validate current step fields before proceeding
    const fieldsToValidate = getFieldsForStep(step);
    const isValid = await form.trigger(fieldsToValidate as (keyof QuoteSubmitInput)[]);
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
      <Card className="bg-white/80 border-gray-100 backdrop-blur-md">
        <CardContent className="pt-12 pb-12 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Demande Envoyée !</h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Nous avons bien reçu votre demande de devis. Notre équipe vous contactera très rapidement pour confirmer l&apos;intervention.
          </p>
        </CardContent>
      </Card>
    );
  }

  const categoryRepairs = getRepairsForCategory(selectedCategory as DeviceCategoryId);

  return (
    <Card className="bg-white border-gray-100 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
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
          <span className="text-sm text-gray-400 font-medium hidden sm:inline-block">
            {STEPS[step].title}
          </span>
        </div>
        <CardTitle className="text-2xl text-gray-900">Configurez votre réparation</CardTitle>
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
                          <FormLabel className="text-gray-700 font-semibold">Type d&apos;appareil</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
                            >
                              {(Object.keys(DEVICE_CATEGORY_LABELS) as DeviceCategoryId[]).map((cat) => (
                                <FormItem key={cat}>
                                  <FormControl>
                                    <RadioGroupItem value={cat} className="peer sr-only" />
                                  </FormControl>
                                  <FormLabel className="flex flex-col items-center justify-center text-center rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all h-full min-h-[100px]">
                                    <span className="font-semibold text-sm text-gray-900 mb-1">{DEVICE_CATEGORY_LABELS[cat].title}</span>
                                    <span className="text-xs text-gray-400 font-normal leading-tight hidden sm:block">{DEVICE_CATEGORY_LABELS[cat].description}</span>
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
                          <FormLabel className="text-gray-700 font-semibold">Marque de l&apos;appareil</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-white border-gray-200 text-gray-900">
                                <SelectValue placeholder="Sélectionnez une marque" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {BRANDS.filter(b => b.categories.includes(selectedCategory as DeviceCategoryId)).map(b => (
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
                            <FormLabel className="text-base text-gray-900 font-bold">Sélectionnez la ou les pannes</FormLabel>
                            <p className="text-sm text-gray-500 mt-1">Vous pouvez sélectionner plusieurs pannes. Le prix de la main d&apos;œuvre est dégressif !</p>
                          </div>
                          
                          {categoryRepairs.length === 0 ? (
                            <div className="p-4 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
                              Aucune panne spécifique trouvée pour cette catégorie. Veuillez sélectionner &quot;Autre panne&quot;.
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {categoryRepairs.map((repair) => (
                                <FormField
                                  key={repair.id}
                                  control={form.control}
                                  name="repairs"
                                  render={({ field }) => {
                                    return (
                                      <FormItem
                                        key={repair.id}
                                        className="flex flex-row items-start space-x-3 space-y-0 rounded-xl border border-gray-200 p-4 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                                      >
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value?.includes(repair.id)}
                                            onCheckedChange={(checked) => {
                                              return checked
                                                ? field.onChange([...field.value, repair.id])
                                                : field.onChange(
                                                    field.value?.filter((value) => value !== repair.id)
                                                  )
                                            }}
                                            className="mt-1"
                                          />
                                        </FormControl>
                                        <FormLabel className="font-normal cursor-pointer flex-1">
                                          <span className="font-semibold text-gray-900 block mb-1">{repair.label}</span>
                                          <span className="block text-xs text-gray-500">{repair.description}</span>
                                        </FormLabel>
                                      </FormItem>
                                    )
                                  }}
                                />
                              ))}
                            </div>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* LIVE ESTIMATE BANNER */}
                    <AnimatePresence>
                      {estimate > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-4"
                        >
                          <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-sm font-bold text-blue-900">Estimation de réparation : ~{estimate}€</h4>
                            <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                              Ceci est une estimation basée sur les composants standards. Le prix final sera confirmé par le technicien. 
                              {selectedRepairs.length > 1 && " Les pannes secondaires bénéficient d'un tarif réduit (main d'œuvre mutualisée)."}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
                          <FormLabel className="text-gray-700 font-semibold">Mode de prise en charge</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="flex flex-col space-y-3"
                            >
                              {Object.entries(PICKUP_MODE_META).map(([key, meta]) => (
                                <FormItem key={key} className="flex items-center space-x-3 space-y-0 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                                  <FormControl>
                                    <RadioGroupItem value={key} />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer flex-1">
                                    <span className="font-semibold block text-gray-900">{meta.title} <span className="text-primary text-sm font-bold ml-2">(+{meta.priceEuro}€)</span></span>
                                    <span className="text-gray-500 text-sm mt-1 block">{meta.description}</span>
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="appointmentDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Date souhaitée</FormLabel>
                            <FormControl>
                              <Input type="date" className="bg-white border-gray-200 text-gray-900" {...field} />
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
                            <FormLabel className="text-gray-700">Créneau</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-white border-gray-200 text-gray-900">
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
                            <FormLabel className="text-gray-700">Nom Complet</FormLabel>
                            <FormControl>
                              <Input placeholder="Jean Dupont" className="bg-white border-gray-200" {...field} />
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
                            <FormLabel className="text-gray-700">Email</FormLabel>
                            <FormControl>
                              <Input placeholder="jean@exemple.com" type="email" className="bg-white border-gray-200" {...field} />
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
                            <FormLabel className="text-gray-700">Téléphone</FormLabel>
                            <FormControl>
                              <Input placeholder="06 12 34 56 78" className="bg-white border-gray-200" {...field} />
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
                            <FormLabel className="text-gray-700">Ville</FormLabel>
                            <FormControl>
                              <Input placeholder="Toulouse" className="bg-white border-gray-200" {...field} />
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
                          <FormLabel className="text-gray-700">Message ou détail de la panne (optionnel)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Précisez la panne ou le code modèle de l&apos;appareil..." className="bg-white border-gray-200 resize-none min-h-[100px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="contact.consent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-xl border border-gray-200 p-4 bg-gray-50 mt-4">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} className="mt-0.5" />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-gray-700">J&apos;accepte que mes données soient utilisées pour l&apos;établissement de ce devis gratuit.</FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            
            <CardFooter className="px-0 pt-6 flex justify-between border-t border-gray-100">
              <Button type="button" variant="outline" onClick={prevStep} disabled={step === 0 || isSubmitting} className="border-gray-200 text-gray-700">
                <ArrowLeft className="mr-2 w-4 h-4" /> Retour
              </Button>
              {step < STEPS.length - 1 ? (
                <Button type="button" onClick={nextStep} className="rounded-full shadow-md shadow-primary/30 px-6">
                  Suivant <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="rounded-full shadow-md shadow-primary/30 px-6">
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
