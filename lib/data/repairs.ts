import type { DeviceCategoryId } from "./brands";

/** Types de panne étendus pour toutes les catégories de la Brigade Mobile */

export const REPAIR_IDS = [
  // Mobile / Tablet / General
  "screen",
  "battery",
  "camera",
  "chargePort",
  "speaker",
  "desox",
  "software",
  "unlock",
  // Computer specific
  "keyboard",
  "storage",
  "ram",
  "thermalPaste",
  "dataRecovery",
  "motherboard",
  // Console specific
  "hdmi",
  "joystick",
  "discDrive",
  "powerSupply",
  // Smartwatch
  "watchScreen",
  "watchBattery",
  "watchSensors",
  // Drone specific
  "propellers",
  "gimbal",
  "motors",
  "droneShell",
  // Camera specific
  "lens",
  "cameraSensor",
  "flash",
  // Scooter specific
  "tire",
  "brakes",
  "accelerator",
  "scooterController",
  // Appliance (Thermomix)
  "blades",
  "applianceMotor",
  "applianceScreen",
  "scale",
  // Catch-all
  "other",
] as const;

export type RepairId = (typeof REPAIR_IDS)[number];

export interface RepairInfo {
  id: RepairId;
  label: string;
  description: string;
  /** Prix de base estimatif utilisé par l'algorithme de devis (100% pour la première panne) */
  basePrice: number;
  /** Pourcentage du prix appliqué si cette panne est secondaire (Mutualisation de main d'œuvre) */
  secondaryMultiplier: number;
  /** Catégories d'appareils compatibles avec cette panne */
  categories: DeviceCategoryId[];
}

