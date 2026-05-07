import { Metadata } from "next";
import ServicesClient from "./services-client";

export const metadata: Metadata = {
  title: "Changement Écran & Batterie | Réparation Express",
  description: "Découvrez nos services de réparation pour smartphones, tablettes et ordinateurs. Changement d'écran, de batterie, désoxydation, avec pièces d'origine et garanties 1 an.",
};

export default function Page() {
  return <ServicesClient />;
}
