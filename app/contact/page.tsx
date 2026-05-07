import { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
  title: "Contactez notre Réparateur à Toulouse",
  description: "Contactez La Brigade Mobile pour toute question sur la réparation de votre smartphone ou tablette. Notre atelier à Toulouse vous accueille sur rendez-vous.",
};

export default function Page() {
  return <ContactClient />;
}
