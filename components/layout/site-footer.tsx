import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Wrench } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Wrench className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-lg text-gray-900">{siteConfig.name}</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/" className="hover:text-gray-900 transition-colors">Accueil</Link></li>
              <li><Link href="/services" className="hover:text-gray-900 transition-colors">Services</Link></li>
              <li><Link href="/boutique" className="hover:text-gray-900 transition-colors">La Boutique</Link></li>
              <li><Link href="/contact" className="hover:text-gray-900 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Services</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Écran cassé</li>
              <li>Batterie</li>
              <li>Connecteur de charge</li>
              <li>Désoxydation</li>
              <li>Problème logiciel</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>123 Avenue des Minimes</li>
              <li>31200 Toulouse</li>
              <li>05 12 34 56 78</li>
              <li>contact@labrigademobile.fr</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.</p>
          <p className="mt-2 md:mt-0">
            Fait par <a href="https://www.microdidact.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 font-medium transition-colors">Microdidact</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
