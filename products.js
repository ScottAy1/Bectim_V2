/* ==========================================================
   products.js — BECTIM inspection services catalogue & config
   ========================================================== */
const STORE = {
  name: "BECTIM",
  whatsapp: "213555012673",
  address: "Rue Ahmed Assas, Villa N° 06, El Harrach, Alger",
  hours: "Dim–Jeu : 08h00 – 16h30"
};

const PRODUCTS = [
  { id: "cnd-pt", brand: "CND", name: "Contrôle par ressuage (PT)", star: true,
    image: "assets/bectim/photos/pt-penetrant.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Assemblages soudés (fabrication, exploitation, réparation, périodique)",
    cpu: "Double mètre, torche, loupe, luxmètre, pyromètre",
    camera: "ASME V · VIII · B31.1 · B31.3 · AWS D1.1 · API 1104",
    battery: "PRO-INS-PT-001",
    extras: ["Organisme Type A", "ISO/IEC 17020:2012"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "CND", hex: "#0381fe" }] },

  { id: "cnd-vt", brand: "CND", name: "Contrôle visuel (VT)",
    image: "assets/bectim/photos/vt-welding.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Assemblages soudés des équipements et installations industrielles",
    cpu: "Lampe, loupe, jauge de soudage, thermomètre IR, luxmètre",
    camera: "ASME V · VIII · B31.3 · API 1104 · API 650",
    battery: "PVT.TECH.022",
    extras: ["Organisme Type A", "ISO/IEC 17020:2012"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "CND", hex: "#0381fe" }] },

  { id: "cnd-ut", brand: "CND", name: "Contrôle par ultrasons (UT)",
    image: "assets/bectim/photos/ut-pipeline.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Détection de défauts dans les assemblages soudés, mesure d’épaisseur",
    cpu: "Appareil UT, palpeurs, blocs de référence, cales étalons",
    camera: "ASME V · VIII · B31.1 · B31.3 · ASTM E164/E114/E587 · AWS D1.1 · API 1104",
    battery: "PUT.TECH.021",
    extras: ["Organisme Type A", "ISO/IEC 17020:2012"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "CND", hex: "#0381fe" }] },

  { id: "apl-suspendues", brand: "Levage", name: "Appareils à charges suspendues",
    image: "assets/bectim/photos/apl-crane.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Ponts et portiques roulants, treuils (VT)",
    cpu: "Pied à coulisse",
    camera: "Décret 91-05 · ISO 4310 · NF EN 13000 · ISO 9927-1/-5 · ISO 4308-1 · ISO 4309 · NF EN 15011",
    battery: "PAPL.Tech.018",
    extras: ["Inspection périodique", "Avant mise en exploitation", "Après modification"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "Levage", hex: "#1428a0" }] },

  { id: "apl-portees", brand: "Levage", name: "Appareils à charges portées",
    image: "assets/bectim/photos/apl-forklift.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Chariots élévateurs, nacelles (VT)",
    cpu: "Pied à coulisse",
    camera: "Décret 91-05 · ISO 3691-1",
    battery: "PAPL.Tech.018",
    extras: ["Inspection périodique", "Avant mise en exploitation", "Après modification"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "Levage", hex: "#1428a0" }] },

  { id: "agreage-manufactures", brand: "Agréage", name: "Agréage des produits manufacturés",
    image: "assets/bectim/photos/agreage-containers.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Inspection quantitative et visuelle lors des échanges commerciaux",
    cpu: "Appareil photo, calculatrice",
    camera: "Fiches techniques · normes spécifiques",
    battery: "PAG.TECH.019 / .019.02",
    extras: ["Tierce partie Type A", "ISO/IEC 17020:2012"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "Agréage", hex: "#0d1f47" }] },

  { id: "agreage-agro", brand: "Agréage", name: "Agréage des produits agroalimentaires",
    image: "assets/bectim/photos/agreage-grain.jpg",
    condition: "ALGERAC N° 2-095", stock: "Disponible",
    screen: "Inspection quantitative et visuelle lors des échanges commerciaux",
    cpu: "Appareil photo, calculatrice",
    camera: "Fiches techniques · normes spécifiques",
    battery: "PAG.TECH.019 / .019.01",
    extras: ["Tierce partie Type A", "ISO/IEC 17020:2012"],
    variants: [{ label: "Sur devis", price: 0 }],
    colors: [{ name: "Agréage", hex: "#0d1f47" }] }
];

const ZONES = {
  A: { stop: 0, home: 0, time: "Sur rendez-vous" },
  B: { stop: 0, home: 0, time: "Déploiement rapide" }
};
const WILAYAS = ("Alger:A|Zones d'intervention nationales:B")
  .split("|").map(s => { const [name, zone] = s.split(":"); return { name, zone }; });
