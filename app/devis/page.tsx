import { Metadata } from "next";
import { QuoteWizard } from "./_components/quote-wizard";

export const metadata: Metadata = {
  title: "Devis Gratuit en Ligne",
  description: "Obtenez un devis gratuit et immédiat pour la réparation de votre smartphone, tablette ou ordinateur.",
};

export default function DevisPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Obtenez votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">devis gratuit</span></h1>
        <p className="text-muted-foreground text-lg">
          Renseignez les informations de votre appareil pour obtenir une estimation immédiate. Réparation sur place en 30 minutes.
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        <QuoteWizard />
      </div>
    </div>
  );
}
