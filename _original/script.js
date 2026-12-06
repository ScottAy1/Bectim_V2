// ==========================================================
// BECTIM — Expertise technique, inspection & contrôle
// Update STORE, HERO_SLIDES, PHONES, and PARTNERS to customize.
// ==========================================================
(() => {
  const STORE = {
    name: "BECTIM",
    whatsapp: "213555012673",
    commercialWhatsapp: "213555012673",
    email: "bectim_expertise@bectim.com",
    commercialEmail: "bectim_expertise@bectim.com",
    secondaryEmail: "bectim_expertise@yahoo.fr",
    phoneDisplay: "020 43 45 11",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rue+Ahmed+Assas+El+Harrach+Alger"
  };

  // Hero slides presenting BECTIM's accredited inspection domains.
  const HERO_SLIDES = [
    {
      scene: "store",
      progressLabel: "BECTIM",
      kicker: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
      title: "BECTIM",
      titleLogo: "assets/logo/slogo.png",
      titleLogoAlt: "BECTIM — Inspection",
      subtitle: [
        "BECTIM : l'organisme d'inspection accrédité qui associe rigueur technique, réactivité, traçabilité et proximité avec le client.",
        "BECTIM, basée à Alger, fournit exclusivement des services d’inspection de tierce partie indépendante : contrôle des assemblages soudés par PT, VT et UT, inspection des appareils de levage et agréage des produits manufacturés et agroalimentaires.",
        "Accréditée par ALGERAC (Département Inspection) selon ISO/IEC 17020:2012 — certificat N° 2-095."
      ],
      mission: "ISO/IEC 17020:2012 • TYPE A • ALGERAC N° 2-095 ↗",
      loadLabel: "ALGERAC N° 2-095 // TYPE A",
      image: "assets/bectim/photos/ut-pipeline.jpg",
      foreground: "assets/bectim/cnd-inspection.svg",
      foregroundAlt: "BECTIM Contrôle Non Destructif"
    },
    {
      scene: "galaxy",
      progressLabel: "CND (PT · VT · UT)",
      kicker: "ESSAIS NON DESTRUCTIFS",
      title: "CONTRÔLE CND",
      subtitle: "Contrôle par ressuage (PT), contrôle visuel (VT) et contrôle par ultrasons (UT) sur assemblages soudés.",
      mission: "PT · VT · UT • ASME · AWS · API · ASTM",
      loadLabel: "CND // 3 MÉTHODES ACCRÉDITÉES",
      image: "assets/bectim/photos/pt-penetrant.jpg",
      foreground: "assets/bectim/cnd-inspection.svg",
      foregroundAlt: "Contrôle non destructif des assemblages soudés"
    },
    {
      scene: "distribution",
      progressLabel: "LEVAGE (APL)",
      kicker: "INSPECTION RÉGLEMENTAIRE",
      title: "APPAREILS DE LEVAGE",
      subtitle: "Ponts et portiques roulants, treuils, chariots élévateurs et nacelles : inspection périodique, avant mise en exploitation ou après modification.",
      mission: "DÉCRET 91-05 • ISO 4310 • NF EN 13000 ↗",
      loadLabel: "LEVAGE // CHARGES SUSPENDUES & PORTÉES",
      image: "assets/bectim/photos/apl-crane.jpg",
      foreground: "assets/bectim/levage-inspection.svg",
      foregroundAlt: "Inspection des appareils de levage"
    },
    {
      scene: "accessories",
      progressLabel: "AGRÉAGE",
      kicker: "ÉCHANGES COMMERCIAUX",
      title: "AGRÉAGE PRODUITS",
      subtitle: "Inspection quantitative et visuelle des produits manufacturés et agroalimentaires lors des échanges commerciaux.",
      mission: "PRODUITS MANUFACTURÉS • AGROALIMENTAIRE",
      loadLabel: "AGRÉAGE // PAG.TECH.019",
      image: "assets/bectim/photos/agreage-containers.jpg",
      foreground: "assets/bectim/agreage-inspection.svg",
      foregroundAlt: "Agréage de produits manufacturés et agroalimentaires"
    }
  ];

  const SCOPE_CATEGORIES = [
    {
      id: "cnd",
      num: "01",
      code: "CND",
      label: "CND · Contrôle Non Destructif",
      shortLabel: "CND",
      image: "assets/bectim/photos/ut-pipeline.jpg",
      desc: "Contrôle des assemblages soudés des équipements et installations industrielles par ressuage (PT), contrôle visuel (VT) et ultrasons (UT)."
    },
    {
      id: "apl",
      num: "02",
      code: "APL",
      label: "APL · Appareils de Levage",
      shortLabel: "APL · Levage",
      image: "assets/bectim/photos/apl-crane.jpg",
      desc: "Inspection périodique, avant mise en exploitation et après modification des appareils de levage à charges suspendues et à charges portées."
    },
    {
      id: "agreage",
      num: "03",
      code: "AGRÉAGE",
      label: "Agréage des produits",
      shortLabel: "Agréage",
      image: "assets/bectim/photos/agreage-containers.jpg",
      desc: "Inspection quantitative et visuelle lors des échanges commerciaux pour les produits manufacturés et agroalimentaires."
    }
  ];

  const PHONES = [
    {
      id: "cnd-pt",
      category: "cnd",
      subCode: "PT",
      subName: "Ressuage (PT)",
      model: "Contrôle par ressuage (PT)",
      badge: "PORTÉE CND · SOUS-CATÉGORIE PT · ALGERAC N° 2-095",
      condition: "Tierce partie Type A · ISO/IEC 17020:2012",
      price: "Sur devis",
      summary: "Assemblages soudés : en fabrication, en exploitation, après réparation, périodique.",
      image: "assets/bectim/photos/pt-penetrant.jpg",
      specs: {
        screen: "CND — Contrôle Non Destructif",
        chip: "Double mètre, torche, loupe, luxmètre, pyromètre",
        camera: "ASME V · VIII · B31.1 · B31.3 · AWS D1.1 · API 1104",
        battery: "ALGERAC N° 2-095",
        storage: "PRO-INS-PT-001",
        network: "En fabrication, en exploitation, après réparation, périodique",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    },
    {
      id: "cnd-vt",
      category: "cnd",
      subCode: "VT",
      subName: "Visuel (VT)",
      model: "Contrôle visuel (VT)",
      badge: "PORTÉE CND · SOUS-CATÉGORIE VT · ALGERAC N° 2-095",
      condition: "Tierce partie Type A · ISO/IEC 17020:2012",
      price: "Sur devis",
      summary: "Assemblages soudés des équipements et installations industrielles.",
      image: "assets/bectim/photos/vt-welding.jpg",
      specs: {
        screen: "CND — Contrôle Non Destructif",
        chip: "Lampe, loupe, jauge de soudage, thermomètre IR, luxmètre",
        camera: "ASME V · VIII · B31.3 · API 1104 · API 650",
        battery: "ALGERAC N° 2-095",
        storage: "PVT.TECH.022",
        network: "Équipements et installations industrielles",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    },
    {
      id: "cnd-ut",
      category: "cnd",
      subCode: "UT",
      subName: "Ultrasons (UT)",
      model: "Contrôle par ultrasons (UT)",
      badge: "PORTÉE CND · SOUS-CATÉGORIE UT · ALGERAC N° 2-095",
      condition: "Tierce partie Type A · ISO/IEC 17020:2012",
      price: "Sur devis",
      summary: "Détection de défauts dans les assemblages soudés, mesure d’épaisseur.",
      image: "assets/bectim/photos/ut-pipeline.jpg",
      specs: {
        screen: "CND — Contrôle Non Destructif",
        chip: "Appareil UT, palpeurs, blocs de référence, cales étalons",
        camera: "ASME V · VIII · B31.1 · B31.3 · ASTM E164/E114/E587 · AWS D1.1 · API 1104",
        battery: "ALGERAC N° 2-095",
        storage: "PUT.TECH.021",
        network: "Détection de défauts & mesure d’épaisseur",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    },
    {
      id: "apl-suspendues",
      category: "apl",
      subCode: "APL-S",
      subName: "Charges suspendues",
      model: "Appareils à charges suspendues",
      badge: "PORTÉE APL · CHARGES SUSPENDUES · ALGERAC N° 2-095",
      condition: "Inspection périodique, avant mise en exploitation, après modification (VT)",
      price: "Sur devis",
      summary: "Ponts et portiques roulants, treuils : inspection périodique, avant mise en exploitation, après modification (VT).",
      image: "assets/bectim/photos/apl-crane.jpg",
      specs: {
        screen: "Levage (APL) — Charges suspendues",
        chip: "Pied à coulisse",
        camera: "Décret 91-05 · ISO 4310 · NF EN 13000 · ISO 9927-1/-5 · ISO 4308-1 · ISO 4309 · NF EN 15011",
        battery: "ALGERAC N° 2-095",
        storage: "PAPL.Tech.018",
        network: "Ponts et portiques roulants, treuils",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    },
    {
      id: "apl-portees",
      category: "apl",
      subCode: "APL-P",
      subName: "Charges portées",
      model: "Appareils à charges portées",
      badge: "PORTÉE APL · CHARGES PORTÉES · ALGERAC N° 2-095",
      condition: "Inspection périodique, avant mise en exploitation, après modification (VT)",
      price: "Sur devis",
      summary: "Chariots élévateurs, nacelles : inspection périodique, avant mise en exploitation, après modification (VT).",
      image: "assets/bectim/photos/apl-forklift.jpg",
      specs: {
        screen: "Levage (APL) — Charges portées",
        chip: "Pied à coulisse",
        camera: "Décret 91-05 · ISO 3691-1",
        battery: "ALGERAC N° 2-095",
        storage: "PAPL.Tech.018",
        network: "Chariots élévateurs, nacelles",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    },
    {
      id: "agreage-manufactures",
      category: "agreage",
      subCode: "AG-M",
      subName: "Produits manufacturés",
      model: "Agréage des produits manufacturés",
      badge: "PORTÉE AGRÉAGE · PRODUITS MANUFACTURÉS · ALGERAC N° 2-095",
      condition: "Inspection quantitative et visuelle lors des échanges commerciaux",
      price: "Sur devis",
      summary: "Inspection quantitative et visuelle lors des échanges commerciaux.",
      image: "assets/bectim/photos/agreage-containers.jpg",
      specs: {
        screen: "Agréage — Produits manufacturés",
        chip: "Appareil photo, calculatrice",
        camera: "Fiches techniques · normes spécifiques",
        battery: "ALGERAC N° 2-095",
        storage: "PAG.TECH.019 / .019.02",
        network: "Inspection quantitative et visuelle",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    },
    {
      id: "agreage-agro",
      category: "agreage",
      subCode: "AG-A",
      subName: "Produits agroalimentaires",
      model: "Agréage des produits agroalimentaires",
      badge: "PORTÉE AGRÉAGE · PRODUITS AGROALIMENTAIRES · ALGERAC N° 2-095",
      condition: "Inspection quantitative et visuelle lors des échanges commerciaux",
      price: "Sur devis",
      summary: "Inspection quantitative et visuelle lors des échanges commerciaux.",
      image: "assets/bectim/photos/agreage-grain.jpg",
      specs: {
        screen: "Agréage — Produits agroalimentaires",
        chip: "Appareil photo, calculatrice",
        camera: "Fiches techniques · normes spécifiques",
        battery: "ALGERAC N° 2-095",
        storage: "PAG.TECH.019 / .019.01",
        network: "Inspection quantitative et visuelle",
        protection: "Organisme d’inspection tierce partie de type A",
        warranty: "Rapport traçable & conforme ISO/IEC 17020:2012"
      }
    }
  ];

  const PROMO_PHONES = PHONES;
  const PARTNERS = [
    { name: "Contrôle PT · ASME V / VIII · API 1104", sector: "energy", label: "Pétrole, gaz & énergie", logo: "accreditation-badge.svg" },
    { name: "Contrôle UT · ASTM E164 / E114 / E587", sector: "energy", label: "Pétrole, gaz & énergie", logo: "accreditation-badge.svg" },
    { name: "Contrôle VT · ASME B31.3 · API 650", sector: "industry", label: "Industrie & construction métallique", logo: "accreditation-badge.svg" },
    { name: "Assemblages soudés · AWS D1.1", sector: "industry", label: "Industrie & construction métallique", logo: "accreditation-badge.svg" },
    { name: "Charges suspendues · ISO 4310 · NF EN 13000", sector: "logistics", label: "Logistique & manutention", logo: "accreditation-badge.svg" },
    { name: "Charges portées · Décret 91-05 · ISO 3691-1", sector: "logistics", label: "Logistique & manutention", logo: "accreditation-badge.svg" },
    { name: "Produits manufacturés · PAG.TECH.019.02", sector: "trade", label: "Commerce & agroalimentaire", logo: "accreditation-badge.svg" },
    { name: "Produits agroalimentaires · PAG.TECH.019.01", sector: "trade", label: "Commerce & agroalimentaire", logo: "accreditation-badge.svg" }
  ];
  const SPEC_LABELS = {
    screen: "Domaine",
    chip: "Équipements",
    camera: "Référentiels & Normes",
    battery: "Accréditation",
    storage: "Procédure interne",
    network: "Champ d'application",
    condition: "Statut",
    feature: "Méthodes",
    protection: "Indépendance",
    updates: "Annexe technique",
    warranty: "Traçabilité",
    origin: "Siège",
    memory: "Instruments",
    connectivity: "Déploiement",
    software: "Norme"
  };
  const TRANSLATIONS = {
    fr: {
      meta: {
        title: "BECTIM — Expertise technique, inspection & contrôle",
        description: "BECTIM — Organisme d’inspection tierce partie de type A accrédité ALGERAC N° 2-095 selon ISO/IEC 17020:2012 à Alger. CND (PT, VT, UT), appareils de levage et agréage."
      },
      intro: {
        sub: "BECTIM <span>• Alger</span>",
        caption: "ALGERAC N° 2-095 • ISO/IEC 17020:2012",
        skip: "Passer l'intro"
      },
      nav: {
        aria: "Navigation principale",
        langAria: "Choisir la langue",
        catalogue: "Domaines & Activités",
        accessories: "Méthodes & Équipements",
        partners: "Secteurs & Normes",
        about: "À propos",
        becomePartner: "Pourquoi BECTIM",
        selection: "Portée ALGERAC",
        contact: "Contact",
        whatsapp: "Devis / WhatsApp",
        email: "E-mail",
        emailDirect: "Envoyer un e-mail",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu"
      },
      hero: {
        eyebrow: "ORGANISME D’INSPECTION TIERCE PARTIE DE TYPE A",
        cta: "Nos activités",
        aboutBtn: "À propos de BECTIM",
        missionLabel: "ACCRÉDITATION // ALGERAC N° 2-095",
        checkpoints: "DOMAINES",
        prevAria: "Présentation précédente",
        nextAria: "Présentation suivante",
        slideAria: "Afficher"
      },
      trust: {
        stockTitle: "Accrédité ALGERAC",
        stockDesc: "Certificat N° 2-095 · ISO/IEC 17020:2012",
        deliveryTitle: "Tierce partie Type A",
        deliveryDesc: "Précision, indépendance et rigueur technique",
        replyTitle: "Contact direct",
        replyDesc: 'Joignez-nous au <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a>',
        b2bTitle: "Inspecteurs qualifiés",
        b2bDesc: "Formés aux méthodes PT, VT, UT et APL",
        warrantyTitle: "Déploiement rapide",
        warrantyDesc: "Intervention rapide sur site chez le client"
      },
      catalogue: {
        eyebrow: "Portée d’accréditation ALGERAC N° 2-095",
        title: "Domaines & Activités.",
        desc: "Sélectionnez une portée d’accréditation pour découvrir nos prestations détaillées et envoyer une demande d’intervention par WhatsApp ou e-mail.",
        categoryAria: "Choisir une portée d'accréditation",
        subAria: "Choisir une sous-catégorie",
        allCategories: "Toutes les portées",
        allSub: "Toutes les sous-catégories",
        scopePrefix: "PORTÉE",
        step1: "01 · Choisir une portée",
        step2: "02 · Sélectionner la prestation",
        step3: "03 · Envoyer sur WhatsApp ou E-mail",
        selectPrompt: "Cliquez sur l’une des 3 portées accréditées ci-dessus pour explorer ses sous-catégories, consulter les référentiels techniques et remplir le formulaire de demande.",
        discoverScope: "Explorer cette portée",
        selectedScope: "Portée sélectionnée",
        closeScope: "Fermer et revenir aux 3 portées",
        servicesCount: count => `${count} prestations`,
        fullSheet: "Fiche technique complète",
        goToForm: "Demander un devis / intervention",
        explore: "Voir les détails",
        exploreAria: "Consulter",
        orderWhatsapp: "Demander sur WhatsApp",
        orderEmail: "Demander un devis",
        formEyebrow: "ÉTAPE 03 · DEMANDE D’INTERVENTION / DEVIS",
        formTitle: "Envoyer votre demande pour cette prestation.",
        formDesc: "Complétez vos informations ci-dessous puis choisissez l’envoi instantané via WhatsApp ou par e-mail à bectim_expertise@bectim.com.",
        formServiceLabel: "Portée & Prestation choisie",
        formCompanyLabel: "Nom / Entreprise *",
        formCompanyPh: "Ex. Société industrielle / Nom complet",
        formPhoneLabel: "Téléphone *",
        formPhonePh: "Ex. 0555 XX XX XX",
        formEmailLabel: "Votre e-mail (optionnel)",
        formEmailPh: "nom@entreprise.com",
        formSiteLabel: "Site / Wilaya & délai souhaité",
        formSitePh: "Ex. Alger · Semaine prochaine",
        formNotesLabel: "Détails techniques / Équipements / Quantité",
        formNotesPh: "Précisez la nature des soudures, appareils de levage ou lots à inspecter...",
        formSendWa: "Envoyer via WhatsApp",
        formSendEmail: "Envoyer par E-mail (@bectim.com)",
        formErrRequired: "Veuillez renseigner au moins votre nom/entreprise et votre numéro de téléphone.",
        formReadyWa: "Ouverture de WhatsApp avec votre demande pré-remplie...",
        formReadyEmail: "Préparation de votre e-mail vers bectim_expertise@bectim.com..."
      },
      scopeCategories: {
        cnd: {
          code: "CND",
          label: "CND · Contrôle Non Destructif",
          shortLabel: "CND",
          desc: "Contrôle des assemblages soudés des équipements et installations industrielles par ressuage (PT), contrôle visuel (VT) et ultrasons (UT)."
        },
        apl: {
          code: "APL",
          label: "APL · Appareils de Levage",
          shortLabel: "APL · Levage",
          desc: "Inspection périodique, avant mise en exploitation et après modification des appareils de levage à charges suspendues et à charges portées."
        },
        agreage: {
          code: "AGRÉAGE",
          label: "Agréage des produits",
          shortLabel: "Agréage",
          desc: "Inspection quantitative et visuelle lors des échanges commerciaux pour les produits manufacturés et agroalimentaires."
        }
      },
      service: {
        distTitle: "Accrédité. Indépendant. Fiable.",
        distDesc: "BECTIM est accréditée par ALGERAC (Département Inspection) selon ISO/IEC 17020:2012 en tant qu’organisme d’inspection de type A.",
        warrantyTitle: "Reconnaissance EA-MLA · ILAC-MRA",
        warrantyDesc: "ALGERAC est signataire des accords de reconnaissance internationale EA-MLA et ILAC-MRA garantissant la fiabilité de nos rapports.",
        partnerTitle: "Certificat ALGERAC N° 2-095",
        partnerDesc: "Portée couvrant les essais non destructifs (PT, VT, UT), le levage (APL) et l’agréage commercial selon l’annexe technique (Rév 00)."
      },
      sav: {
        title: "Accréditation ALGERAC & Annexe technique",
        p1: "L’accréditation <strong>ALGERAC N° 2-095 (ISO/IEC 17020:2012 — Organisme de Type A)</strong> couvre uniquement les activités listées dans l’annexe technique (Rév 00).",
        p2: 'Siège social & direction technique :<br><strong>BECTIM</strong><br>Rue Ahmed Assas, Villa N° 06, El Harrach, Alger<br>Tél. : <span class="ltr-num">020 43 45 11</span> · Mobile : <span class="ltr-num">0555 01 26 73</span><br>E-mail : <a href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a> · Site : <a href="https://bectim.com" target="_blank" rel="noopener noreferrer">www.bectim.com</a>',
        p3: "Pour toute demande d’intervention ou de devis, précisez votre secteur, le type d’inspection souhaité, le site et le délai envisagé."
      },
      accessories: {
        eyebrow: "MÉTHODES & ÉQUIPEMENTS DE PRÉCISION",
        title: "Instruments adaptés à chaque technique.",
        desc: "Des équipements étalonnés et des procédures normatives reconnues pour chaque intervention sur site.",
        c1Title: "Ressuage (PT)",
        c1Desc: "Double mètre, torche, loupe, luxmètre, pyromètre · ASME V / VIII / AWS D1.1 / API 1104",
        c2Title: "Contrôle visuel (VT)",
        c2Desc: "Lampe, loupe, jauge de soudage, thermomètre IR, luxmètre · ASME V / B31.3 / API 650",
        c3Title: "Ultrasons (UT)",
        c3Desc: "Appareil UT, palpeurs, blocs de référence, cales étalons · ASTM E164 / E114 / E587",
        c4Title: "Levage (APL)",
        c4Desc: "Ponts roulants, portiques, treuils, chariots élévateurs & nacelles · Décret 91-05",
        c5Title: "Agréage commercial",
        c5Desc: "Inspection quantitative et visuelle · Produits manufacturés & agroalimentaires",
        cta: "Demander une intervention",
        ctaEmail: "Demander un devis par e-mail"
      },
      becomePartner: {
        eyebrow: "POURQUOI CHOISIR BECTIM · ISO/IEC 17020:2012",
        title: "Précision, indépendance et rigueur technique.",
        desc: "BECTIM combine indépendance d’organisme tierce partie de type A, réactivité terrain et traçabilité complète de ses rapports d’inspection. Contactez notre équipe pour planifier une intervention ou obtenir un devis.",
        ctaPrimary: "Demander une intervention / Devis",
        ctaEmail: "Nous contacter directement",
        p1Title: "Personnel qualifié",
        p1Desc: "Inspecteurs formés aux méthodes PT, VT, UT et APL.",
        p2Title: "Équipements de précision",
        p2Desc: "Instruments adaptés à chaque technique d’inspection.",
        p3Title: "Rapports traçables & conformes",
        p3Desc: "Procédures internes et référentiels normatifs reconnus.",
        p4Title: "Intervention sur site",
        p4Desc: "Déploiement rapide chez le client."
      },
      partners: {
        eyebrow: "SECTEURS & RÉFÉRENTIELS",
        title: "Nos secteurs d’intervention.",
        desc: "BECTIM déploie ses inspecteurs qualifiés sur site pour répondre aux exigences techniques et réglementaires de chaque secteur.",
        fAll: "Tous",
        fEnergy: "Pétrole, gaz & énergie",
        fIndustry: "Industrie & construction métallique",
        fLogistics: "Logistique & manutention",
        fTrade: "Commerce & agroalimentaire"
      },
      contact: {
        eyebrow: "BECTIM · ALGER",
        title: "Demander une intervention ou un devis.",
        status: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        distLabel: "Siège social",
        address: "Rue Ahmed Assas, Villa N° 06<br>El Harrach, Alger",
        gps: "Ouvrir l’itinéraire GPS",
        generalLabel: "Téléphone fixe",
        copy: "Copier",
        copied: "Copié ✓",
        copyFailed: "Copie impossible",
        salesLabel: "Mobile & Site web",
        whatsapp: "Contacter sur WhatsApp",
        emailBtn: "Demander un devis par e-mail",
        mapSubtitle: "Rue Ahmed Assas, Villa N° 06 · El Harrach, Alger",
        mapBtn: "Y aller avec Google Maps"
      },
      modal: {
        closeDetail: "Fermer les détails",
        closePromo: "Fermer la portée",
        orderWhatsapp: "Demander une intervention sur WhatsApp",
        orderEmail: "Demander par e-mail"
      },
      promo: {
        eyebrow: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        title: "Portée d’accréditation.",
        cta: "Demander une intervention",
        ctaEmail: "Demander un devis"
      },
      emailModal: {
        close: "Fermer la fenêtre e-mail",
        eyebrow: "CONTACT DIRECT PAR E-MAIL",
        title: "Demander un devis / Envoyer un e-mail.",
        toLabel: "Destinataire :",
        subjectLabel: "Objet",
        bodyLabel: "Message",
        openGmail: "Envoyer via Gmail",
        openOutlook: "Envoyer via Outlook",
        openDefault: "App E-mail (mailto)"
      },
      aboutModal: {
        close: "Fermer À propos",
        eyebrow: "À PROPOS · ORGANISME D’INSPECTION TYPE A",
        title: "BECTIM.",
        lead: "Précision, indépendance, rigueur — Expertise technique, inspection & contrôle à Alger.",
        stat1: "Certificat ALGERAC",
        stat2: "Norme ISO/IEC : 2012",
        stat3Val: "Type A",
        stat3: "Tierce partie · Type A",
        p1: "BECTIM, basée à Alger, fournit exclusivement des services d’inspection de tierce partie indépendante : contrôle des assemblages soudés par PT, VT et UT, inspection des appareils de levage et agréage des produits manufacturés et agroalimentaires.",
        p2: "BECTIM est accréditée par ALGERAC (Département Inspection) selon ISO/IEC 17020:2012 en tant qu’organisme d’inspection de type A. ALGERAC est signataire des accords de reconnaissance EA-MLA et ILAC-MRA.",
        p3: "L’accréditation (certificat N° 2-095) couvre uniquement les activités listées dans l’annexe technique (Rév 00).",
        v1: "Rigueur technique",
        v2: "Indépendance Type A",
        v3: "Traçabilité & Proximité",
        ctaPartner: "Demander un devis",
        ctaEmail: "Nous écrire par e-mail",
        ctaCatalogue: "Voir nos activités"
      },
      footer: {
        tagline: "Expertise technique, inspection & contrôle · ALGERAC N° 2-095 · ISO/IEC 17020:2012.",
        explore: "Navigation",
        follow: "Site officiel",
        legal: "Mentions légales",
        replay: "Revoir l'intro",
        copyright: "© 2026 BECTIM — Tous droits réservés. Mentions légales : à compléter (RC / NIF / NIS)."
      },
      legalModal: {
        close: "Fermer les mentions légales",
        eyebrow: "BECTIM · INFORMATIONS LÉGALES",
        title: "Mentions légales",
        siteLabel: "Site internet :",
        updatedLabel: "Accréditation :",
        updatedDate: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        refNote: ""
      },
      whatsapp: {
        nav: `Bonjour ${STORE.name}, je souhaite demander une intervention / un devis.`,
        accessories: `Bonjour ${STORE.name}, je souhaite obtenir des informations sur vos méthodes d'inspection et équipements.`,
        contact: `Bonjour ${STORE.name}, je souhaite demander un devis pour une inspection.`,
        footer: `Bonjour ${STORE.name}, j'aimerais vous contacter.`,
        phoneOrder: model => `Bonjour ${STORE.name}, je souhaite demander une intervention / un devis pour : ${model}.`,
        phoneQuote: model => `Bonjour ${STORE.name}, je souhaite demander un devis pour : ${model}.`
      },
      email: {
        generalSubject: `Demande d'intervention / Devis — ${STORE.name}`,
        generalBody: `Bonjour ${STORE.name},\n\nJe souhaite demander une intervention ou un devis.\nSecteur :\nType d'inspection :\nSite & délai souhaité :\n\nCordialement,`,
        accessoriesSubject: `Demande d'intervention — ${STORE.name}`,
        accessoriesBody: `Bonjour ${STORE.name},\n\nJe souhaite recevoir un devis et planifier une inspection technique.\n\nCordialement,`,
        partnerSubject: `Demande d'intervention / Devis — ${STORE.name}`,
        partnerBody: `Bonjour ${STORE.name},\n\nJe souhaite planifier une intervention d'inspection sur site.\n\nCordialement,`,
        phoneSubject: model => `Demande de devis — ${model}`,
        phoneBody: model => `Bonjour ${STORE.name},\n\nJe souhaite demander une intervention et un devis pour : ${model}.\nSite / Équipement / Délai :\n\nCordialement,`
      },
      specLabels: {
        screen: "Domaine",
        chip: "Équipements",
        camera: "Référentiels & Normes",
        battery: "Accréditation",
        storage: "Procédure interne",
        network: "Champ d'application",
        condition: "Statut",
        feature: "Méthodes",
        protection: "Indépendance",
        updates: "Annexe technique",
        warranty: "Traçabilité"
      },
      sectorLabels: {
        energy: "Pétrole, gaz & énergie",
        industry: "Industrie & construction métallique",
        logistics: "Logistique & manutention",
        trade: "Commerce & agroalimentaire"
      },
      slides: [
        {
          progressLabel: "BECTIM",
          kicker: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
          title: "BECTIM",
          subtitle: [
            "BECTIM : l'organisme d'inspection accrédité qui associe rigueur technique, réactivité, traçabilité et proximité avec le client.",
            "BECTIM, basée à Alger, fournit exclusivement des services d’inspection de tierce partie indépendante : contrôle des assemblages soudés par PT, VT et UT, inspection des appareils de levage et agréage des produits manufacturés et agroalimentaires.",
            "Accréditée par ALGERAC (Département Inspection) selon ISO/IEC 17020:2012 — certificat N° 2-095."
          ],
          mission: "ISO/IEC 17020:2012 • TYPE A • ALGERAC N° 2-095 ↗",
          loadLabel: "ALGERAC N° 2-095 // TYPE A"
        },
        {
          progressLabel: "CND (PT · VT · UT)",
          kicker: "ESSAIS NON DESTRUCTIFS",
          title: "CONTRÔLE CND",
          subtitle: "Contrôle par ressuage (PT), contrôle visuel (VT) et contrôle par ultrasons (UT) sur assemblages soudés.",
          mission: "PT · VT · UT • ASME · AWS · API · ASTM",
          loadLabel: "CND // 3 MÉTHODES ACCRÉDITÉES"
        },
        {
          progressLabel: "LEVAGE (APL)",
          kicker: "INSPECTION RÉGLEMENTAIRE",
          title: "APPAREILS DE LEVAGE",
          subtitle: "Ponts et portiques roulants, treuils, chariots élévateurs et nacelles : inspection périodique, avant mise en exploitation ou après modification.",
          mission: "DÉCRET 91-05 • ISO 4310 • NF EN 13000 ↗",
          loadLabel: "LEVAGE // CHARGES SUSPENDUES & PORTÉES"
        },
        {
          progressLabel: "AGRÉAGE",
          kicker: "ÉCHANGES COMMERCIAUX",
          title: "AGRÉAGE PRODUITS",
          subtitle: "Inspection quantitative et visuelle des produits manufacturés et agroalimentaires lors des échanges commerciaux.",
          mission: "PRODUITS MANUFACTURÉS • AGROALIMENTAIRE",
          loadLabel: "AGRÉAGE // PAG.TECH.019"
        }
      ],
      phones: {}
    },
    en: {
      meta: {
        title: "BECTIM — Technical expertise, inspection & testing",
        description: "BECTIM — Type A third-party inspection body accredited by ALGERAC N° 2-095 under ISO/IEC 17020:2012 in Algiers. NDT (PT, VT, UT), lifting equipment, and commercial goods inspection."
      },
      intro: {
        sub: "BECTIM <span>• Algiers</span>",
        caption: "ALGERAC N° 2-095 • ISO/IEC 17020:2012",
        skip: "Skip intro"
      },
      nav: {
        aria: "Main navigation",
        langAria: "Choose language",
        catalogue: "Domains & Activities",
        accessories: "Methods & Equipment",
        partners: "Sectors & Standards",
        about: "About",
        becomePartner: "Why BECTIM",
        selection: "ALGERAC Scope",
        contact: "Contact",
        whatsapp: "Quote / WhatsApp",
        email: "Email",
        emailDirect: "Send an email",
        openMenu: "Open menu",
        closeMenu: "Close menu"
      },
      hero: {
        eyebrow: "TYPE A THIRD-PARTY INSPECTION BODY",
        cta: "Our activities",
        aboutBtn: "About BECTIM",
        missionLabel: "ACCREDITATION // ALGERAC N° 2-095",
        checkpoints: "DOMAINS",
        prevAria: "Previous slide",
        nextAria: "Next slide",
        slideAria: "Show"
      },
      trust: {
        stockTitle: "ALGERAC Accredited",
        stockDesc: "Certificate N° 2-095 · ISO/IEC 17020:2012",
        deliveryTitle: "Type A Third-Party",
        deliveryDesc: "Precision, independence and technical rigor",
        replyTitle: "Direct Contact",
        replyDesc: 'Reach us at <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a>',
        b2bTitle: "Qualified Inspectors",
        b2bDesc: "Trained in PT, VT, UT and lifting methods",
        warrantyTitle: "Rapid Field Deployment",
        warrantyDesc: "Fast on-site inspection at your facility"
      },
      catalogue: {
        eyebrow: "ALGERAC N° 2-095 Accredited Scope",
        title: "Domains & Activities.",
        desc: "Choose an accreditation scope below to explore detailed services and send your inspection inquiry via WhatsApp or email.",
        categoryAria: "Choose an accreditation scope",
        subAria: "Choose a sub-category",
        allCategories: "All scopes",
        allSub: "All sub-categories",
        scopePrefix: "SCOPE",
        step1: "01 · Choose a scope",
        step2: "02 · Select a service",
        step3: "03 · Send via WhatsApp or Email",
        selectPrompt: "Select one of the 3 accredited scopes above to view its sub-categories, technical standards, and request form.",
        discoverScope: "Explore this scope",
        selectedScope: "Selected scope",
        closeScope: "Close and return to all 3 scopes",
        servicesCount: count => `${count} services`,
        fullSheet: "Full technical sheet",
        goToForm: "Request a quote / intervention",
        explore: "View details",
        exploreAria: "Inspect",
        orderWhatsapp: "Request on WhatsApp",
        orderEmail: "Request a quote",
        formEyebrow: "STEP 03 · INTERVENTION / QUOTE REQUEST",
        formTitle: "Send your inquiry for this service.",
        formDesc: "Fill in your details below, then send directly via WhatsApp or by email to bectim_expertise@bectim.com.",
        formServiceLabel: "Selected Scope & Service",
        formCompanyLabel: "Name / Company *",
        formCompanyPh: "e.g. Company name / Full name",
        formPhoneLabel: "Phone *",
        formPhonePh: "e.g. +213 555 XX XX XX",
        formEmailLabel: "Your email (optional)",
        formEmailPh: "name@company.com",
        formSiteLabel: "Site / Location & Preferred Timeline",
        formSitePh: "e.g. Algiers · Next week",
        formNotesLabel: "Technical Details / Equipment / Quantity",
        formNotesPh: "Describe welds, lifting equipment, or goods to be inspected...",
        formSendWa: "Send via WhatsApp",
        formSendEmail: "Send by Email (@bectim.com)",
        formErrRequired: "Please enter at least your name/company and phone number.",
        formReadyWa: "Opening WhatsApp with your pre-filled inquiry...",
        formReadyEmail: "Preparing your email to bectim_expertise@bectim.com..."
      },
      scopeCategories: {
        cnd: {
          code: "NDT",
          label: "NDT · Non-Destructive Testing",
          shortLabel: "NDT / CND",
          desc: "Inspection of welded assemblies on industrial equipment and installations using liquid penetrant (PT), visual (VT), and ultrasonic testing (UT)."
        },
        apl: {
          code: "APL",
          label: "APL · Lifting Appliances",
          shortLabel: "APL · Lifting",
          desc: "Periodic, pre-commissioning, and post-modification inspection of suspended-load and carried-load lifting appliances."
        },
        agreage: {
          code: "GOODS",
          label: "Inspection of Goods",
          shortLabel: "Inspection of Goods",
          desc: "Quantitative and visual inspection during commercial exchanges for manufactured goods and agri-food products."
        }
      },
      service: {
        distTitle: "Accredited. Independent. Reliable.",
        distDesc: "BECTIM is accredited by ALGERAC (Inspection Department) under ISO/IEC 17020:2012 as a type A inspection body.",
        warrantyTitle: "EA-MLA · ILAC-MRA Recognition",
        warrantyDesc: "ALGERAC is signatory to the EA-MLA and ILAC-MRA mutual recognition agreements ensuring international confidence in our reports.",
        partnerTitle: "ALGERAC Certificate N° 2-095",
        partnerDesc: "Accredited scope covering NDT (PT, VT, UT), lifting equipment, and commercial goods inspection per technical annex (Rev 00)."
      },
      sav: {
        title: "ALGERAC Accreditation & Technical Annex",
        p1: "Accreditation <strong>ALGERAC N° 2-095 (ISO/IEC 17020:2012 — Type A Body)</strong> covers only the activities listed in the technical annex (Rev 00).",
        p2: 'Headquarters & technical office:<br><strong>BECTIM</strong><br>Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers<br>Tel: <span class="ltr-num">020 43 45 11</span> · Mobile: <span class="ltr-num">0555 01 26 73</span><br>Email: <a href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a> · Website: <a href="https://bectim.com" target="_blank" rel="noopener noreferrer">www.bectim.com</a>',
        p3: "When requesting an intervention or quote, please specify your sector, inspection type, site location, and target schedule."
      },
      accessories: {
        eyebrow: "METHODS & PRECISION EQUIPMENT",
        title: "Instruments suited to each inspection technique.",
        desc: "Calibrated instruments and recognized normative procedures for every on-site intervention.",
        c1Title: "Liquid Penetrant (PT)",
        c1Desc: "Rule, torch, magnifier, lux meter, pyrometer · ASME V / VIII / AWS D1.1 / API 1104",
        c2Title: "Visual Testing (VT)",
        c2Desc: "Torch, magnifier, weld gauge, IR thermometer, lux meter · ASME V / B31.3 / API 650",
        c3Title: "Ultrasonic Testing (UT)",
        c3Desc: "UT flaw detector, probes, reference blocks, calibration blocks · ASTM E164 / E114 / E587",
        c4Title: "Lifting Appliances",
        c4Desc: "Overhead & gantry cranes, winches, forklifts & aerial platforms · Decree 91-05",
        c5Title: "Inspection of Goods",
        c5Desc: "Quantitative and visual inspection · Manufactured & agri-food products",
        cta: "Request an intervention",
        ctaEmail: "Request a quote by email"
      },
      becomePartner: {
        eyebrow: "WHY CHOOSE BECTIM · ISO/IEC 17020:2012",
        title: "Precision, independence, rigor.",
        desc: "BECTIM combines Type A third-party independence, rapid field readiness, and traceable compliant reports. Contact our team to schedule an intervention or request a quote.",
        ctaPrimary: "Request an intervention / Quote",
        ctaEmail: "Contact us directly",
        p1Title: "Qualified personnel",
        p1Desc: "Inspectors trained in PT, VT, UT and lifting methods.",
        p2Title: "Precision equipment",
        p2Desc: "Instruments suited to each inspection technique.",
        p3Title: "Traceable & compliant reports",
        p3Desc: "Internal procedures and recognised standards.",
        p4Title: "Field readiness",
        p4Desc: "Rapid deployment at your site."
      },
      partners: {
        eyebrow: "SECTORS & STANDARDS",
        title: "Our intervention sectors.",
        desc: "BECTIM deploys qualified inspectors on site to meet technical and regulatory standards across every industry.",
        fAll: "All",
        fEnergy: "Oil, gas & energy",
        fIndustry: "Industry & metal construction",
        fLogistics: "Logistics & handling",
        fTrade: "Trade & agri-food"
      },
      contact: {
        eyebrow: "BECTIM · ALGIERS",
        title: "Request an intervention or quote.",
        status: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        distLabel: "Headquarters",
        address: "Rue Ahmed Assas, Villa N° 06<br>El Harrach, Algiers",
        gps: "Open GPS directions",
        generalLabel: "Landline",
        copy: "Copy",
        copied: "Copied ✓",
        copyFailed: "Copy failed",
        salesLabel: "Mobile & Website",
        whatsapp: "Contact on WhatsApp",
        emailBtn: "Request a quote by email",
        mapSubtitle: "Rue Ahmed Assas, Villa N° 06 · El Harrach, Algiers",
        mapBtn: "Open in Google Maps"
      },
      modal: {
        closeDetail: "Close details",
        closePromo: "Close scope",
        orderWhatsapp: "Request intervention on WhatsApp",
        orderEmail: "Request by email"
      },
      promo: {
        eyebrow: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        title: "Accredited Scope.",
        cta: "Request this service",
        ctaEmail: "Request a quote"
      },
      emailModal: {
        close: "Close email dialog",
        eyebrow: "DIRECT EMAIL CONTACT",
        title: "Request a quote / Send an email.",
        toLabel: "Recipient:",
        subjectLabel: "Subject",
        bodyLabel: "Message",
        openGmail: "Send via Gmail",
        openOutlook: "Send via Outlook",
        openDefault: "Mail App (mailto)"
      },
      aboutModal: {
        close: "Close About",
        eyebrow: "ABOUT · TYPE A INSPECTION BODY",
        title: "BECTIM.",
        lead: "Precision, independence, rigor — Technical expertise, inspection & testing in Algiers.",
        stat1: "ALGERAC Certificate",
        stat2: "ISO/IEC : 2012 Standard",
        stat3Val: "Type A",
        stat3: "Third-party · Type A",
        p1: "BECTIM is an Algiers-based inspection body providing exclusively independent third-party services: weld inspection by PT, VT and UT, lifting equipment inspection, and commercial inspection of manufactured and agri-food products.",
        p2: "BECTIM is accredited by ALGERAC (Inspection Department) under ISO/IEC 17020:2012 as a type A inspection body. ALGERAC is signatory to the EA-MLA and ILAC-MRA mutual recognition agreements.",
        p3: "Accreditation (Certificate N° 2-095) covers only the activities listed in the technical annex (Rev 00).",
        v1: "Technical rigor",
        v2: "Type A Independence",
        v3: "Traceability & Proximity",
        ctaPartner: "Get a quote",
        ctaEmail: "Email us directly",
        ctaCatalogue: "Our activities"
      },
      footer: {
        tagline: "Technical expertise, inspection & testing · ALGERAC N° 2-095 · ISO/IEC 17020:2012.",
        explore: "Navigation",
        follow: "Official website",
        legal: "Legal Notice",
        replay: "Replay intro",
        copyright: "© 2026 BECTIM — All rights reserved. Legal notices: to be completed (RC / NIF / NIS)."
      },
      legalModal: {
        close: "Close legal notice",
        eyebrow: "BECTIM · LEGAL INFORMATION",
        title: "Legal Notice",
        siteLabel: "Website:",
        updatedLabel: "Accreditation:",
        updatedDate: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        refNote: ""
      },
      whatsapp: {
        nav: `Hello ${STORE.name}, I would like to request an inspection / quote.`,
        accessories: `Hello ${STORE.name}, I would like information about your inspection methods and equipment.`,
        contact: `Hello ${STORE.name}, I would like to request a quote for an inspection.`,
        footer: `Hello ${STORE.name}, I would like to get in touch.`,
        phoneOrder: model => `Hello ${STORE.name}, I would like to request an intervention / quote for: ${model}.`,
        phoneQuote: model => `Hello ${STORE.name}, I would like to request a quote for: ${model}.`
      },
      email: {
        generalSubject: `Intervention / Quote Request — ${STORE.name}`,
        generalBody: `Hello ${STORE.name},\n\nI would like to request an inspection or quote.\nSector:\nInspection type:\nSite & deadline:\n\nBest regards,`,
        accessoriesSubject: `Inspection Request — ${STORE.name}`,
        accessoriesBody: `Hello ${STORE.name},\n\nI would like to receive a quote and schedule a technical inspection.\n\nBest regards,`,
        partnerSubject: `Intervention / Quote Request — ${STORE.name}`,
        partnerBody: `Hello ${STORE.name},\n\nI would like to schedule an on-site inspection.\n\nBest regards,`,
        phoneSubject: model => `Quote request — ${model}`,
        phoneBody: model => `Hello ${STORE.name},\n\nI would like to request an intervention and quote for: ${model}.\nSite / Equipment / Deadline:\n\nBest regards,`
      },
      specLabels: {
        screen: "Domain",
        chip: "Equipment",
        camera: "Standards",
        battery: "Accreditation",
        storage: "Internal procedure",
        network: "Scope of application",
        condition: "Status",
        feature: "Methods",
        protection: "Independence",
        updates: "Technical annex",
        warranty: "Traceability"
      },
      sectorLabels: {
        energy: "Oil, gas & energy",
        industry: "Industry & metal construction",
        logistics: "Logistics & handling",
        trade: "Trade & agri-food"
      },
      slides: [
        {
          progressLabel: "BECTIM",
          kicker: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
          title: "BECTIM",
          subtitle: [
            "BECTIM: the accredited inspection body combining technical rigor, responsiveness, traceability and proximity to its clients.",
            "BECTIM is an Algiers-based inspection body providing exclusively independent third-party services: weld inspection by PT, VT and UT, lifting equipment inspection, and commercial inspection of manufactured and agri-food products.",
            "Accredited by ALGERAC (Inspection Department) under ISO/IEC 17020:2012 — Certificate N° 2-095."
          ],
          mission: "ISO/IEC 17020:2012 • TYPE A • ALGERAC N° 2-095 ↗",
          loadLabel: "ALGERAC N° 2-095 // TYPE A"
        },
        {
          progressLabel: "NDT (PT · VT · UT)",
          kicker: "NON-DESTRUCTIVE TESTING",
          title: "NDT INSPECTION",
          subtitle: "Liquid penetrant (PT), visual (VT), and ultrasonic testing (UT) on welded assemblies.",
          mission: "PT · VT · UT • ASME · AWS · API · ASTM",
          loadLabel: "NDT // 3 ACCREDITED METHODS"
        },
        {
          progressLabel: "LIFTING",
          kicker: "REGULATORY INSPECTION",
          title: "LIFTING APPLIANCES",
          subtitle: "Overhead & gantry cranes, winches, forklifts, and aerial platforms: periodic, pre-commissioning, and post-modification inspection.",
          mission: "DECREE 91-05 • ISO 4310 • NF EN 13000 ↗",
          loadLabel: "LIFTING // SUSPENDED & CARRIED LOADS"
        },
        {
          progressLabel: "GOODS INSPECTION",
          kicker: "COMMERCIAL EXCHANGES",
          title: "GOODS INSPECTION",
          subtitle: "Quantitative and visual inspection of manufactured and agri-food products during commercial exchanges.",
          mission: "MANUFACTURED GOODS • AGRI-FOOD",
          loadLabel: "INSPECTION // PAG.TECH.019"
        }
      ],
      phones: {
        "cnd-pt": {
          subName: "Liquid Penetrant (PT)",
          model: "Liquid penetrant testing (PT)",
          badge: "SCOPE NDT · SUB-CATEGORY PT · ALGERAC N° 2-095",
          condition: "Type A Third-Party · ISO/IEC 17020:2012",
          price: "On quote",
          summary: "Welded assemblies: during fabrication, in service, after repair, periodic.",
          specs: {
            screen: "NDT — Non-Destructive Testing",
            chip: "Rule, torch, magnifier, lux meter, pyrometer",
            camera: "ASME V · VIII · B31.1 · B31.3 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PRO-INS-PT-001",
            network: "During fabrication, in service, after repair, periodic",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "cnd-vt": {
          subName: "Visual Testing (VT)",
          model: "Visual testing (VT)",
          badge: "SCOPE NDT · SUB-CATEGORY VT · ALGERAC N° 2-095",
          condition: "Type A Third-Party · ISO/IEC 17020:2012",
          price: "On quote",
          summary: "Welded assemblies of industrial equipment and installations.",
          specs: {
            screen: "NDT — Non-Destructive Testing",
            chip: "Torch, magnifier, weld gauge, IR thermometer, lux meter",
            camera: "ASME V · VIII · B31.3 · API 1104 · API 650",
            battery: "ALGERAC N° 2-095",
            storage: "PVT.TECH.022",
            network: "Industrial equipment and installations",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "cnd-ut": {
          subName: "Ultrasonic Testing (UT)",
          model: "Ultrasonic testing (UT)",
          badge: "SCOPE NDT · SUB-CATEGORY UT · ALGERAC N° 2-095",
          condition: "Type A Third-Party · ISO/IEC 17020:2012",
          price: "On quote",
          summary: "Flaw detection in welded assemblies, thickness measurement.",
          specs: {
            screen: "NDT — Non-Destructive Testing",
            chip: "UT flaw detector, probes, reference blocks, calibration blocks",
            camera: "ASME V · VIII · B31.1 · B31.3 · ASTM E164/E114/E587 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PUT.TECH.021",
            network: "Flaw detection & thickness measurement",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "apl-suspendues": {
          subName: "Suspended Loads",
          model: "Suspended-load lifting appliances",
          badge: "SCOPE APL · SUSPENDED LOADS · ALGERAC N° 2-095",
          condition: "Periodic, pre-commissioning & post-modification inspection (VT)",
          price: "On quote",
          summary: "Overhead & gantry cranes, winches: periodic, pre-commissioning and post-modification inspection (VT).",
          specs: {
            screen: "Lifting — Suspended-load appliances",
            chip: "Caliper",
            camera: "Decree 91-05 · ISO 4310 · NF EN 13000 · ISO 9927-1/-5 · ISO 4308-1 · ISO 4309 · NF EN 15011",
            battery: "ALGERAC N° 2-095",
            storage: "PAPL.Tech.018",
            network: "Overhead & gantry cranes, winches",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "apl-portees": {
          subName: "Carried Loads",
          model: "Carried-load lifting appliances",
          badge: "SCOPE APL · CARRIED LOADS · ALGERAC N° 2-095",
          condition: "Periodic, pre-commissioning & post-modification inspection (VT)",
          price: "On quote",
          summary: "Forklifts, aerial platforms: periodic, pre-commissioning and post-modification inspection (VT).",
          specs: {
            screen: "Lifting — Carried-load appliances",
            chip: "Caliper",
            camera: "Decree 91-05 · ISO 3691-1",
            battery: "ALGERAC N° 2-095",
            storage: "PAPL.Tech.018",
            network: "Forklifts, aerial platforms",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "agreage-manufactures": {
          subName: "Manufactured Goods",
          model: "Inspection of manufactured goods",
          badge: "SCOPE GOODS · MANUFACTURED · ALGERAC N° 2-095",
          condition: "Quantitative and visual inspection during commercial exchanges",
          price: "On quote",
          summary: "Quantitative and visual inspection during commercial exchanges.",
          specs: {
            screen: "Inspection — Manufactured goods",
            chip: "Camera, calculator",
            camera: "Product datasheets · product-specific standards",
            battery: "ALGERAC N° 2-095",
            storage: "PAG.TECH.019 / .019.02",
            network: "Quantitative and visual inspection",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "agreage-agro": {
          subName: "Agri-Food Products",
          model: "Inspection of agri-food products",
          badge: "SCOPE GOODS · AGRI-FOOD · ALGERAC N° 2-095",
          condition: "Quantitative and visual inspection during commercial exchanges",
          price: "On quote",
          summary: "Quantitative and visual inspection during commercial exchanges.",
          specs: {
            screen: "Inspection — Agri-food products",
            chip: "Camera, calculator",
            camera: "Product datasheets · product-specific standards",
            battery: "ALGERAC N° 2-095",
            storage: "PAG.TECH.019 / .019.01",
            network: "Quantitative and visual inspection",
            protection: "Type A independent third-party inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        }
      }
    },
    ar: {
      meta: {
        title: "BECTIM — الخبرة التقنية والتفتيش والمراقبة",
        description: "BECTIM — هيئة تفتيش مستقلة من الطرف الثالث (النوع A) معتمدة من ALGERAC برقم 2-095 وفق معيار ISO/IEC 17020:2012 بالجزائر."
      },
      intro: {
        sub: "BECTIM <span>• الجزائر</span>",
        caption: "ALGERAC N° 2-095 • ISO/IEC 17020:2012",
        skip: "تخطي المقدمة"
      },
      nav: {
        aria: "القائمة الرئيسية",
        langAria: "اختر اللغة",
        catalogue: "المجالات والأنشطة",
        accessories: "الأساليب والمعدات",
        partners: "القطاعات والمعايير",
        about: "من نحن",
        becomePartner: "لماذا BECTIM",
        selection: "نطاق ALGERAC",
        contact: "اتصل بنا",
        whatsapp: "طلب عرض سعر",
        email: "البريد",
        emailDirect: "إرسال بريد إلكتروني",
        openMenu: "فتح القائمة",
        closeMenu: "إغلاق القائمة"
      },
      hero: {
        eyebrow: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
        cta: "أنشطتنا",
        aboutBtn: "حول BECTIM",
        missionLabel: "الاعتماد // ALGERAC N° 2-095",
        checkpoints: "المجالات",
        prevAria: "الشريحة السابقة",
        nextAria: "الشريحة التالية",
        slideAria: "عرض"
      },
      trust: {
        stockTitle: "معتمد من ALGERAC",
        stockDesc: "شهادة رقم 2-095 · ISO/IEC 17020:2012",
        deliveryTitle: "طرف ثالث النوع A",
        deliveryDesc: "دقة، استقلالية وصرامة تقنية",
        replyTitle: "تواصل مباشر",
        replyDesc: 'اتصل بنا على <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a>',
        b2bTitle: "مفتشون مؤهلون",
        b2bDesc: "مكونون في طرق PT و VT و UT والرفع",
        warrantyTitle: "تدخل ميداني سريع",
        warrantyDesc: "انتشار سريع في مواقع العملاء"
      },
      catalogue: {
        eyebrow: "نطاق الاعتماد ALGERAC N° 2-095",
        title: "المجالات والأنشطة.",
        desc: "اختر أحد نطاقات الاعتماد الثلاثة لاستعراض الخدمات التفصيلية وإرسال طلب تدخل عبر واتساب أو البريد الإلكتروني.",
        categoryAria: "اختر نطاق الاعتماد",
        subAria: "اختر الفئة الفرعية",
        allCategories: "جميع النطاقات",
        allSub: "جميع الفئات الفرعية",
        scopePrefix: "نطاق",
        step1: "01 · اختيار النطاق",
        step2: "02 · تفاصيل الخدمة",
        step3: "03 · إرسال عبر واتساب أو البريد",
        selectPrompt: "انقر على أحد نطاقات الاعتماد الثلاثة أعلاه للاطلاع على الفئات الفرعية والمعايير التقنية وملء استمارة الطلب.",
        discoverScope: "استكشاف هذا النطاق",
        selectedScope: "النطاق المختار",
        closeScope: "إغلاق والعودة إلى النطاقات الثلاثة",
        servicesCount: count => `${count} خدمات`,
        fullSheet: "البطاقة التقنية الكاملة",
        goToForm: "طلب عرض سعر / تدخل",
        explore: "عرض التفاصيل",
        exploreAria: "عرض",
        orderWhatsapp: "طلب عبر واتساب",
        orderEmail: "طلب عرض سعر",
        formEyebrow: "الخطوة 03 · طلب تدخل / عرض سعر",
        formTitle: "أرسل طلبك لهذه الخدمة.",
        formDesc: "املأ بياناتك أدناه ثم اختر الإرسال الفوري عبر واتساب أو عبر البريد الإلكتروني إلى bectim_expertise@bectim.com.",
        formServiceLabel: "النطاق والخدمة المختارة",
        formCompanyLabel: "الاسم / الشركة *",
        formCompanyPh: "مثال: اسم الشركة / الاسم الكامل",
        formPhoneLabel: "رقم الهاتف *",
        formPhonePh: "مثال: 0555 XX XX XX",
        formEmailLabel: "البريد الإلكتروني (اختياري)",
        formEmailPh: "name@company.com",
        formSiteLabel: "الموقع / الولاية والآجال المطلوبة",
        formSitePh: "مثال: الجزائر · الأسبوع القادم",
        formNotesLabel: "التفاصيل التقنية / المعدات / الكمية",
        formNotesPh: "اذكر نوع اللحامات أو أجهزة الرفع أو السلع المراد فحصها...",
        formSendWa: "إرسال عبر واتساب",
        formSendEmail: "إرسال عبر البريد الإلكتروني (@bectim.com)",
        formErrRequired: "يرجى إدخال الاسم/الشركة ورقم الهاتف على الأقل.",
        formReadyWa: "جاري فتح واتساب مع رسالتك الجاهزة...",
        formReadyEmail: "جاري تجهيز البريد الإلكتروني إلى bectim_expertise@bectim.com..."
      },
      scopeCategories: {
        cnd: {
          code: "CND",
          label: "CND · الفحص غير الإتلافي",
          shortLabel: "CND · الفحص غير الإتلافي",
          desc: "مراقبة الوصلات الملحومة للمعدات والمنشآت الصناعية بالسوائل المتغلغلة (PT) والفحص البصري (VT) والموجات فوق الصوتية (UT)."
        },
        apl: {
          code: "APL",
          label: "APL · أجهزة الرفع",
          shortLabel: "APL · أجهزة الرفع",
          desc: "الفحص الدوري وقبل التشغيل وبعد التعديل لأجهزة الرفع ذات الأحمال المعلقة والأحمال المحمولة."
        },
        agreage: {
          code: "AGRÉAGE",
          label: "معاينة المنتجات (Agréage)",
          shortLabel: "المعاينة (Agréage)",
          desc: "الفحص الكمي والبصري خلال التبادلات التجارية للمنتجات المصنعة والمنتجات الغذائية."
        }
      },
      service: {
        distTitle: "معتمد. مستقل. موثوق.",
        distDesc: "BECTIM معتمدة من طرف ALGERAC (قسم التفتيش) وفق معيار ISO/IEC 17020:2012 كهيئة تفتيش من النوع A.",
        warrantyTitle: "اتفاقيات EA-MLA · ILAC-MRA",
        warrantyDesc: "ALGERAC موقّعة على اتفاقيات الاعتراف المتبادل EA-MLA و ILAC-MRA مما يعزز موثوقية تقاريرنا.",
        partnerTitle: "شهادة الاعتماد ALGERAC N° 2-095",
        partnerDesc: "يغطي النطاق المراقبة غير الإتلافية (PT، VT، UT) وأجهزة الرفع ومعاينة السلع وفق الملحق التقني (Rév 00)."
      },
      sav: {
        title: "اعتماد ALGERAC والملحق التقني",
        p1: "يغطي الاعتماد <strong>ALGERAC N° 2-095 (ISO/IEC 17020:2012 — النوع A)</strong> حصرياً الأنشطة المدرجة في الملحق التقني (Rév 00).",
        p2: 'المقر الاجتماعي والإدارة التقنية:<br><strong>BECTIM</strong><br>شارع أحمد عساس، فيلا رقم 06، الحراش، الجزائر<br>الهاتف: <span class="ltr-num">020 43 45 11</span> · النقال: <span class="ltr-num">0555 01 26 73</span><br>البريد: <a href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a> · الموقع: <a href="https://bectim.com" target="_blank" rel="noopener noreferrer">www.bectim.com</a>',
        p3: "لطلب تدخل أو عرض سعر، يرجى تحديد القطاع ونوع الفحص المطلوب والموقع والآجال."
      },
      accessories: {
        eyebrow: "الأساليب ومعدات الدقة",
        title: "أدوات مخصصة لكل تقنية تفتيش.",
        desc: "معدات معايرة وإجراءات معيارية معترف بها لكل تدخل ميداني.",
        c1Title: "الفحص بالسوائل المتغلغلة (PT)",
        c1Desc: "متر، مصباح، عدسة مكبرة، مقياس إضاءة، بيرومتر · ASME V / VIII / AWS D1.1 / API 1104",
        c2Title: "الفحص البصري (VT)",
        c2Desc: "مصباح، عدسة، مقياس لحام، ميزان حرارة بالأشعة، مقياس إضاءة · ASME V / B31.3 / API 650",
        c3Title: "الفحص بالموجات فوق الصوتية (UT)",
        c3Desc: "جهاز UT، مجسات، كتل مرجعية ومعايرة · ASTM E164 / E114 / E587",
        c4Title: "أجهزة الرفع (APL)",
        c4Desc: "الرافعات الجسرية والرافعات الشوكية والمنصات · المرسوم 91-05",
        c5Title: "المعاينة التجارية (Agréage)",
        c5Desc: "فحص كمي وبصري للمنتجات المصنعة والغذائية خلال التبادلات التجارية",
        cta: "طلب تدخل ميداني",
        ctaEmail: "طلب عرض سعر عبر البريد"
      },
      becomePartner: {
        eyebrow: "لماذا تختار BECTIM · ISO/IEC 17020:2012",
        title: "الدقة والاستقلالية والصرامة التقنية.",
        desc: "تجمع BECTIM بين استقلالية الطرف الثالث من النوع A وسرعة التدخل الميداني وقابلية تتبع التقارير. تواصل معنا لبرمجة تدخل أو طلب عرض سعر.",
        ctaPrimary: "طلب تدخل / عرض سعر",
        ctaEmail: "تواصل معنا مباشرة",
        p1Title: "موارد بشرية مؤهلة",
        p1Desc: "مفتشون مكونون في طرق PT و VT و UT وأجهزة الرفع.",
        p2Title: "معدات دقيقة",
        p2Desc: "أجهزة ملائمة لكل تقنية فحص ومراقبة.",
        p3Title: "تقارير مطابقة وقابلة للتتبع",
        p3Desc: "إجراءات داخلية ومعايير تقنية دولية معترف بها.",
        p4Title: "تدخل ميداني",
        p4Desc: "انتشار سريع لدى العميل في الموقع."
      },
      partners: {
        eyebrow: "القطاعات والمعايير",
        title: "قطاعات التدخل.",
        desc: "تنشر BECTIM مفتشيها المؤهلين في الميدان لتلبية المتطلبات التقنية والتنظيمية في مختلف القطاعات.",
        fAll: "الكل",
        fEnergy: "النفط والغاز والطاقة",
        fIndustry: "الصناعة والبناء المعدني",
        fLogistics: "اللوجستيك والمناولة",
        fTrade: "التجارة والصناعة الغذائية"
      },
      contact: {
        eyebrow: "BECTIM · الجزائر",
        title: "اطلب تدخلاً أو عرض سعر.",
        status: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        distLabel: "المقر الاجتماعي",
        address: "شارع أحمد عساس، فيلا رقم 06<br>الحراش، الجزائر",
        gps: "فتح المسار عبر GPS",
        generalLabel: "الهاتف الثابت",
        copy: "نسخ",
        copied: "تم النسخ ✓",
        copyFailed: "تعذر النسخ",
        salesLabel: "النقال والموقع الإلكتروني",
        whatsapp: "تواصل عبر واتساب",
        emailBtn: "طلب عرض سعر عبر البريد",
        mapSubtitle: "شارع أحمد عساس، فيلا رقم 06 · الحراش، الجزائر",
        mapBtn: "افتح في خرائط جوجل"
      },
      modal: {
        closeDetail: "إغلاق التفاصيل",
        closePromo: "إغلاق النطاق",
        orderWhatsapp: "طلب تدخل عبر واتساب",
        orderEmail: "طلب عبر البريد"
      },
      promo: {
        eyebrow: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        title: "نطاق الاعتماد.",
        cta: "طلب هذه الخدمة",
        ctaEmail: "طلب عرض سعر"
      },
      emailModal: {
        close: "إغلاق نافذة البريد",
        eyebrow: "التواصل المباشر عبر البريد الإلكتروني",
        title: "طلب عرض سعر / إرسال بريد.",
        toLabel: "المستلم:",
        subjectLabel: "الموضوع",
        bodyLabel: "الرسالة",
        openGmail: "إرسال عبر Gmail",
        openOutlook: "إرسال عبر Outlook",
        openDefault: "تطبيق البريد (mailto)"
      },
      aboutModal: {
        close: "إغلاق",
        eyebrow: "من نحن · هيئة تفتيش من النوع A",
        title: "BECTIM.",
        lead: "دقة، استقلالية، صرامة — الخبرة التقنية والتفتيش والمراقبة بالجزائر.",
        stat1: "شهادة ALGERAC",
        stat2: "معيار ISO/IEC : 2012",
        stat3Val: "النوع A",
        stat3: "طرف ثالث · النوع A",
        p1: "تقدم BECTIM بالجزائر حصرياً خدمات التفتيش المستقل كطرف ثالث: فحص اللحامات بطرق PT و VT و UT، فحص أجهزة الرفع، ومعاينة المنتجات المصنعة والغذائية.",
        p2: "BECTIM معتمدة من ALGERAC (قسم التفتيش) وفق ISO/IEC 17020:2012 كهيئة تفتيش من النوع A، وALGERAC موقّعة على اتفاقيات EA-MLA و ILAC-MRA.",
        p3: "يغطي الاعتماد (شهادة رقم 2-095) الأنشطة المذكورة في الملحق التقني (Rév 00) فقط.",
        v1: "الصرامة التقنية",
        v2: "استقلالية النوع A",
        v3: "التتبع والقرب",
        ctaPartner: "طلب عرض سعر",
        ctaEmail: "راسلنا عبر البريد",
        ctaCatalogue: "استعراض الأنشطة"
      },
      footer: {
        tagline: "الخبرة التقنية والتفتيش والمراقبة · ALGERAC N° 2-095 · ISO/IEC 17020:2012.",
        explore: "التنقل",
        follow: "الموقع الرسمي",
        legal: "البيانات القانونية",
        replay: "إعادة عرض المقدمة",
        copyright: "© 2026 BECTIM — جميع الحقوق محفوظة. البيانات القانونية: للاستكمال (RC / NIF / NIS)."
      },
      legalModal: {
        close: "إغلاق البيانات القانونية",
        eyebrow: "BECTIM · المعلومات القانونية",
        title: "البيانات القانونية",
        siteLabel: "الموقع الإلكتروني:",
        updatedLabel: "الاعتماد:",
        updatedDate: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
        refNote: ""
      },
      whatsapp: {
        nav: `مرحباً ${STORE.name}، أرغب في طلب تدخل / عرض سعر.`,
        accessories: `مرحباً ${STORE.name}، أرغب في معلومات حول طرق التفتيش والمعدات.`,
        contact: `مرحباً ${STORE.name}، أرغب في طلب عرض سعر لتفتيش تقني.`,
        footer: `مرحباً ${STORE.name}، أود التواصل معكم.`,
        phoneOrder: model => `مرحباً ${STORE.name}، أرغب في طلب تدخل / عرض سعر لخدمة: ${model}.`,
        phoneQuote: model => `مرحباً ${STORE.name}، أرغب في طلب عرض سعر لخدمة: ${model}.`
      },
      email: {
        generalSubject: `طلب تدخل / عرض سعر — ${STORE.name}`,
        generalBody: `مرحباً ${STORE.name}،\n\nأرغب في طلب تدخل أو عرض سعر.\nالقطاع:\nنوع التفتيش:\nالموقع والآجال:\n\nمع التحية،`,
        accessoriesSubject: `طلب تدخل تقني — ${STORE.name}`,
        accessoriesBody: `مرحباً ${STORE.name}،\n\nأرغب في استلام عرض سعر وبرمجة فحص تقني.\n\nمع التحية،`,
        partnerSubject: `طلب تدخل / عرض سعر — ${STORE.name}`,
        partnerBody: `مرحباً ${STORE.name}،\n\nأرغب في برمجة تدخل ميداني للتفتيش.\n\nمع التحية،`,
        phoneSubject: model => `طلب عرض سعر — ${model}`,
        phoneBody: model => `مرحباً ${STORE.name}،\n\nأرغب في طلب تدخل وعرض سعر لخدمة: ${model}.\nالموقع / المعدات / الآجال:\n\nمع التحية،`
      },
      specLabels: {
        screen: "المجال",
        chip: "المعدات",
        camera: "المعايير والمراجع",
        battery: "الاعتماد",
        storage: "الإجراء الداخلي",
        network: "نطاق التطبيق",
        condition: "الصفة",
        feature: "الطرق",
        protection: "الاستقلالية",
        updates: "الملحق التقني",
        warranty: "التتبع"
      },
      sectorLabels: {
        energy: "النفط والغاز والطاقة",
        industry: "الصناعة والبناء المعدني",
        logistics: "اللوجستيك والمناولة",
        trade: "التجارة والصناعة الغذائية"
      },
      slides: [
        {
          progressLabel: "BECTIM",
          kicker: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
          title: "BECTIM",
          subtitle: [
            "BECTIM: هيئة التفتيش المعتمدة التي تجمع بين الصرامة التقنية وسرعة الاستجابة وقابلية التتبع والقرب من العميل.",
            "تقدم BECTIM بالجزائر حصرياً خدمات تفتيش مستقلة كطرف ثالث: فحص اللحامات بـ PT و VT و UT، فحص أجهزة الرفع، ومعاينة المنتجات المصنعة والغذائية.",
            "معتمدة من ALGERAC وفق ISO/IEC 17020:2012 — شهادة رقم 2-095."
          ],
          mission: "ISO/IEC 17020:2012 • النوع A • ALGERAC N° 2-095 ↗",
          loadLabel: "ALGERAC N° 2-095 // النوع A"
        },
        {
          progressLabel: "CND (PT · VT · UT)",
          kicker: "الفحوصات غير الإتلافية",
          title: "مراقبة CND",
          subtitle: "الفحص بالسوائل المتغلغلة (PT) والفحص البصري (VT) وبالموجات فوق الصوتية (UT) للوصلات الملحومة.",
          mission: "PT · VT · UT • ASME · AWS · API · ASTM",
          loadLabel: "CND // 3 طرق معتمدة"
        },
        {
          progressLabel: "أجهزة الرفع",
          kicker: "الفحص التنظيمي",
          title: "أجهزة الرفع (APL)",
          subtitle: "الرافعات الجسرية والرافعات الشوكية والمنصات: فحص دوري، قبل التشغيل أو بعد التعديل.",
          mission: "المرسوم 91-05 • ISO 4310 • NF EN 13000 ↗",
          loadLabel: "الرفع // الأحمال المعلقة والمحمولة"
        },
        {
          progressLabel: "المعاينة",
          kicker: "التبادلات التجارية",
          title: "معاينة المنتجات",
          subtitle: "فحص كمي وبصري للمنتجات المصنعة والغذائية خلال التبادلات التجارية.",
          mission: "منتجات مصنعة • صناعة غذائية",
          loadLabel: "المعاينة // PAG.TECH.019"
        }
      ],
      phones: {
        "cnd-pt": {
          subName: "السوائل المتغلغلة (PT)",
          model: "الفحص بالسوائل المتغلغلة (PT)",
          badge: "نطاق CND · فئة فرعية PT · ALGERAC N° 2-095",
          condition: "طرف ثالث النوع A · ISO/IEC 17020:2012",
          price: "حسب العرض",
          summary: "الوصلات الملحومة: أثناء التصنيع، أثناء الاستغلال، بعد الإصلاح، أو بشكل دوري.",
          specs: {
            screen: "CND — الفحص غير الإتلافي",
            chip: "متر، مصباح، عدسة مكبرة، مقياس إضاءة، بيرومتر",
            camera: "ASME V · VIII · B31.1 · B31.3 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PRO-INS-PT-001",
            network: "التصنيع، الاستغلال، بعد الإصلاح، دوري",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "cnd-vt": {
          subName: "الفحص البصري (VT)",
          model: "الفحص البصري (VT)",
          badge: "نطاق CND · فئة فرعية VT · ALGERAC N° 2-095",
          condition: "طرف ثالث النوع A · ISO/IEC 17020:2012",
          price: "حسب العرض",
          summary: "الوصلات الملحومة للمعدات والمنشآت الصناعية.",
          specs: {
            screen: "CND — الفحص غير الإتلافي",
            chip: "مصباح، عدسة، مقياس لحام، ميزان حرارة IR، مقياس إضاءة",
            camera: "ASME V · VIII · B31.3 · API 1104 · API 650",
            battery: "ALGERAC N° 2-095",
            storage: "PVT.TECH.022",
            network: "المعدات والمنشآت الصناعية",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "cnd-ut": {
          subName: "الموجات فوق الصوتية (UT)",
          model: "الفحص بالموجات فوق الصوتية (UT)",
          badge: "نطاق CND · فئة فرعية UT · ALGERAC N° 2-095",
          condition: "طرف ثالث النوع A · ISO/IEC 17020:2012",
          price: "حسب العرض",
          summary: "كشف العيوب في الوصلات الملحومة وقياس السماكة.",
          specs: {
            screen: "CND — الفحص غير الإتلافي",
            chip: "جهاز UT، مجسات، كتل مرجعية ومعايرة",
            camera: "ASME V · VIII · B31.1 · B31.3 · ASTM E164/E114/E587 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PUT.TECH.021",
            network: "كشف العيوب وقياس السماكة",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "apl-suspendues": {
          subName: "الأحمال المعلقة",
          model: "أجهزة الرفع ذات الأحمال المعلقة",
          badge: "نطاق APL · الأحمال المعلقة · ALGERAC N° 2-095",
          condition: "فحص دوري، قبل التشغيل، بعد التعديل (VT)",
          price: "حسب العرض",
          summary: "الرافعات الجسرية والرافعات البوابية والونشات: فحص دوري، قبل التشغيل أو بعد التعديل (VT).",
          specs: {
            screen: "الرفع (APL) — الأحمال المعلقة",
            chip: "قدم قنوية (Pied à coulisse)",
            camera: "المرسوم 91-05 · ISO 4310 · NF EN 13000 · ISO 9927-1/-5 · ISO 4308-1 · ISO 4309 · NF EN 15011",
            battery: "ALGERAC N° 2-095",
            storage: "PAPL.Tech.018",
            network: "الرافعات الجسرية والونشات",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "apl-portees": {
          subName: "الأحمال المحمولة",
          model: "أجهزة الرفع ذات الأحمال المحمولة",
          badge: "نطاق APL · الأحمال المحمولة · ALGERAC N° 2-095",
          condition: "فحص دوري، قبل التشغيل، بعد التعديل (VT)",
          price: "حسب العرض",
          summary: "الرافعات الشوكية والمنصات الرافعة: فحص دوري، قبل التشغيل أو بعد التعديل (VT).",
          specs: {
            screen: "الرفع (APL) — الأحمال المحمولة",
            chip: "قدم قنوية (Pied à coulisse)",
            camera: "المرسوم 91-05 · ISO 3691-1",
            battery: "ALGERAC N° 2-095",
            storage: "PAPL.Tech.018",
            network: "الرافعات الشوكية والمنصات",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "agreage-manufactures": {
          subName: "المنتجات المصنعة",
          model: "معاينة المنتجات المصنعة",
          badge: "نطاق المعاينة · المنتجات المصنعة · ALGERAC N° 2-095",
          condition: "فحص كمي وبصري خلال التبادلات التجارية",
          price: "حسب العرض",
          summary: "فحص كمي وبصري للمنتجات المصنعة خلال التبادلات التجارية.",
          specs: {
            screen: "المعاينة — المنتجات المصنعة",
            chip: "آلة تصوير، آلة حاسبة",
            camera: "البطاقات التقنية · المعايير الخاصة",
            battery: "ALGERAC N° 2-095",
            storage: "PAG.TECH.019 / .019.02",
            network: "فحص كمي وبصري",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "agreage-agro": {
          subName: "المنتجات الغذائية",
          model: "معاينة المنتجات الغذائية",
          badge: "نطاق المعاينة · المنتجات الغذائية · ALGERAC N° 2-095",
          condition: "فحص كمي وبصري خلال التبادلات التجارية",
          price: "حسب العرض",
          summary: "فحص كمي وبصري للمنتجات الغذائية خلال التبادلات التجارية.",
          specs: {
            screen: "المعاينة — المنتجات الغذائية",
            chip: "آلة تصوير، آلة حاسبة",
            camera: "البطاقات التقنية · المعايير الخاصة",
            battery: "ALGERAC N° 2-095",
            storage: "PAG.TECH.019 / .019.01",
            network: "فحص كمي وبصري",
            protection: "هيئة تفتيش مستقلة من الطرف الثالث — النوع A",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        }
      }
    }
  };

  let currentLang = "fr";
  let activeScopeCategory = null;
  let activeScopeSub = null;
  const inquiryDraft = { company: "", phone: "", email: "", site: "", notes: "" };
  const escAttr = value => String(value || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let activePromoCategory = "all";
  let activePartnerSector = "all";
  let openPhoneIndex = null;

  const getDict = () => TRANSLATIONS[currentLang] || TRANSLATIONS.fr;
  const getByPath = (obj, path) => path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  const getLocalizedCategory = category => {
    const override = (getDict().scopeCategories || {})[category.id];
    return override ? { ...category, ...override } : category;
  };
  const getLocalizedPhone = phone => {
    const override = getDict().phones[phone.id];
    if (!override) return phone;
    return { ...phone, ...override, specs: { ...phone.specs, ...override.specs } };
  };
  const getLocalizedSlides = () => HERO_SLIDES.map((slide, index) => ({
    ...slide,
    ...(getDict().slides[index] || {})
  }));

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const waLink = (message, number = STORE.whatsapp) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  const mailtoLink = (subject, body, address = STORE.email) => `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailComposeLink = (address, subject, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const outlookComposeLink = (address, subject, body) => `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(address)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const WHATSAPP_ICON = '<svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20l1.2-5A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.2 8.2c.2-.5.5-.7.8-.7h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.7a.5.5 0 0 0 0 .6c.4.7 1.1 1.5 1.8 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.3.3.6-.1.4-.4.8-.8 1.1-.4.3-.9.4-1.4.3-.9-.1-2-.7-3.1-1.7-1.1-.9-1.8-2-2.1-2.9-.2-.6-.1-1.1.1-1.5Z"/></svg>';
  const EMAIL_ICON = '<svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);
  if (hasGsap) window.gsap.registerPlugin(window.ScrollTrigger);

  let heroIndex = 0;
  let heroTimer;
  let heroTransitionTimer;
  let scopeFilterTimer;
  let partnerFilterTimer;
  let introTimer;
  let introTimeline;
  let lenis;
  let lastFocus;
  let copyResetTimer;

  // Lenis and GSAP share one animation loop for smooth scrolling.
  function initSmoothScroll() {
    if (reducedMotion || !window.Lenis || !hasGsap) return;

    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 });
    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add(time => lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  }

  function setScrollLocked(locked) {
    document.body.classList.toggle("modal-open", locked);
    if (!lenis) return;
    locked ? lenis.stop() : lenis.start();
  }

  // Hero slider with a timed progress line.
  function renderHero(keepIndex = false) {
    const slides = getLocalizedSlides();
    const dict = getDict();
    const activeIndex = keepIndex ? heroIndex : 0;
    $("#heroSlides").innerHTML = slides.map((slide, index) => `
      <article class="hero-slide hero-scene-${slide.scene} ${index === activeIndex ? "is-active" : ""}"
        role="group" aria-roledescription="diapositive" aria-label="${slide.title}" aria-hidden="${index !== activeIndex}">
        <div class="hero-image-layer" style="background-image:url('${slide.image}')"></div>
        <div class="hero-art-tone" aria-hidden="true"></div>
        <div class="hero-character" aria-hidden="true">
          <img src="${slide.foreground}" alt="" loading="${index === 0 ? "eager" : "lazy"}">
        </div>
      </article>
    `).join("");

    $("#heroProgress").innerHTML = slides.map((slide, index) => `
      <button class="progress-track ${index === activeIndex ? "is-active" : ""}" type="button"
        data-slide="${index}" aria-label="${dict.hero.slideAria} ${slide.kicker}" aria-current="${index === activeIndex}">
        <span class="progress-number">0${index + 1}</span>
        <span class="progress-name">${slide.progressLabel}</span>
        <span class="progress-fill"></span>
      </button>
    `).join("");

    showHero(activeIndex, false);
    startHeroTimer();
  }

  function showHero(index, animate = true) {
    const slides = getLocalizedSlides();
    heroIndex = (index + slides.length) % slides.length;
    const slide = slides[heroIndex];
    $$(".hero-slide").forEach((element, itemIndex) => {
      const active = itemIndex === heroIndex;
      element.classList.toggle("is-active", active);
      element.setAttribute("aria-hidden", String(!active));
    });
    $("#heroKicker").textContent = slide.kicker;
    const heroTitleEl = $("#heroTitle");
    if (slide.titleLogo) {
      heroTitleEl.classList.add("hero-title-has-logo");
      heroTitleEl.innerHTML = `<img class="hero-title-logo" src="${slide.titleLogo}" alt="${slide.titleLogoAlt || slide.title}">`;
    } else {
      heroTitleEl.classList.remove("hero-title-has-logo");
      heroTitleEl.textContent = slide.title;
    }
    const subtitleEl = $("#heroSubtitle");
    if (Array.isArray(slide.subtitle)) {
      subtitleEl.className = "hero-subtitle hero-bio w-full max-w-5xl space-y-2.5 text-sm sm:text-base text-white/90 leading-relaxed bg-black/30 backdrop-blur-sm border-l-2 border-[#0381FE] p-4 sm:p-5 my-4";
      subtitleEl.innerHTML = slide.subtitle.map(paragraph => `<p>${paragraph}</p>`).join("");
    } else {
      subtitleEl.className = "hero-subtitle";
      subtitleEl.textContent = slide.subtitle;
    }
    $("#heroMission").textContent = slide.mission;
    $("#heroLoadLabel").textContent = slide.loadLabel;
    $("#heroLoadStep").textContent = `0${heroIndex + 1} / 0${slides.length}`;
    $("#heroCurrent").textContent = String(heroIndex + 1).padStart(2, "0");

    $$(".progress-track").forEach((button, itemIndex) => {
      button.classList.toggle("is-active", itemIndex === heroIndex);
      button.setAttribute("aria-current", String(itemIndex === heroIndex));
    });

    const loader = $("#heroLoaderFill");
    if (loader) {
      loader.classList.remove("is-running");
      void loader.offsetWidth;
      loader.classList.add("is-running");
    }

    if (animate) {
      const stage = $("#accueil");
      window.clearTimeout(heroTransitionTimer);
      stage.classList.remove("is-transitioning");
      void stage.offsetWidth;
      stage.classList.add("is-transitioning");
      heroTransitionTimer = window.setTimeout(() => stage.classList.remove("is-transitioning"), 850);
    }

    if (animate && hasGsap && !reducedMotion) {
      window.gsap.fromTo(".hero-copy > *",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.07, ease: "power3.out", overwrite: true }
      );
    }

    if (!$$(".modal-layer.is-open").length) {
      startHeroTimer();
    }
  }

  function startHeroTimer() {
    window.clearTimeout(heroTimer);
    heroTimer = window.setTimeout(() => {
      if (!$$(".modal-layer.is-open").length) {
        showHero(heroIndex + 1, true);
      }
    }, 15000);
  }

  const heroStage = $("#accueil");
  let swipeStart = null;
  heroStage.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    const bounds = heroStage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroStage.style.setProperty("--hero-parallax-x", `${x * 16}px`);
    heroStage.style.setProperty("--hero-parallax-y", `${y * 12}px`);
  });
  heroStage.addEventListener("pointerleave", () => {
    heroStage.style.setProperty("--hero-parallax-x", "0px");
    heroStage.style.setProperty("--hero-parallax-y", "0px");
  });
  heroStage.addEventListener("touchstart", event => {
    const touch = event.changedTouches[0];
    swipeStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  heroStage.addEventListener("touchend", event => {
    if (!swipeStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - swipeStart.x;
    const dy = touch.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    showHero(heroIndex + (dx < 0 ? 1 : -1));
    startHeroTimer();
  }, { passive: true });

  $("#heroPrev").addEventListener("click", () => {
    showHero(heroIndex - 1);
    startHeroTimer();
  });
  $("#heroNext").addEventListener("click", () => {
    showHero(heroIndex + 1);
    startHeroTimer();
  });
  $("#heroProgress").addEventListener("click", event => {
    const indicator = event.target.closest("[data-slide]");
    if (!indicator) return;
    showHero(Number(indicator.dataset.slide));
    startHeroTimer();
  });

  function renderScopeFilters() {
    const dict = getDict();
    const catContainer = $("#scopeCategoryFilters");
    const subContainer = $("#scopeSubFilters");
    if (!catContainer || !subContainer) return;

    const step1Done = Boolean(activeScopeCategory);
    const step2Active = Boolean(activeScopeCategory && activeScopeSub);

    catContainer.innerHTML = `
      <div class="scope-stepper" aria-label="${dict.catalogue.categoryAria}">
        <span class="scope-step ${step1Done ? "is-done" : "is-active"}">${dict.catalogue.step1}</span>
        <span class="scope-step-sep" aria-hidden="true">→</span>
        <span class="scope-step ${step2Active ? "is-active" : ""}">${dict.catalogue.step2}</span>
        <span class="scope-step-sep" aria-hidden="true">→</span>
        <span class="scope-step ${step2Active ? "is-ready" : ""}">${dict.catalogue.step3}</span>
      </div>
    `;
    subContainer.innerHTML = "";
  }

  function renderShowcase(animate = true) {
    const dict = getDict();
    const specLabels = dict.specLabels || SPEC_LABELS;
    const showcase = $("#phoneShowcase");
    if (!showcase) return;
    if (hasGsap && window.ScrollTrigger) {
      window.ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }

    renderScopeFilters();

    const overviewCardsHtml = SCOPE_CATEGORIES.map(rawCat => {
      const cat = getLocalizedCategory(rawCat);
      const catItems = PHONES.filter(item => item.category === cat.id);
      const isSelected = activeScopeCategory === cat.id;
      const tagsHtml = catItems.map(rawPhone => {
        const localized = getLocalizedPhone(rawPhone);
        return `<span class="scope-card-tag"><b>${localized.subCode}</b> ${localized.subName || localized.model}</span>`;
      }).join("");
      const countText = typeof dict.catalogue.servicesCount === "function"
        ? dict.catalogue.servicesCount(catItems.length)
        : `${catItems.length}`;
      return `
        <article class="scope-overview-card ${isSelected ? "is-selected" : ""}" data-select-scope="${cat.id}">
          <div class="scope-card-media">
            <img src="${cat.image}" alt="${cat.label}" loading="lazy">
            <span class="scope-card-kicker">${cat.num} · ${dict.catalogue.scopePrefix} ${cat.code}</span>
            <span class="scope-card-count">${countText}</span>
          </div>
          <div class="scope-card-body">
            <h3 class="scope-card-title">${cat.label}</h3>
            <p class="scope-card-desc">${cat.desc}</p>
            <div class="scope-card-tags">${tagsHtml}</div>
            <button class="scope-card-cta ${isSelected ? "is-selected" : ""}" type="button" data-select-scope="${cat.id}" aria-expanded="${isSelected}">
              <span>${isSelected ? dict.catalogue.selectedScope : dict.catalogue.discoverScope}</span>
              <span aria-hidden="true">${isSelected ? "✓" : "→"}</span>
            </button>
          </div>
        </article>
      `;
    }).join("");

    let detailWorkspaceHtml = `
      <div class="scope-empty-prompt">
        <p>${dict.catalogue.selectPrompt}</p>
      </div>
    `;

    if (activeScopeCategory) {
      const rawCat = SCOPE_CATEGORIES.find(c => c.id === activeScopeCategory);
      if (rawCat) {
        const cat = getLocalizedCategory(rawCat);
        const catItems = PHONES
          .map((rawPhone, rawIndex) => ({ rawPhone, rawIndex }))
          .filter(({ rawPhone }) => rawPhone.category === cat.id);

        const activeEntry = catItems.find(({ rawPhone }) => rawPhone.id === activeScopeSub) || catItems[0];
        if (activeEntry) {
          activeScopeSub = activeEntry.rawPhone.id;
          const phone = getLocalizedPhone(activeEntry.rawPhone);
          const rawIndex = activeEntry.rawIndex;
          const highlights = ["screen", "chip", "camera", "storage", "network", "battery"];

          const subTabsHtml = catItems.map(({ rawPhone }) => {
            const localized = getLocalizedPhone(rawPhone);
            const active = localized.id === phone.id;
            return `
              <button class="scope-detail-tab ${active ? "is-active" : ""}" type="button" data-select-sub="${localized.id}" aria-pressed="${active}">
                <span class="scope-sub-code">${localized.subCode}</span>
                <span>${localized.subName || localized.model}</span>
              </button>
            `;
          }).join("");

          const serviceOptionsHtml = catItems.map(({ rawPhone }) => {
            const localized = getLocalizedPhone(rawPhone);
            return `<option value="${localized.id}" ${localized.id === phone.id ? "selected" : ""}>${cat.code} — ${localized.model}</option>`;
          }).join("");

          detailWorkspaceHtml = `
            <section id="scopeDetailWorkspace" class="scope-detail-workspace" aria-labelledby="activeScopeHeading">
              <header class="scope-workspace-header">
                <div>
                  <p class="scope-category-kicker">${cat.num} · ${dict.catalogue.scopePrefix} ${cat.code}</p>
                  <h3 id="activeScopeHeading" class="scope-category-title">${cat.label}</h3>
                  <p class="scope-category-desc">${cat.desc}</p>
                </div>
                <button class="scope-close-btn" type="button" data-reset-scope="true">
                  <span aria-hidden="true">←</span> ${dict.catalogue.closeScope}
                </button>
              </header>

              <div class="scope-detail-tabs" role="group" aria-label="${dict.catalogue.subAria}">
                ${subTabsHtml}
              </div>

              <article class="phone-section scope-focused-detail" data-phone-section="${phone.id}">
                <div class="phone-stage" data-tilt>
                  <div class="phone-ambient"></div>
                  <img class="phone-product-image ${phone.imageScale || "scale-100"}" src="${phone.image}" alt="${phone.model}" loading="eager">
                  <button class="phone-image-trigger" type="button" data-open-phone="${rawIndex}" aria-label="${dict.catalogue.exploreAria} ${phone.model}"></button>
                </div>
                <div class="phone-copy">
                  <p class="model-badge">${phone.badge}</p>
                  <button class="phone-title-button" type="button" data-open-phone="${rawIndex}">${phone.model}</button>
                  <p class="phone-summary">${phone.summary}</p>
                  <dl class="spec-summary">
                    ${highlights.map(key => `
                      <div><dt>${specLabels[key] || SPEC_LABELS[key] || key}</dt><dd>${phone.specs[key]}</dd></div>
                    `).join("")}
                  </dl>
                  <div class="phone-purchase">
                    <p class="phone-price">${phone.price}</p>
                    <button class="button button-dark" type="button" data-open-phone="${rawIndex}">${dict.catalogue.fullSheet} <span aria-hidden="true">↗</span></button>
                    <a class="button button-outline" href="#scopeInquiryForm">${dict.catalogue.goToForm} <span aria-hidden="true">↓</span></a>
                  </div>
                </div>
              </article>

              <form id="scopeInquiryForm" class="scope-inquiry-card" novalidate>
                <div class="scope-inquiry-head">
                  <p class="eyebrow">${dict.catalogue.formEyebrow}</p>
                  <h4>${dict.catalogue.formTitle}</h4>
                  <p>${dict.catalogue.formDesc}</p>
                </div>

                <div class="scope-inquiry-grid">
                  <div class="form-field form-field-full">
                    <label for="inqService">${dict.catalogue.formServiceLabel}</label>
                    <select id="inqService" name="service">${serviceOptionsHtml}</select>
                  </div>
                  <div class="form-field">
                    <label for="inqCompany">${dict.catalogue.formCompanyLabel}</label>
                    <input id="inqCompany" name="company" type="text" value="${escAttr(inquiryDraft.company)}" placeholder="${dict.catalogue.formCompanyPh}" required>
                  </div>
                  <div class="form-field">
                    <label for="inqPhone">${dict.catalogue.formPhoneLabel}</label>
                    <input id="inqPhone" name="phone" type="tel" value="${escAttr(inquiryDraft.phone)}" placeholder="${dict.catalogue.formPhonePh}" required>
                  </div>
                  <div class="form-field">
                    <label for="inqEmail">${dict.catalogue.formEmailLabel}</label>
                    <input id="inqEmail" name="email" type="email" value="${escAttr(inquiryDraft.email)}" placeholder="${dict.catalogue.formEmailPh}">
                  </div>
                  <div class="form-field">
                    <label for="inqSite">${dict.catalogue.formSiteLabel}</label>
                    <input id="inqSite" name="site" type="text" value="${escAttr(inquiryDraft.site)}" placeholder="${dict.catalogue.formSitePh}">
                  </div>
                  <div class="form-field form-field-full">
                    <label for="inqNotes">${dict.catalogue.formNotesLabel}</label>
                    <textarea id="inqNotes" name="notes" rows="3" placeholder="${dict.catalogue.formNotesPh}">${escAttr(inquiryDraft.notes)}</textarea>
                  </div>
                </div>

                <p id="inqFeedback" class="scope-inquiry-feedback" role="status" aria-live="polite"></p>

                <div class="scope-inquiry-actions">
                  <button class="button button-whatsapp" type="button" data-inquiry-channel="whatsapp">
                    ${WHATSAPP_ICON}<span>${dict.catalogue.formSendWa}</span> <span aria-hidden="true">↗</span>
                  </button>
                  <button class="button button-email" type="button" data-inquiry-channel="email">
                    ${EMAIL_ICON}<span>${dict.catalogue.formSendEmail}</span> <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </form>
            </section>
          `;
        }
      }
    }

    showcase.innerHTML = `
      <div class="scope-overview-grid" role="list">
        ${overviewCardsHtml}
      </div>
      ${detailWorkspaceHtml}
    `;

    initProductMotion(false);
    if (hasGsap && window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  function applyScopeFilter(category, sub = null, shouldScroll = false) {
    activeScopeCategory = category;
    if (category) {
      const catItems = PHONES.filter(item => item.category === category);
      activeScopeSub = sub && catItems.some(item => item.id === sub)
        ? sub
        : (catItems[0] ? catItems[0].id : null);
    } else {
      activeScopeSub = null;
    }

    const showcase = $("#phoneShowcase");
    if (!showcase) return;
    window.clearTimeout(scopeFilterTimer);
    showcase.classList.add("is-filtering");
    scopeFilterTimer = window.setTimeout(() => {
      renderShowcase(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          showcase.classList.remove("is-filtering");
          if (shouldScroll && activeScopeCategory) {
            const workspace = $("#scopeDetailWorkspace");
            if (workspace) {
              const top = workspace.getBoundingClientRect().top + window.scrollY - 96;
              if (lenis) lenis.scrollTo(top, { duration: 0.7 });
              else window.scrollTo({ top, behavior: "smooth" });
            }
          }
        });
      });
    }, 100);
  }

  function handleScopeInquiry(channel) {
    const dict = getDict();
    const form = $("#scopeInquiryForm");
    const feedback = $("#inqFeedback");
    if (!form || !feedback) return;

    const serviceSelect = $("#inqService");
    const selectedId = serviceSelect ? serviceSelect.value : activeScopeSub;
    const rawPhone = PHONES.find(item => item.id === selectedId) || PHONES.find(item => item.id === activeScopeSub);
    const phone = rawPhone ? getLocalizedPhone(rawPhone) : null;
    const rawCat = SCOPE_CATEGORIES.find(c => c.id === activeScopeCategory);
    const cat = rawCat ? getLocalizedCategory(rawCat) : null;

    const company = ($("#inqCompany")?.value || "").trim();
    const phoneNum = ($("#inqPhone")?.value || "").trim();
    const clientEmail = ($("#inqEmail")?.value || "").trim();
    const site = ($("#inqSite")?.value || "").trim();
    const notes = ($("#inqNotes")?.value || "").trim();

    if (!company || !phoneNum) {
      feedback.textContent = dict.catalogue.formErrRequired;
      feedback.dataset.state = "error";
      (!company ? $("#inqCompany") : $("#inqPhone"))?.focus();
      return;
    }

    const scopeLabel = cat ? cat.label : "BECTIM";
    const serviceLabel = phone ? phone.model : scopeLabel;
    const lines = [
      `Bonjour BECTIM,`,
      ``,
      `Portée : ${scopeLabel}`,
      `Prestation : ${serviceLabel}`,
      `Nom / Entreprise : ${company}`,
      `Téléphone : ${phoneNum}`,
      clientEmail ? `E-mail : ${clientEmail}` : null,
      site ? `Site / Délai : ${site}` : null,
      notes ? `Détails : ${notes}` : null
    ].filter(line => line !== null);

    const bodyText = lines.join("\n");

    if (channel === "whatsapp") {
      feedback.textContent = dict.catalogue.formReadyWa;
      feedback.dataset.state = "ok";
      window.open(waLink(bodyText, STORE.commercialWhatsapp), "_blank", "noopener,noreferrer");
    } else {
      feedback.textContent = dict.catalogue.formReadyEmail;
      feedback.dataset.state = "ok";
      const subject = `Demande d'intervention / Devis — ${serviceLabel} (${company})`;
      openEmailModal(STORE.commercialEmail, subject, bodyText);
    }
  }

  function initScopeFilters() {
    const showcase = $("#phoneShowcase");
    if (!showcase) return;

    showcase.addEventListener("click", event => {
      const resetBtn = event.target.closest("[data-reset-scope]");
      if (resetBtn) {
        applyScopeFilter(null, null, false);
        return;
      }

      const subBtn = event.target.closest("[data-select-sub]");
      if (subBtn) {
        applyScopeFilter(activeScopeCategory, subBtn.dataset.selectSub, false);
        return;
      }

      const scopeTrigger = event.target.closest("[data-select-scope]");
      if (scopeTrigger) {
        const targetCat = scopeTrigger.dataset.selectScope;
        if (activeScopeCategory === targetCat) {
          const workspace = $("#scopeDetailWorkspace");
          if (workspace) {
            const top = workspace.getBoundingClientRect().top + window.scrollY - 96;
            if (lenis) lenis.scrollTo(top, { duration: 0.7 });
            else window.scrollTo({ top, behavior: "smooth" });
          }
        } else {
          applyScopeFilter(targetCat, null, true);
        }
        return;
      }

      const channelBtn = event.target.closest("[data-inquiry-channel]");
      if (channelBtn) {
        handleScopeInquiry(channelBtn.dataset.inquiryChannel);
      }
    });

    showcase.addEventListener("input", event => {
      const target = event.target;
      if (target && target.name && Object.prototype.hasOwnProperty.call(inquiryDraft, target.name)) {
        inquiryDraft[target.name] = target.value;
      }
    });

    showcase.addEventListener("change", event => {
      if (event.target && event.target.id === "inqService") {
        const nextSub = event.target.value;
        if (nextSub && nextSub !== activeScopeSub) {
          applyScopeFilter(activeScopeCategory, nextSub, false);
        }
      }
    });
  }

  function renderPartnerGrid(sector = activePartnerSector) {
    activePartnerSector = sector;
    const dict = getDict();
    const grid = $("#partnerGrid");
    const partners = sector === "all" ? PARTNERS : PARTNERS.filter(partner => partner.sector === sector);
    grid.innerHTML = partners.map(partner => `
      <article class="partner-tile" data-sector="${partner.sector}">
        <div class="partner-logo-frame">
          <img class="partner-logo-image" src="assets/bectim/${partner.logo}" alt="" aria-hidden="true" loading="lazy">
        </div>
        <h3 class="partner-name">${partner.name}</h3>
        <p class="partner-sector-tag">${dict.sectorLabels[partner.sector] || partner.label}</p>
      </article>
    `).join("");
  }

  function initPartnerFilters() {
    $("#partnerFilters").addEventListener("click", event => {
      const selected = event.target.closest("[data-sector]");
      if (!selected) return;

      $$(".partner-filter").forEach(button => {
        const active = button === selected;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      window.clearTimeout(partnerFilterTimer);
      const grid = $("#partnerGrid");
      grid.classList.add("is-filtering");
      partnerFilterTimer = window.setTimeout(() => {
        renderPartnerGrid(selected.dataset.sector);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => grid.classList.remove("is-filtering"));
        });
      }, 140);
    });
    renderPartnerGrid();
  }

  function initProductMotion(animate = true) {
    const sections = $$(".phone-section");

    if (animate && hasGsap && !reducedMotion) {
      sections.forEach(section => {
        window.gsap.fromTo(section.querySelector(".phone-copy"),
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 78%", once: true }
          }
        );
        window.gsap.to(section.querySelector(".phone-product-image"), {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.7 }
        });
      });
    }

    if (reducedMotion || !window.matchMedia("(pointer:fine)").matches) return;
    sections.forEach(section => {
      const stage = section.querySelector("[data-tilt]");
      stage.addEventListener("pointermove", event => {
        if (event.pointerType !== "mouse") return;
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        if (window.gsap) {
          window.gsap.to(stage, { rotateY: x * 5, rotateX: y * -5, duration: 0.45, ease: "power2.out", overwrite: true });
        } else {
          stage.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
        }
      });
      stage.addEventListener("pointerleave", () => {
        if (window.gsap) window.gsap.to(stage, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        else stage.style.transform = "";
      });
    });
  }

  // Product detail modal.
  function populatePhoneModal(index) {
    const rawPhone = PHONES[index];
    if (!rawPhone) return;
    const phone = getLocalizedPhone(rawPhone);
    const dict = getDict();
    const specLabels = dict.specLabels || SPEC_LABELS;

    $("#detailBadge").textContent = phone.badge;
    $("#detailTitle").textContent = phone.model;
    $("#detailCondition").textContent = phone.condition;
    $("#detailPrice").textContent = phone.price;
    $("#detailSpecs").innerHTML = Object.entries(phone.specs).map(([key, value]) => `
      <div class="spec-row"><dt>${specLabels[key] || SPEC_LABELS[key] || key}</dt><dd>${value}</dd></div>
    `).join("");
    $("#detailWhatsApp").href = waLink(dict.whatsapp.phoneQuote(phone.model), STORE.commercialWhatsapp);
    const detailEmail = $("#detailEmail");
    if (detailEmail) {
      detailEmail.href = mailtoLink(dict.email.phoneSubject(phone.model), dict.email.phoneBody(phone.model), STORE.commercialEmail);
    }
    const image = $("#detailImage");
    image.className = `studio-image ${phone.imageScale || "scale-100"}`;
    image.src = phone.image;
    image.alt = phone.model;
  }

  function openPhone(index) {
    if (!PHONES[index]) return;
    closePromo();
    openPhoneIndex = index;
    lastFocus = document.activeElement;

    populatePhoneModal(index);
    $("#studioViewer").classList.remove("is-zoomed");
    setModalOpen($("#detailModal"), true);
    $("#closeDetail").focus();
  }

  function setModalOpen(modal, open) {
    modal.classList.toggle("is-open", open);
    modal.setAttribute("aria-hidden", String(!open));
    setScrollLocked(open);
    if (open) window.clearTimeout(heroTimer);
    else if (!$$(".modal-layer.is-open").length) startHeroTimer();
  }

  function closePhone() {
    const modal = $("#detailModal");
    if (!modal.classList.contains("is-open")) return;
    openPhoneIndex = null;
    setModalOpen(modal, false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  $("#phoneShowcase").addEventListener("click", event => {
    const trigger = event.target.closest("[data-open-phone]");
    if (trigger) openPhone(Number(trigger.dataset.openPhone));
  });
  $("#closeDetail").addEventListener("click", closePhone);
  $("#closeDetail").addEventListener("pointerdown", event => {
    if (event.button === 0) {
      event.preventDefault();
      closePhone();
    }
  });
  $("#detailModal").addEventListener("pointerdown", event => {
    if (event.button === 0 && event.target === $("#detailModal")) closePhone();
  });
  $("#detailModal").addEventListener("click", event => {
    if (event.target === $("#detailModal")) closePhone();
  });

  // Zoom lens follows the pointer inside the product viewer.
  $("#studioViewer").addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--zoom-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    event.currentTarget.style.setProperty("--zoom-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  });
  $("#studioViewer").addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse" && !reducedMotion) event.currentTarget.classList.add("is-zoomed");
  });
  $("#studioViewer").addEventListener("pointerleave", event => event.currentTarget.classList.remove("is-zoomed"));

  // Accredited scope modal grouped by Portée category (CND, APL, Agréage).
  function renderPromo() {
    const dict = getDict();
    const filterEl = $("#promoScopeFilters");
    if (filterEl) {
      filterEl.innerHTML = [
        `<button class="scope-cat-btn ${activePromoCategory === "all" ? "is-active" : ""}" type="button" role="tab" data-promo-cat="all" aria-selected="${activePromoCategory === "all"}">
          <span>${dict.catalogue.allCategories}</span>
          <span class="scope-cat-count">${PROMO_PHONES.length}</span>
        </button>`,
        ...SCOPE_CATEGORIES.map(rawCat => {
          const cat = getLocalizedCategory(rawCat);
          const count = PROMO_PHONES.filter(item => item.category === cat.id).length;
          const active = activePromoCategory === cat.id;
          return `<button class="scope-cat-btn ${active ? "is-active" : ""}" type="button" role="tab" data-promo-cat="${cat.id}" aria-selected="${active}">
            <span>${cat.shortLabel}</span>
            <span class="scope-cat-count">${count}</span>
          </button>`;
        })
      ].join("");
    }

    const categories = activePromoCategory === "all"
      ? SCOPE_CATEGORIES
      : SCOPE_CATEGORIES.filter(cat => cat.id === activePromoCategory);

    $("#promoPhones").innerHTML = categories.map(rawCat => {
      const cat = getLocalizedCategory(rawCat);
      const items = PROMO_PHONES.filter(item => item.category === cat.id);
      if (!items.length) return "";
      return `
        <section class="promo-group" data-promo-group="${cat.id}">
          <header class="promo-group-header">
            <h3 class="promo-group-title">${cat.label}</h3>
            <span class="promo-group-code">${cat.num} · ${dict.catalogue.scopePrefix} ${cat.code}</span>
          </header>
          <div class="promo-grid">
            ${items.map(rawPhone => {
              const phone = getLocalizedPhone(rawPhone);
              return `
                <article class="promo-card">
                  <div class="promo-image-wrap"><img class="promo-image ${phone.imageScale || "scale-100"}" src="${phone.image}" alt="${phone.model}" loading="lazy"></div>
                  <span class="promo-sub-tag">${phone.subCode} · ${phone.subName || phone.model}</span>
                  <h3>${phone.model}</h3>
                  <p>${phone.specs.chip} · ${phone.specs.camera}</p>
                  <p class="price">${phone.price}</p>
                  <div class="promo-card-actions">
                    <a class="button button-whatsapp" href="${waLink(dict.whatsapp.phoneQuote(phone.model), STORE.commercialWhatsapp)}" target="_blank" rel="noopener">${WHATSAPP_ICON}${dict.promo.cta} <span aria-hidden="true">↗</span></a>
                    <a class="button button-email" href="${mailtoLink(dict.email.phoneSubject(phone.model), dict.email.phoneBody(phone.model), STORE.commercialEmail)}">${EMAIL_ICON}${dict.promo.ctaEmail} <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }).join("");
  }

  function initPromoScopeFilters() {
    const filterEl = $("#promoScopeFilters");
    if (!filterEl) return;
    filterEl.addEventListener("click", event => {
      const btn = event.target.closest("[data-promo-cat]");
      if (!btn) return;
      activePromoCategory = btn.dataset.promoCat;
      renderPromo();
    });
  }

  function openPromo() {
    closePhone();
    lastFocus = $("#mobileMenu").classList.contains("is-open")
      ? $("#mobileMenuToggle")
      : document.activeElement;
    setModalOpen($("#promoModal"), true);
    $("#closePromo").focus();
  }

  function closePromo() {
    const modal = $("#promoModal");
    if (!modal.classList.contains("is-open")) return;
    setModalOpen(modal, false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  $("#openPromo").addEventListener("click", openPromo);
  $("#openPromoMobile").addEventListener("click", openPromo);
  $("#closePromo").addEventListener("click", closePromo);
  $("#closePromo").addEventListener("pointerdown", event => {
    if (event.button === 0) {
      event.preventDefault();
      closePromo();
    }
  });
  $("#promoModal").addEventListener("pointerdown", event => {
    if (event.button === 0 && event.target === $("#promoModal")) closePromo();
  });
  $("#promoModal").addEventListener("click", event => {
    if (event.target === $("#promoModal")) closePromo();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeEmailModal();
      closeAboutModal();
      closeLegalModal();
      closePhone();
      closePromo();
      if ($("#mobileMenu").classList.contains("is-open")) setMobileMenuOpen(false, true);
      return;
    }
  });

  // Legal Notice (Mentions légales) popup modal opened from the footer.
  const LEGAL_DOC_FR = $("#legalDocument") ? $("#legalDocument").innerHTML : "";
  const LEGAL_DOCS = {
    fr: LEGAL_DOC_FR,
    en: `
      <p class="legal-intro">This Legal Notice informs visitors about the publisher identity, ALGERAC accreditation scope, and general terms of website use.</p>

      <section class="legal-article">
        <h3><span>01</span> Website Publisher</h3>
        <p>The website <strong class="ltr-num">www.bectim.com</strong> is published by BECTIM. Additional legal notices: to be completed (RC / NIF / NIS).</p>
        <ul class="legal-list">
          <li><strong>Company name:</strong> BECTIM</li>
          <li><strong>Activity:</strong> Technical expertise, inspection &amp; testing (Type A third-party inspection body).</li>
          <li><strong>Accreditation:</strong> ALGERAC N° 2-095 · ISO/IEC 17020:2012.</li>
          <li><strong>Headquarters:</strong> Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers.</li>
          <li><strong>Email address:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a class="ltr-num" href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a></li>
          <li><strong>Phone:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · Mobile: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
      </section>

      <section class="legal-article">
        <h3><span>02</span> ALGERAC Accreditation Scope</h3>
        <p>BECTIM is accredited by ALGERAC (Inspection Department) under ISO/IEC 17020:2012 as a type A inspection body. ALGERAC is signatory to the EA-MLA and ILAC-MRA mutual recognition agreements.</p>
        <p>Accreditation covers only the activities listed in the technical annex (Rev 00).</p>
      </section>

      <section class="legal-article">
        <h3><span>03</span> Purpose of the Website</h3>
        <p>The website <strong class="ltr-num">www.bectim.com</strong> presents BECTIM's accredited inspection domains, normative references, and enables clients to request interventions or quotes.</p>
      </section>

      <section class="legal-article">
        <h3><span>04</span> Intellectual Property</h3>
        <p>All website texts, visuals, logos, and layout elements belong to BECTIM or their respective rights holders.</p>
      </section>

      <section class="legal-article">
        <h3><span>05</span> Personal Data &amp; Contact</h3>
        <p>Contact details submitted when requesting a quote are used exclusively to process your inspection inquiry.</p>
        <div class="legal-contact-card">
          <strong>BECTIM</strong>
          <span>Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</span>
          <span>Email: <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a class="ltr-num" href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a></span>
          <span>Tel: <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · Mobile: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></span>
        </div>
      </section>
    `,
    ar: `
      <p class="legal-intro">تهدف هذه البيانات القانونية إلى إعلام زوار الموقع بهوية الناشر ونطاق اعتماد ALGERAC وشروط استخدام الموقع.</p>

      <section class="legal-article">
        <h3><span>01</span> ناشر الموقع</h3>
        <p>يُشرف على نشر الموقع الإلكتروني <strong class="ltr-num">www.bectim.com</strong> شركة BECTIM. البيانات القانونية التكميلية للاستكمال (RC / NIF / NIS).</p>
        <ul class="legal-list">
          <li><strong>التسمية:</strong> BECTIM</li>
          <li><strong>النشاط:</strong> الخبرة التقنية والتفتيش والمراقبة (هيئة تفتيش مستقلة من النوع A).</li>
          <li><strong>الاعتماد:</strong> ALGERAC N° 2-095 · ISO/IEC 17020:2012.</li>
          <li><strong>المقر الاجتماعي:</strong> شارع أحمد عساس، فيلا رقم 06، الحراش، الجزائر.</li>
          <li><strong>البريد الإلكتروني:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a class="ltr-num" href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a></li>
          <li><strong>الهاتف:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · النقال: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
      </section>

      <section class="legal-article">
        <h3><span>02</span> نطاق اعتماد ALGERAC</h3>
        <p>BECTIM معتمدة من ALGERAC (قسم التفتيش) وفق ISO/IEC 17020:2012 كهيئة تفتيش من النوع A، وALGERAC موقّعة على اتفاقيات EA-MLA و ILAC-MRA.</p>
        <p>يغطي الاعتماد حصرياً الأنشطة المدرجة في الملحق التقني (Rév 00).</p>
      </section>

      <section class="legal-article">
        <h3><span>03</span> موضوع الموقع</h3>
        <p>يعرض الموقع <strong class="ltr-num">www.bectim.com</strong> مجالات التدخل المعتمدة والمعايير التقنية المطبقة ويتيح طلب تدخل أو عرض سعر.</p>
      </section>

      <section class="legal-article">
        <h3><span>04</span> الملكية الفكرية</h3>
        <p>جميع النصوص والعناصر البصرية والشعارات تعود ملكيتها لشركة BECTIM أو لأصحابها المعنيين.</p>
      </section>

      <section class="legal-article">
        <h3><span>05</span> المعطيات الشخصية والاتصال</h3>
        <p>تُستخدم بيانات الاتصال المرسلة عند طلب عرض سعر حصرياً لمعالجة طلب التدخل.</p>
        <div class="legal-contact-card">
          <strong>BECTIM</strong>
          <span>شارع أحمد عساس، فيلا رقم 06، الحراش، الجزائر</span>
          <span>البريد الإلكتروني: <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a class="ltr-num" href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a></span>
          <span>الهاتف: <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · النقال: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></span>
        </div>
      </section>
    `
  };

  function renderLegalDocument() {
    const container = $("#legalDocument");
    if (!container) return;
    container.innerHTML = LEGAL_DOCS[currentLang] || LEGAL_DOCS.fr;
    container.setAttribute("lang", currentLang);
    container.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
  }

  function openLegalModal() {
    closeEmailModal();
    closeAboutModal();
    closePhone();
    closePromo();
    if ($("#mobileMenu").classList.contains("is-open")) setMobileMenuOpen(false);
    lastFocus = document.activeElement;
    setModalOpen($("#legalModal"), true);
    $("#closeLegal").focus();
  }

  function closeLegalModal() {
    const modal = $("#legalModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    setModalOpen(modal, false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function initLegalModal() {
    const modal = $("#legalModal");
    const trigger = $("#openLegal");
    if (!modal || !trigger) return;

    trigger.addEventListener("click", openLegalModal);
    $("#closeLegal").addEventListener("click", closeLegalModal);
    $("#closeLegal").addEventListener("pointerdown", event => {
      if (event.button === 0) {
        event.preventDefault();
        closeLegalModal();
      }
    });
    modal.addEventListener("pointerdown", event => {
      if (event.button === 0 && event.target === modal) closeLegalModal();
    });
    modal.addEventListener("click", event => {
      if (event.target === modal) closeLegalModal();
    });
  }

  // About Us popup modal opened from the hero button.
  function openAboutModal() {
    closeEmailModal();
    closeLegalModal();
    closePhone();
    closePromo();
    if ($("#mobileMenu").classList.contains("is-open")) setMobileMenuOpen(false);
    lastFocus = document.activeElement;
    setModalOpen($("#aboutModal"), true);
    $("#closeAbout").focus();
  }

  function closeAboutModal() {
    const modal = $("#aboutModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    setModalOpen(modal, false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function initAboutModal() {
    const modal = $("#aboutModal");
    if (!modal) return;

    ["#openAbout", "#navAbout", "#mobileAbout"].forEach(selector => {
      const btn = $(selector);
      if (btn) btn.addEventListener("click", openAboutModal);
    });
    if (window.location.hash === "#about") {
      openAboutModal();
    }
    $("#closeAbout").addEventListener("click", closeAboutModal);
    $("#closeAbout").addEventListener("pointerdown", event => {
      if (event.button === 0) {
        event.preventDefault();
        closeAboutModal();
      }
    });
    modal.addEventListener("pointerdown", event => {
      if (event.button === 0 && event.target === modal) closeAboutModal();
    });
    modal.addEventListener("click", event => {
      if (event.target === modal) closeAboutModal();
    });
    const catalogueBtn = $("#aboutCatalogueBtn");
    if (catalogueBtn) {
      catalogueBtn.addEventListener("click", () => closeAboutModal());
    }
  }

  // Quick email compose modal (ensures Email buttons work even without a desktop mailto client).
  let currentEmailRecipient = STORE.email;
  let copyEmailTimer;

  function syncEmailModalLinks() {
    const subject = $("#emailModalSubject").value.trim();
    const body = $("#emailModalBody").value;
    $("#emailOpenGmail").href = gmailComposeLink(currentEmailRecipient, subject, body);
    $("#emailOpenOutlook").href = outlookComposeLink(currentEmailRecipient, subject, body);
    $("#emailOpenDefault").href = mailtoLink(subject, body, currentEmailRecipient);
  }

  function openEmailModal(to, subject, body) {
    closeAboutModal();
    closeLegalModal();
    closePhone();
    closePromo();
    if ($("#mobileMenu").classList.contains("is-open")) setMobileMenuOpen(false);
    lastFocus = document.activeElement;
    currentEmailRecipient = to || STORE.email;
    $("#emailModalTo").textContent = currentEmailRecipient;
    $("#emailModalSubject").value = subject || "";
    $("#emailModalBody").value = body || "";
    syncEmailModalLinks();
    setModalOpen($("#emailModal"), true);
    $("#emailModalSubject").focus();
  }

  function closeEmailModal() {
    const modal = $("#emailModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    setModalOpen(modal, false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function parseMailtoHref(href) {
    const raw = href.slice(7);
    const [addressPart, queryPart = ""] = raw.split("?");
    const params = new URLSearchParams(queryPart);
    return {
      to: decodeURIComponent(addressPart || STORE.email),
      subject: params.get("subject") || getDict().email.generalSubject,
      body: params.get("body") || getDict().email.generalBody
    };
  }

  function initEmailModal() {
    const modal = $("#emailModal");
    if (!modal) return;

    $("#emailModalSubject").addEventListener("input", syncEmailModalLinks);
    $("#emailModalBody").addEventListener("input", syncEmailModalLinks);
    $("#closeEmailModal").addEventListener("click", closeEmailModal);
    $("#closeEmailModal").addEventListener("pointerdown", event => {
      if (event.button === 0) {
        event.preventDefault();
        closeEmailModal();
      }
    });
    modal.addEventListener("pointerdown", event => {
      if (event.button === 0 && event.target === modal) closeEmailModal();
    });
    modal.addEventListener("click", event => {
      if (event.target === modal) closeEmailModal();
    });

    $("#copyEmailAddress").addEventListener("click", async () => {
      const btn = $("#copyEmailAddress");
      const dict = getDict();
      window.clearTimeout(copyEmailTimer);
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(currentEmailRecipient);
        } else if (!copyWithFallback(currentEmailRecipient)) {
          throw new Error("Copy failed");
        }
        btn.textContent = dict.contact.copied;
      } catch (error) {
        btn.textContent = dict.contact.copyFailed;
      }
      copyEmailTimer = window.setTimeout(() => {
        btn.textContent = getDict().contact.copy;
      }, 2000);
    });

    document.addEventListener("click", event => {
      const link = event.target.closest('a[href^="mailto:"]');
      if (!link || link.id === "emailOpenDefault") return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const { to, subject, body } = parseMailtoHref(link.getAttribute("href"));
      openEmailModal(to, subject, body);
    });
  }

  function setMobileMenuOpen(open, restoreFocus = false) {
    const menu = $("#mobileMenu");
    const toggle = $("#mobileMenuToggle");
    const dict = getDict();
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menu.toggleAttribute("inert", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? dict.nav.closeMenu : dict.nav.openMenu);
    if (!open && restoreFocus) toggle.focus();
  }

  $("#mobileMenuToggle").addEventListener("click", () => {
    setMobileMenuOpen($("#mobileMenuToggle").getAttribute("aria-expanded") !== "true");
  });
  $("#mobileMenu").addEventListener("click", event => {
    if (event.target.closest("a, button")) setMobileMenuOpen(false);
  });

  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;

    event.preventDefault();
    if ($("#mobileMenu").classList.contains("is-open")) setMobileMenuOpen(false);
    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, {
        duration: 1.4,
        offset: -80,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  });

  // Intro reveal and session gating.
  function completeIntro() {
    const curtain = $("#introCurtain");
    if (!curtain || curtain.classList.contains("is-hidden")) return;
    curtain.classList.add("is-hidden");
    curtain.classList.remove("is-playing", "is-wiping", "use-css");
    curtain.setAttribute("aria-hidden", "true");
    if (hasGsap) window.gsap.set(curtain, { clearProps: "opacity,scale,transform" });
    else {
      curtain.style.opacity = "";
      curtain.style.transform = "";
    }
    if (lenis) lenis.start();
  }

  function finishIntro() {
    const curtain = $("#introCurtain");
    window.clearTimeout(introTimer);
    if (!curtain || curtain.classList.contains("is-hidden") || curtain.dataset.finishing === "true") return;
    curtain.dataset.finishing = "true";
    if (introTimeline) {
      introTimeline.kill();
      introTimeline = null;
    }

    curtain.classList.remove("is-playing");
    if (hasGsap && !reducedMotion) {
      window.gsap.to(curtain, { opacity: 0, scale: 1.04, duration: 0.75, ease: "power3.out", onComplete: completeIntro });
    } else {
      curtain.classList.add("is-wiping");
      window.setTimeout(completeIntro, 850);
    }
  }

  function playIntro(force = false) {
    const curtain = $("#introCurtain");
    if (!force) {
      try {
        if (sessionStorage.getItem("siteIntroPlayed")) {
          curtain.classList.add("is-hidden");
          return;
        }
        sessionStorage.setItem("siteIntroPlayed", "true");
      } catch (error) {
        // Keep the intro available even when browser storage is disabled.
      }
    } else {
      try {
        sessionStorage.setItem("siteIntroPlayed", "true");
      } catch (error) {
        console.warn("L’état de l’intro ne peut pas être mémorisé dans cette session.", error);
      }
    }

    if (reducedMotion) {
      curtain.classList.add("is-hidden");
      curtain.setAttribute("aria-hidden", "true");
      return;
    }

    if (lenis) lenis.stop();
    curtain.dataset.finishing = "false";
    curtain.classList.remove("is-hidden", "is-wiping", "use-css");
    curtain.setAttribute("aria-hidden", "false");
    if (hasGsap) {
      window.gsap.set(curtain, { clearProps: "opacity,scale,transform" });
      window.gsap.set(".intro-glow, .intro-streak, #tv-logo-wrap, #tv-sub", { clearProps: "all" });
    }
    void curtain.offsetWidth;
    curtain.classList.add("is-playing");

    if (hasGsap) {
      introTimeline = window.gsap.timeline({ onComplete: completeIntro })
        .fromTo(".intro-streak", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.28, ease: "power4.out" }, 0)
        .to(".intro-streak", { scaleX: 1.15, opacity: 0.9, duration: 0.38, ease: "power2.out" }, 0.28)
        .to(".intro-streak", { scaleX: 1.3, opacity: 0, duration: 0.44, ease: "power2.out" }, 0.66)
        .fromTo(".intro-glow", { scale: 0.4, opacity: 0 }, { scale: 1.05, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.25)
        .to(".intro-glow", { scale: 1, opacity: 0.75, duration: 0.9, ease: "power2.out" }, 1.15)
        .fromTo("#tv-logo-wrap", { scaleY: 0.05, scaleX: 1.12, opacity: 0, filter: "brightness(2.5) blur(4px)" }, { scaleY: 1.02, scaleX: 0.99, opacity: 1, filter: "brightness(1.3) blur(0px)", duration: 0.38, ease: "power3.out" }, 0.22)
        .to("#tv-logo-wrap", { scaleY: 1, scaleX: 1, filter: "brightness(1) blur(0px)", duration: 0.45, ease: "power2.out" }, 0.6)
        .fromTo("#tv-sub", { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, 0.8)
        .to(curtain, { opacity: 0, scale: 1.04, duration: 0.75, ease: "power3.out" }, 1.65);
    } else {
      curtain.classList.add("use-css");
      introTimer = window.setTimeout(finishIntro, 2400);
    }
  }

  $("#skipIntro").addEventListener("click", finishIntro);

  function copyWithFallback(text) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.append(temporaryInput);
    try {
      temporaryInput.select();
      return document.execCommand("copy");
    } finally {
      temporaryInput.remove();
    }
  }

  async function copyPhoneNumber() {
    const button = $("#copyPhone");
    const dict = getDict();
    window.clearTimeout(copyResetTimer);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(STORE.phoneDisplay);
        } catch (clipboardError) {
          if (!copyWithFallback(STORE.phoneDisplay)) throw clipboardError;
        }
      } else if (!copyWithFallback(STORE.phoneDisplay)) {
        throw new Error("Clipboard access is unavailable.");
      }
      button.textContent = dict.contact.copied;
    } catch (error) {
      console.error("Impossible de copier le numéro de téléphone.", error);
      button.textContent = dict.contact.copyFailed;
    }
    copyResetTimer = window.setTimeout(() => {
      button.textContent = getDict().contact.copy;
    }, 2000);
  }

  function updateWhatsAppLinks() {
    const dict = getDict();
    $("#navWhatsApp").href = waLink(dict.whatsapp.nav);
    $("#mobileWhatsApp").href = waLink(dict.whatsapp.nav);
    $("#accessoriesWhatsApp").href = waLink(dict.whatsapp.accessories, STORE.commercialWhatsapp);
    $("#contactWhatsapp").href = waLink(dict.whatsapp.contact);
    $("#footerWhatsapp").href = waLink(dict.whatsapp.footer);

    const generalMail = mailtoLink(dict.email.generalSubject, dict.email.generalBody, STORE.email);
    const accessoriesMail = mailtoLink(dict.email.accessoriesSubject, dict.email.accessoriesBody, STORE.commercialEmail);
    const partnerMail = mailtoLink(dict.email.partnerSubject, dict.email.partnerBody, STORE.commercialEmail);

    const setHref = (selector, href) => {
      const el = $(selector);
      if (el) el.href = href;
    };
    setHref("#navEmail", generalMail);
    setHref("#mobileEmail", generalMail);
    setHref("#contactEmailBtn", generalMail);
    setHref("#footerEmail", generalMail);
    setHref("#aboutEmailBtn", generalMail);
    setHref("#accessoriesEmail", accessoriesMail);
    setHref("#becomePartnerEmail", partnerMail);
  }

  function applyLanguage(lang, { persist = true, initial = false } = {}) {
    currentLang = TRANSLATIONS[lang] ? lang : "fr";
    const dict = getDict();

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.meta.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    $$("[data-i18n]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });
    $$("[data-i18n-html]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18nHtml);
      if (typeof value === "string") el.innerHTML = value;
    });
    $$("[data-i18n-aria]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18nAria);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    const toggle = $("#mobileMenuToggle");
    if (toggle) {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", isOpen ? dict.nav.closeMenu : dict.nav.openMenu);
    }

    $$(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem("siteLang", currentLang);
      } catch (error) {
        // Ignore storage restrictions.
      }
    }

    updateWhatsAppLinks();
    renderLegalDocument();
    renderHero(!initial);
    renderShowcase(initial);
    renderPartnerGrid(activePartnerSector);
    renderPromo();
    if (openPhoneIndex !== null) populatePhoneModal(openPhoneIndex);
    if (hasGsap && window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  function initLanguageSwitcher() {
    $$(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang && btn.dataset.lang !== currentLang) {
          applyLanguage(btn.dataset.lang);
        }
      });
    });

    let savedLang = "fr";
    try {
      const stored = localStorage.getItem("siteLang");
      if (stored && TRANSLATIONS[stored]) savedLang = stored;
    } catch (error) {
      // Default to French when storage is unavailable.
    }
    applyLanguage(savedLang, { persist: false, initial: true });
  }

  function initStickyHeader() {
    const header = $("#siteHeader");
    if (!header) return;
    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    if (lenis) lenis.on("scroll", syncHeader);
  }

  function initStoreContact() {
    $("#copyPhone").addEventListener("click", copyPhoneNumber);
    $("#storeDirections").href = STORE.mapsUrl;
    $("#mapDirections").href = STORE.mapsUrl;
    $("#footerMaps").href = STORE.mapsUrl;
  }

  $("#replayIntro").addEventListener("click", () => {
    closePhone();
    closePromo();
    try {
      sessionStorage.removeItem("siteIntroPlayed");
      sessionStorage.removeItem("siteIntroSeen");
    } catch (error) {
      console.warn("La session ne peut pas être réinitialisée dans ce navigateur.", error);
    }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "auto" });
    playIntro(true);
  });

  // Startup.
  initStoreContact();
  initAboutModal();
  initLegalModal();
  initEmailModal();
  initScopeFilters();
  initPromoScopeFilters();
  initPartnerFilters();
  initSmoothScroll();
  initLanguageSwitcher();
  initStickyHeader();
  playIntro();
})();
