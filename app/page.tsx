import { Metadata } from "next";
import HomeClient from "./home-client";

export const metadata: Metadata = {
  title: "Réparation Téléphone Toulouse | Déplacement Inclus",
  description: "La Brigade Mobile répare votre smartphone ou tablette directement chez vous ou sur votre lieu de travail à Toulouse. Devis instantané, intervention en 30 minutes.",
};

export default function Page() {
  return <HomeClient />;
}