export const REPAIR_DATA: Record<RepairId, RepairInfo> = {
  // --- MOBILE & TABLET ---
  screen: {
    id: "screen", label: "Écran / vitre / tactile", description: "Casse, lignes, taches, tactile mort",
    basePrice: 120, secondaryMultiplier: 0.8,
    categories: ["smartphone", "tablet", "computer", "other"]
  },
  battery: {
    id: "battery", label: "Batterie", description: "Autonomie faible, gonflement, ne charge plus",
    basePrice: 60, secondaryMultiplier: 0.5, // -50% si l'écran est déjà enlevé par ex
    categories: ["smartphone", "tablet", "computer", "scooter", "drone", "camera", "other"]
  },
  camera: {
    id: "camera", label: "Appareil photo (Avant/Arrière)", description: "Flou, noir, lentille cassée",
    basePrice: 70, secondaryMultiplier: 0.6,
    categories: ["smartphone", "tablet"]
  },
  chargePort: {
    id: "chargePort", label: "Connecteur de charge", description: "Charge intermittente, port abîmé",
    basePrice: 65, secondaryMultiplier: 0.5,
    categories: ["smartphone", "tablet", "computer", "console", "camera", "other"]
  },
  speaker: {
    id: "speaker", label: "Haut-parleur / micro", description: "Pas de son, son distordu, micro HS",
    basePrice: 50, secondaryMultiplier: 0.5,
    categories: ["smartphone", "tablet", "computer", "console"]
  },
  desox: {
    id: "desox", label: "Désoxydation (liquide)", description: "Traitement après contact avec l'eau",
    basePrice: 60, secondaryMultiplier: 1.0, // Toujours plein pot (beaucoup de main d'oeuvre)
    categories: ["smartphone", "tablet", "computer", "smartwatch", "camera", "drone", "other"]
  },
  software: {
    id: "software", label: "Logiciel / Système", description: "Blocages, bootloop, restauration",
    basePrice: 40, secondaryMultiplier: 0.5,
    categories: ["smartphone", "tablet", "computer", "console", "smartwatch"]
  },
  unlock: {
    id: "unlock", label: "Déblocage", description: "Mot de passe oublié, FRP (sous conditions)",
    basePrice: 50, secondaryMultiplier: 0.8,
    categories: ["smartphone", "tablet", "computer"]
  },

  // --- COMPUTER ---
  keyboard: {
    id: "keyboard", label: "Clavier / Touchpad", description: "Touches manquantes, ne répond plus",
    basePrice: 90, secondaryMultiplier: 0.7,
    categories: ["computer"]
  },
  storage: {
    id: "storage", label: "Disque Dur / SSD", description: "Lenteur extrême, dossier point d'interrogation",
    basePrice: 100, secondaryMultiplier: 0.8,
    categories: ["computer", "console"]
  },
  ram: {
    id: "ram", label: "Mémoire RAM", description: "Bips au démarrage, écran bleu, lenteurs",
    basePrice: 70, secondaryMultiplier: 0.7,
    categories: ["computer"]
  },
  thermalPaste: {
    id: "thermalPaste", label: "Surchauffe / Pâte thermique", description: "Ventilateur bruyant, appareil brûlant",
    basePrice: 60, secondaryMultiplier: 0.3, // Très facile si on a déjà ouvert pour autre chose
    categories: ["computer", "console"]
  },
  dataRecovery: {
    id: "dataRecovery", label: "Récupération de données", description: "Sauvetage de fichiers perdus/supprimés",
    basePrice: 150, secondaryMultiplier: 1.0,
    categories: ["smartphone", "tablet", "computer", "camera", "drone"]
  },
  motherboard: {
    id: "motherboard", label: "Carte Mère (Micro-soudure)", description: "Court-circuit, puce défectueuse",
    basePrice: 180, secondaryMultiplier: 1.0,
    categories: ["smartphone", "tablet", "computer", "console"]
  },

  // --- CONSOLE ---
  hdmi: {
    id: "hdmi", label: "Port HDMI", description: "Pas d'image, port cassé ou tordu",
    basePrice: 80, secondaryMultiplier: 0.6,
    categories: ["console"]
  },
  joystick: {
    id: "joystick", label: "Joy-Con / Manette (Drift)", description: "Le personnage bouge tout seul",
    basePrice: 35, secondaryMultiplier: 0.7,
    categories: ["console"]
  },
  discDrive: {
    id: "discDrive", label: "Lecteur CD / Cartouche", description: "Disque non reconnu, bruit d'éjection",
    basePrice: 90, secondaryMultiplier: 0.8,
    categories: ["console"]
  },
  powerSupply: {
    id: "powerSupply", label: "Alimentation", description: "La console ne s'allume plus du tout",
    basePrice: 85, secondaryMultiplier: 0.8,
    categories: ["console"]
  },

  // --- SMARTWATCH ---
  watchScreen: {
    id: "watchScreen", label: "Écran / OLED", description: "Écran brisé, tactile inactif",
    basePrice: 110, secondaryMultiplier: 0.8,
    categories: ["smartwatch"]
  },
  watchBattery: {
    id: "watchBattery", label: "Batterie Montre", description: "Ne tient plus la charge",
    basePrice: 50, secondaryMultiplier: 0.6,
    categories: ["smartwatch"]
  },
  watchSensors: {
    id: "watchSensors", label: "Capteurs / Boutons", description: "Bouton latéral bloqué, capteur cardio HS",
    basePrice: 65, secondaryMultiplier: 0.7,
    categories: ["smartwatch"]
  },

  // --- DRONE ---
  propellers: {
    id: "propellers", label: "Hélices / Bras", description: "Bras cassé suite à un crash, hélices abîmées",
    basePrice: 75, secondaryMultiplier: 0.6,
    categories: ["drone"]
  },
  gimbal: {
    id: "gimbal", label: "Nacelle / Caméra (Gimbal)", description: "Caméra bloquée, erreur nacelle",
    basePrice: 130, secondaryMultiplier: 0.8,
    categories: ["drone"]
  },
  motors: {
    id: "motors", label: "Moteurs", description: "Moteur bloqué, bip constant, ne décolle pas",
    basePrice: 90, secondaryMultiplier: 0.6,
    categories: ["drone"]
  },
  droneShell: {
    id: "droneShell", label: "Coque / Châssis", description: "Coque fissurée ou cassée",
    basePrice: 85, secondaryMultiplier: 0.5,
    categories: ["drone"]
  },

  // --- CAMERA ---
  lens: {
    id: "lens", label: "Objectif / Lentille", description: "Lentille rayée, erreur d'objectif bloqué",
    basePrice: 110, secondaryMultiplier: 0.8,
    categories: ["camera"]
  },
  cameraSensor: {
    id: "cameraSensor", label: "Capteur d'image", description: "Taches sur toutes les photos, capteur rayé",
    basePrice: 160, secondaryMultiplier: 0.9,
    categories: ["camera"]
  },
  flash: {
    id: "flash", label: "Flash / Éclairage", description: "Le flash ne se déclenche plus",
    basePrice: 70, secondaryMultiplier: 0.6,
    categories: ["camera", "smartphone"]
  },

  // --- SCOOTER ---
  tire: {
    id: "tire", label: "Pneu / Chambre à air", description: "Crevaison, pneu usé (Roue pleine ou gonflable)",
    basePrice: 45, secondaryMultiplier: 0.8,
    categories: ["scooter"]
  },
  brakes: {
    id: "brakes", label: "Freins", description: "Câble cassé, plaquettes usées, disque voilé",
    basePrice: 55, secondaryMultiplier: 0.6,
    categories: ["scooter"]
  },
  accelerator: {
    id: "accelerator", label: "Accélérateur", description: "Ne répond plus, erreur E14",
    basePrice: 50, secondaryMultiplier: 0.6,
    categories: ["scooter"]
  },
  scooterController: {
    id: "scooterController", label: "Contrôleur / Écran", description: "Erreur moteur, écran noir, bip continu",
    basePrice: 90, secondaryMultiplier: 0.8,
    categories: ["scooter"]
  },

  // --- APPLIANCE (Thermomix) ---
  blades: {
    id: "blades", label: "Couteaux / Lames", description: "Ne mixe plus, fuite au niveau du bol",
    basePrice: 80, secondaryMultiplier: 0.9,
    categories: ["appliance"]
  },
  applianceMotor: {
    id: "applianceMotor", label: "Moteur", description: "Odeur de brûlé, bruit anormal, erreur C34",
    basePrice: 150, secondaryMultiplier: 0.8,
    categories: ["appliance"]
  },
  applianceScreen: {
    id: "applianceScreen", label: "Écran / Molette", description: "Tactile HS, molette tourne dans le vide",
    basePrice: 130, secondaryMultiplier: 0.7,
    categories: ["appliance"]
  },
  scale: {
    id: "scale", label: "Balance intégrée", description: "Poids bloqué à 0, Max, affiche des valeurs folles",
    basePrice: 90, secondaryMultiplier: 0.6,
    categories: ["appliance"]
  },

  // --- CATCH ALL ---
  other: {
    id: "other", label: "Autre panne", description: "Précisez dans l'étape suivante",
    basePrice: 50, secondaryMultiplier: 1.0,
    categories: ["smartphone", "tablet", "computer", "console", "smartwatch", "drone", "camera", "scooter", "appliance", "other"]
  },
};

export function getRepairsForCategory(category: DeviceCategoryId): RepairInfo[] {
  return Object.values(REPAIR_DATA).filter((r) => r.categories.includes(category));
}
