import { Metadata } from "next";
import BoutiqueClient from "./boutique-client";

export const metadata: Metadata = {
  title: "Atelier de Réparation Smartphone Toulouse | La Boutique",
  description: "Venez nous rencontrer directement dans notre atelier de réparation au cœur de Toulouse. Nos techniciens diagnostiquent et réparent vos appareils dans l'heure.",
};

export default function Page() {
  return <BoutiqueClient />;
}
