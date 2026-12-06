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
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rue+Ahmed+Assas+El+Harrach+Alger",
    linkedinUrl: "https://dz.linkedin.com/company/eurl-bectim"
  };

  // Hero slides presenting BECTIM's accredited inspection domains.
  const HERO_SLIDES = [
    {
      scene: "store",
      progressLabel: "BECTIM",
      kicker: "ALGERAC N° 2-095 · ISO/IEC 17020:2012",
      title: "BECTIM",
      titleLogo: "assets/logo/slogo-clean.png",
      titleLogoAlt: "BECTIM — Inspection",
      subtitle: [
        "BECTIM : l'organisme d'inspection accrédité ISO 17020 qui associe rigueur technique, réactivité, traçabilité et proximité avec le client.",
        "BECTIM, basée à Alger, fournit exclusivement des services d’inspection indépendants : contrôle des assemblages soudés par PT, VT et UT, inspection des appareils de levage et agréage des produits manufacturés et agroalimentaires.",
        "Accréditée par ALGERAC (Département Inspection) selon ISO/IEC 17020:2012 — certificat N° 2-095."
      ],
      mission: "ISO/IEC 17020:2012 • ACCRÉDITÉ • ALGERAC N° 2-095 ↗",
      loadLabel: "ALGERAC N° 2-095 // ISO 17020",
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
      condition: "Organisme accrédité · ISO/IEC 17020:2012",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
      condition: "Organisme accrédité · ISO/IEC 17020:2012",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
      condition: "Organisme accrédité · ISO/IEC 17020:2012",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
        protection: "Organisme d’inspection accrédité ISO 17020",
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
        description: "BECTIM — Organisme d’inspection accrédité ISO 17020 par ALGERAC (N° 2-095) à Alger. CND (PT, VT, UT), appareils de levage et agréage."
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
        eyebrow: "ORGANISME D’INSPECTION ACCRÉDITÉ ISO 17020",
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
        deliveryTitle: "Accrédité ISO 17020",
        deliveryDesc: "Précision, indépendance et rigueur technique",
        replyTitle: "Contact direct",
        replyDesc: 'Joignez-nous au <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a>',
        b2bTitle: "Inspecteurs qualifiés",
        b2bDesc: "Formés aux méthodes PT, VT, UT et APL",
        warrantyTitle: "Déploiement rapide",
        warrantyDesc: "Intervention rapide sur site chez le client"
      },
      explorer: {
        stepOverview: "Vue d’ensemble",
        stepSpecs: "Fiche technique",
        stepQuote: "Demande de devis",
        stepsAria: "Étapes de l’explorateur",
        chooseTitle: "Sélectionnez une portée accréditée",
        services: "Prestations couvertes",
        specsCta: "Voir la fiche technique",
        quoteCta: "Demander un devis",
        back: "Retour",
        zoomIn: "Zoom avant",
        zoomOut: "Zoom arrière",
        zoomReset: "Réinitialiser le zoom",
        zoomHint: "Cliquez pour zoomer · glissez pour explorer",
        sheetTitle: "Fiche technique",
        sheetRef: "Procédure",
        sheetFooter: "Annexe technique Rév 00 · ISO 17020",
        expand: "Agrandir la fiche",
        selection: "Votre sélection"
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
        distDesc: "BECTIM est accréditée par ALGERAC (Département Inspection) en tant qu’organisme d’inspection accrédité selon la norme ISO/IEC 17020:2012.",
        warrantyTitle: "Reconnaissance EA-MLA · ILAC-MRA",
        warrantyDesc: "ALGERAC est signataire des accords de reconnaissance internationale EA-MLA et ILAC-MRA garantissant la fiabilité de nos rapports.",
        partnerTitle: "Certificat ALGERAC N° 2-095",
        partnerDesc: "Portée couvrant les essais non destructifs (PT, VT, UT), le levage (APL) et l’agréage commercial selon l’annexe technique (Rév 00)."
      },
      sav: {
        title: "Accréditation ALGERAC & Annexe technique",
        p1: "L’accréditation <strong>ALGERAC N° 2-095 (Organisme d’inspection accrédité ISO/IEC 17020:2012)</strong> couvre uniquement les activités listées dans l’annexe technique (Rév 00).",
        p2: 'Siège social & direction technique :<br><strong>BECTIM</strong><br>Rue Ahmed Assas, Villa N° 06, El Harrach, Alger<br>Tél. : <span class="ltr-num">020 43 45 11</span> · Mobile : <span class="ltr-num">0555 01 26 73</span><br>E-mail : <a href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a> · Site : <a href="https://bectim.com" target="_blank" rel="noopener noreferrer">www.bectim.com</a>',
        p3: "Pour toute demande d’intervention ou de devis, précisez votre secteur, le type d’inspection souhaité, le site et le délai envisagé.",
        pdfLabel: "Certificat ALGERAC N° 2-095 & Annexe technique (Rév 00)",
        pdfMeta: "Document officiel ALGERAC · Format PDF",
        pdfBtn: "Consulter le certificat PDF"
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
        desc: "BECTIM, organisme d’inspection accrédité ISO 17020, combine indépendance, réactivité terrain et traçabilité complète de ses rapports d’inspection. Contactez notre équipe pour planifier une intervention ou obtenir un devis.",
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
        salesLabel: "Mobile, Site web & LinkedIn",
        linkedin: "LinkedIn · BECTIM",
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
        eyebrow: "À PROPOS · ORGANISME D’INSPECTION ACCRÉDITÉ ISO 17020",
        title: "BECTIM.",
        lead: "Précision, indépendance, rigueur — Expertise technique, inspection & contrôle à Alger.",
        stat1: "Certificat ALGERAC",
        stat2: "Norme ISO/IEC : 2012",
        stat3Val: "Accrédité",
        stat3: "ALGERAC · ISO 17020",
        p1: "BECTIM, basée à Alger, fournit exclusivement des services d’inspection indépendants : contrôle des assemblages soudés par PT, VT et UT, inspection des appareils de levage et agréage des produits manufacturés et agroalimentaires.",
        p2: "BECTIM est un organisme d’inspection accrédité ISO 17020 par ALGERAC (Département Inspection, ISO/IEC 17020:2012). ALGERAC est signataire des accords de reconnaissance EA-MLA et ILAC-MRA.",
        p3: "L’accréditation (certificat N° 2-095) couvre uniquement les activités listées dans l’annexe technique (Rév 00).",
        v1: "Rigueur technique",
        v2: "Accrédité ISO 17020",
        v3: "Traçabilité & Proximité",
        ctaPartner: "Demander un devis",
        ctaEmail: "Nous écrire par e-mail",
        ctaCatalogue: "Voir nos activités"
      },
      footer: {
        tagline: "Organisme d’inspection accrédité ISO 17020 · ALGERAC N° 2-095 · ISO/IEC 17020:2012.",
        explore: "Navigation",
        follow: "Réseaux",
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
            "BECTIM : l'organisme d'inspection accrédité ISO 17020 qui associe rigueur technique, réactivité, traçabilité et proximité avec le client.",
            "BECTIM, basée à Alger, fournit exclusivement des services d’inspection indépendants : contrôle des assemblages soudés par PT, VT et UT, inspection des appareils de levage et agréage des produits manufacturés et agroalimentaires.",
            "Accréditée par ALGERAC (Département Inspection) selon ISO/IEC 17020:2012 — certificat N° 2-095."
          ],
          mission: "ISO/IEC 17020:2012 • ACCRÉDITÉ • ALGERAC N° 2-095 ↗",
          loadLabel: "ALGERAC N° 2-095 // ISO 17020"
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
        description: "BECTIM — ISO 17020 accredited inspection body by ALGERAC (N° 2-095) in Algiers. NDT (PT, VT, UT), lifting equipment, and commercial goods inspection."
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
        eyebrow: "ISO 17020 ACCREDITED INSPECTION BODY",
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
        deliveryTitle: "ISO 17020 Accredited",
        deliveryDesc: "Precision, independence and technical rigor",
        replyTitle: "Direct Contact",
        replyDesc: 'Reach us at <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a>',
        b2bTitle: "Qualified Inspectors",
        b2bDesc: "Trained in PT, VT, UT and lifting methods",
        warrantyTitle: "Rapid Field Deployment",
        warrantyDesc: "Fast on-site inspection at your facility"
      },
      explorer: {
        stepOverview: "Overview",
        stepSpecs: "Spec sheet",
        stepQuote: "Request a quote",
        stepsAria: "Explorer steps",
        chooseTitle: "Select an accredited scope",
        services: "Covered services",
        specsCta: "View spec sheet",
        quoteCta: "Request a quote",
        back: "Back",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        zoomReset: "Reset zoom",
        zoomHint: "Click to zoom · drag to explore",
        sheetTitle: "Spec sheet",
        sheetRef: "Procedure",
        sheetFooter: "Technical annex Rev 00 · ISO 17020",
        expand: "Expand sheet",
        selection: "Your selection"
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
        distDesc: "BECTIM is an ISO 17020 accredited inspection body accredited by ALGERAC (Inspection Department) under ISO/IEC 17020:2012.",
        warrantyTitle: "EA-MLA · ILAC-MRA Recognition",
        warrantyDesc: "ALGERAC is signatory to the EA-MLA and ILAC-MRA mutual recognition agreements ensuring international confidence in our reports.",
        partnerTitle: "ALGERAC Certificate N° 2-095",
        partnerDesc: "Accredited scope covering NDT (PT, VT, UT), lifting equipment, and commercial goods inspection per technical annex (Rev 00)."
      },
      sav: {
        title: "ALGERAC Accreditation & Technical Annex",
        p1: "Accreditation <strong>ALGERAC N° 2-095 (ISO/IEC 17020:2012 Accredited Inspection Body)</strong> covers only the activities listed in the technical annex (Rev 00).",
        p2: 'Headquarters & technical office:<br><strong>BECTIM</strong><br>Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers<br>Tel: <span class="ltr-num">020 43 45 11</span> · Mobile: <span class="ltr-num">0555 01 26 73</span><br>Email: <a href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a> · Website: <a href="https://bectim.com" target="_blank" rel="noopener noreferrer">www.bectim.com</a>',
        p3: "When requesting an intervention or quote, please specify your sector, inspection type, site location, and target schedule.",
        pdfLabel: "ALGERAC Certificate N° 2-095 & Technical Annex (Rev 00)",
        pdfMeta: "Official ALGERAC document · PDF format",
        pdfBtn: "View Official Certificate PDF"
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
        desc: "BECTIM, an ISO 17020 accredited inspection body, combines independence, rapid field readiness, and traceable compliant reports. Contact our team to schedule an intervention or request a quote.",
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
        salesLabel: "Mobile, Website & LinkedIn",
        linkedin: "LinkedIn · BECTIM",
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
        eyebrow: "ABOUT · ISO 17020 ACCREDITED INSPECTION BODY",
        title: "BECTIM.",
        lead: "Precision, independence, rigor — Technical expertise, inspection & testing in Algiers.",
        stat1: "ALGERAC Certificate",
        stat2: "ISO/IEC : 2012 Standard",
        stat3Val: "Accredited",
        stat3: "ALGERAC · ISO 17020",
        p1: "BECTIM is an Algiers-based inspection body providing exclusively independent inspection services: weld inspection by PT, VT and UT, lifting equipment inspection, and commercial inspection of manufactured and agri-food products.",
        p2: "BECTIM is an ISO 17020 accredited inspection body accredited by ALGERAC (Inspection Department, ISO/IEC 17020:2012). ALGERAC is signatory to the EA-MLA and ILAC-MRA mutual recognition agreements.",
        p3: "Accreditation (Certificate N° 2-095) covers only the activities listed in the technical annex (Rev 00).",
        v1: "Technical rigor",
        v2: "ISO 17020 Accredited",
        v3: "Traceability & Proximity",
        ctaPartner: "Get a quote",
        ctaEmail: "Email us directly",
        ctaCatalogue: "Our activities"
      },
      footer: {
        tagline: "ISO 17020 accredited inspection body · ALGERAC N° 2-095 · ISO/IEC 17020:2012.",
        explore: "Navigation",
        follow: "Social",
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
            "BECTIM: the ISO 17020 accredited inspection body combining technical rigor, responsiveness, traceability and proximity to its clients.",
            "BECTIM is an Algiers-based inspection body providing exclusively independent inspection services: weld inspection by PT, VT and UT, lifting equipment inspection, and commercial inspection of manufactured and agri-food products.",
            "Accredited by ALGERAC (Inspection Department) under ISO/IEC 17020:2012 — Certificate N° 2-095."
          ],
          mission: "ISO/IEC 17020:2012 • ACCREDITED • ALGERAC N° 2-095 ↗",
          loadLabel: "ALGERAC N° 2-095 // ISO 17020"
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
          condition: "Accredited Body · ISO/IEC 17020:2012",
          price: "On quote",
          summary: "Welded assemblies: during fabrication, in service, after repair, periodic.",
          specs: {
            screen: "NDT — Non-Destructive Testing",
            chip: "Rule, torch, magnifier, lux meter, pyrometer",
            camera: "ASME V · VIII · B31.1 · B31.3 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PRO-INS-PT-001",
            network: "During fabrication, in service, after repair, periodic",
            protection: "ISO 17020 accredited inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "cnd-vt": {
          subName: "Visual Testing (VT)",
          model: "Visual testing (VT)",
          badge: "SCOPE NDT · SUB-CATEGORY VT · ALGERAC N° 2-095",
          condition: "Accredited Body · ISO/IEC 17020:2012",
          price: "On quote",
          summary: "Welded assemblies of industrial equipment and installations.",
          specs: {
            screen: "NDT — Non-Destructive Testing",
            chip: "Torch, magnifier, weld gauge, IR thermometer, lux meter",
            camera: "ASME V · VIII · B31.3 · API 1104 · API 650",
            battery: "ALGERAC N° 2-095",
            storage: "PVT.TECH.022",
            network: "Industrial equipment and installations",
            protection: "ISO 17020 accredited inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        },
        "cnd-ut": {
          subName: "Ultrasonic Testing (UT)",
          model: "Ultrasonic testing (UT)",
          badge: "SCOPE NDT · SUB-CATEGORY UT · ALGERAC N° 2-095",
          condition: "Accredited Body · ISO/IEC 17020:2012",
          price: "On quote",
          summary: "Flaw detection in welded assemblies, thickness measurement.",
          specs: {
            screen: "NDT — Non-Destructive Testing",
            chip: "UT flaw detector, probes, reference blocks, calibration blocks",
            camera: "ASME V · VIII · B31.1 · B31.3 · ASTM E164/E114/E587 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PUT.TECH.021",
            network: "Flaw detection & thickness measurement",
            protection: "ISO 17020 accredited inspection body",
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
            protection: "ISO 17020 accredited inspection body",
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
            protection: "ISO 17020 accredited inspection body",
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
            protection: "ISO 17020 accredited inspection body",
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
            protection: "ISO 17020 accredited inspection body",
            warranty: "Traceable & compliant ISO/IEC 17020:2012 report"
          }
        }
      }
    },
    ar: {
      meta: {
        title: "BECTIM — الخبرة التقنية والتفتيش والمراقبة",
        description: "BECTIM — هيئة تفتيش معتمدة وفق ISO 17020 من طرف ALGERAC برقم 2-095 بالجزائر."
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
        eyebrow: "هيئة تفتيش معتمدة وفق ISO 17020",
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
        deliveryTitle: "معتمد وفق ISO 17020",
        deliveryDesc: "دقة، استقلالية وصرامة تقنية",
        replyTitle: "تواصل مباشر",
        replyDesc: 'اتصل بنا على <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a>',
        b2bTitle: "مفتشون مؤهلون",
        b2bDesc: "مكونون في طرق PT و VT و UT والرفع",
        warrantyTitle: "تدخل ميداني سريع",
        warrantyDesc: "انتشار سريع في مواقع العملاء"
      },
      explorer: {
        stepOverview: "نظرة عامة",
        stepSpecs: "البطاقة التقنية",
        stepQuote: "طلب عرض سعر",
        stepsAria: "مراحل المستكشف",
        chooseTitle: "اختر نطاق اعتماد",
        services: "الخدمات المشمولة",
        specsCta: "عرض البطاقة التقنية",
        quoteCta: "طلب عرض سعر",
        back: "رجوع",
        zoomIn: "تكبير",
        zoomOut: "تصغير",
        zoomReset: "إعادة الضبط",
        zoomHint: "انقر للتكبير · اسحب للاستكشاف",
        sheetTitle: "البطاقة التقنية",
        sheetRef: "الإجراء",
        sheetFooter: "الملحق التقني Rév 00 · ISO 17020",
        expand: "تكبير البطاقة",
        selection: "اختيارك"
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
        distDesc: "BECTIM هيئة تفتيش معتمدة وفق معيار ISO/IEC 17020:2012 من طرف ALGERAC (قسم التفتيش).",
        warrantyTitle: "اتفاقيات EA-MLA · ILAC-MRA",
        warrantyDesc: "ALGERAC موقّعة على اتفاقيات الاعتراف المتبادل EA-MLA و ILAC-MRA مما يعزز موثوقية تقاريرنا.",
        partnerTitle: "شهادة الاعتماد ALGERAC N° 2-095",
        partnerDesc: "يغطي النطاق المراقبة غير الإتلافية (PT، VT، UT) وأجهزة الرفع ومعاينة السلع وفق الملحق التقني (Rév 00)."
      },
      sav: {
        title: "اعتماد ALGERAC والملحق التقني",
        p1: "يغطي الاعتماد <strong>ALGERAC N° 2-095 (هيئة تفتيش معتمدة وفق ISO/IEC 17020:2012)</strong> حصرياً الأنشطة المدرجة في الملحق التقني (Rév 00).",
        p2: 'المقر الاجتماعي والإدارة التقنية:<br><strong>BECTIM</strong><br>شارع أحمد عساس، فيلا رقم 06، الحراش، الجزائر<br>الهاتف: <span class="ltr-num">020 43 45 11</span> · النقال: <span class="ltr-num">0555 01 26 73</span><br>البريد: <a href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a> · الموقع: <a href="https://bectim.com" target="_blank" rel="noopener noreferrer">www.bectim.com</a>',
        p3: "لطلب تدخل أو عرض سعر، يرجى تحديد القطاع ونوع الفحص المطلوب والموقع والآجال.",
        pdfLabel: "شهادة الاعتماد ALGERAC N° 2-095 والملحق التقني (Rév 00)",
        pdfMeta: "الوثيقة الرسمية لـ ALGERAC · بصيغة PDF",
        pdfBtn: "عرض شهادة الاعتماد PDF"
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
        desc: "تجمع BECTIM، هيئة التفتيش المعتمدة وفق ISO 17020، بين الاستقلالية وسرعة التدخل الميداني وقابلية تتبع التقارير. تواصل معنا لبرمجة تدخل أو طلب عرض سعر.",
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
        salesLabel: "النقال، الموقع و LinkedIn",
        linkedin: "LinkedIn · BECTIM",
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
        eyebrow: "من نحن · هيئة تفتيش معتمدة وفق ISO 17020",
        title: "BECTIM.",
        lead: "دقة، استقلالية، صرامة — الخبرة التقنية والتفتيش والمراقبة بالجزائر.",
        stat1: "شهادة ALGERAC",
        stat2: "معيار ISO/IEC : 2012",
        stat3Val: "معتمدة",
        stat3: "ALGERAC · ISO 17020",
        p1: "تقدم BECTIM بالجزائر حصرياً خدمات التفتيش المستقل: فحص اللحامات بطرق PT و VT و UT، فحص أجهزة الرفع، ومعاينة المنتجات المصنعة والغذائية.",
        p2: "BECTIM هيئة تفتيش معتمدة وفق ISO 17020 من طرف ALGERAC (قسم التفتيش، ISO/IEC 17020:2012)، وALGERAC موقّعة على اتفاقيات EA-MLA و ILAC-MRA.",
        p3: "يغطي الاعتماد (شهادة رقم 2-095) الأنشطة المذكورة في الملحق التقني (Rév 00) فقط.",
        v1: "الصرامة التقنية",
        v2: "اعتماد ISO 17020",
        v3: "التتبع والقرب",
        ctaPartner: "طلب عرض سعر",
        ctaEmail: "راسلنا عبر البريد",
        ctaCatalogue: "استعراض الأنشطة"
      },
      footer: {
        tagline: "هيئة تفتيش معتمدة وفق ISO 17020 · ALGERAC N° 2-095 · ISO/IEC 17020:2012.",
        explore: "التنقل",
        follow: "الشبكات",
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
            "BECTIM: هيئة التفتيش المعتمدة وفق ISO 17020 التي تجمع بين الصرامة التقنية وسرعة الاستجابة وقابلية التتبع والقرب من العميل.",
            "تقدم BECTIM بالجزائر حصرياً خدمات تفتيش مستقلة: فحص اللحامات بـ PT و VT و UT، فحص أجهزة الرفع، ومعاينة المنتجات المصنعة والغذائية.",
            "معتمدة من ALGERAC وفق ISO/IEC 17020:2012 — شهادة رقم 2-095."
          ],
          mission: "ISO/IEC 17020:2012 • معتمدة • ALGERAC N° 2-095 ↗",
          loadLabel: "ALGERAC N° 2-095 // ISO 17020"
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
          condition: "هيئة معتمدة · ISO/IEC 17020:2012",
          price: "حسب العرض",
          summary: "الوصلات الملحومة: أثناء التصنيع، أثناء الاستغلال، بعد الإصلاح، أو بشكل دوري.",
          specs: {
            screen: "CND — الفحص غير الإتلافي",
            chip: "متر، مصباح، عدسة مكبرة، مقياس إضاءة، بيرومتر",
            camera: "ASME V · VIII · B31.1 · B31.3 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PRO-INS-PT-001",
            network: "التصنيع، الاستغلال، بعد الإصلاح، دوري",
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "cnd-vt": {
          subName: "الفحص البصري (VT)",
          model: "الفحص البصري (VT)",
          badge: "نطاق CND · فئة فرعية VT · ALGERAC N° 2-095",
          condition: "هيئة معتمدة · ISO/IEC 17020:2012",
          price: "حسب العرض",
          summary: "الوصلات الملحومة للمعدات والمنشآت الصناعية.",
          specs: {
            screen: "CND — الفحص غير الإتلافي",
            chip: "مصباح، عدسة، مقياس لحام، ميزان حرارة IR، مقياس إضاءة",
            camera: "ASME V · VIII · B31.3 · API 1104 · API 650",
            battery: "ALGERAC N° 2-095",
            storage: "PVT.TECH.022",
            network: "المعدات والمنشآت الصناعية",
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
            warranty: "تقرير مطابق وقابل للتتبع ISO/IEC 17020:2012"
          }
        },
        "cnd-ut": {
          subName: "الموجات فوق الصوتية (UT)",
          model: "الفحص بالموجات فوق الصوتية (UT)",
          badge: "نطاق CND · فئة فرعية UT · ALGERAC N° 2-095",
          condition: "هيئة معتمدة · ISO/IEC 17020:2012",
          price: "حسب العرض",
          summary: "كشف العيوب في الوصلات الملحومة وقياس السماكة.",
          specs: {
            screen: "CND — الفحص غير الإتلافي",
            chip: "جهاز UT، مجسات، كتل مرجعية ومعايرة",
            camera: "ASME V · VIII · B31.1 · B31.3 · ASTM E164/E114/E587 · AWS D1.1 · API 1104",
            battery: "ALGERAC N° 2-095",
            storage: "PUT.TECH.021",
            network: "كشف العيوب وقياس السماكة",
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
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
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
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
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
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
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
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
            protection: "هيئة تفتيش معتمدة وفق ISO 17020",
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
  // Shared with field-updates.js so its lightbox locks scroll the same way (Lenis-aware).
  window.bectimSetScrollLocked = setScrollLocked;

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
    const previousSlide = $(".hero-slide.is-active");
    $$(".hero-slide").forEach((element, itemIndex) => {
      const active = itemIndex === heroIndex;
      element.classList.toggle("was-active", Boolean(animate && element === previousSlide && !active));
      element.classList.toggle("is-active", active);
      element.setAttribute("aria-hidden", String(!active));
    });
    $("#heroKicker").textContent = slide.kicker;
    const heroTitleEl = $("#heroTitle");
    if (slide.titleLogo) {
      heroTitleEl.removeAttribute("aria-label");
      heroTitleEl.classList.add("hero-title-has-logo");
      heroTitleEl.innerHTML = `<img class="hero-title-logo" src="${slide.titleLogo}" alt="${slide.titleLogoAlt || slide.title}">`;
    } else {
      heroTitleEl.classList.remove("hero-title-has-logo");
      heroTitleEl.setAttribute("aria-label", slide.title);
      heroTitleEl.innerHTML = String(slide.title).split(/\s+/).map(word =>
        `<span class="word-mask" aria-hidden="true"><span class="word">${escAttr(word)}</span></span>`
      ).join(" ");
    }
    const subtitleEl = $("#heroSubtitle");
    if (Array.isArray(slide.subtitle)) {
      subtitleEl.className = "hero-subtitle hero-bio";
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
      heroTransitionTimer = window.setTimeout(() => stage.classList.remove("is-transitioning"), 1300);
    }

    if (animate) animateHeroCopy();

    if (!$$(".modal-layer.is-open").length) {
      startHeroTimer();
    }
  }

  // Choreographed copy reveal: tags, masked title words (or logo wipe), then body and controls.
  function animateHeroCopy() {
    if (!hasGsap || reducedMotion) return;
    const gsap = window.gsap;
    const title = $("#heroTitle");
    const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
    timeline.fromTo(".hero-copy .hero-eyebrow, .hero-copy .hero-kicker",
      { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, overwrite: true }, 0);
    if (title.classList.contains("hero-title-has-logo")) {
      timeline.fromTo(title, { clipPath: "inset(0 100% 0 0)", opacity: 1 },
        { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "expo.out", clearProps: "clipPath", overwrite: true }, 0.08);
    } else {
      gsap.set(title, { opacity: 1, clearProps: "clipPath" });
      timeline.fromTo(title.querySelectorAll(".word"), { yPercent: 115 },
        { yPercent: 0, duration: 1.05, stagger: 0.075 }, 0.08);
    }
    timeline.fromTo(".hero-copy .hero-subtitle, .hero-copy .hero-cta-group, .hero-copy .hero-load-status",
      { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, overwrite: true }, 0.3);
    timeline.fromTo(".hero-mission-card", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, overwrite: true }, 0.45);
  }

  let heroRevealed = false;
  function revealHero() {
    if (heroRevealed) return;
    heroRevealed = true;
    document.documentElement.classList.add("is-ready");
    if (!hasGsap || reducedMotion) {
      if (hasGsap) window.gsap.set(".hero-copy > *, .hero-mission-card, .hero-bottom", { clearProps: "opacity,transform" });
      return;
    }
    animateHeroCopy();
    window.gsap.fromTo(".hero-bottom", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power3.out" });
    window.gsap.fromTo(".hero-frame .reg", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" });
    window.gsap.fromTo(".nav-pill", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity" });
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

  // ==========================================================
  // Portée Explorer — 3-step app: Overview → Spec sheet → Quote
  // ==========================================================
  const SCOPE_STEPS = ["overview", "specs", "quote"];
  let activeScopeStep = "overview";
  const hasFlip = Boolean(hasGsap && window.Flip);
  if (hasFlip) window.gsap.registerPlugin(window.Flip);

  // Legacy filter containers stay in the markup (WordPress templates may target them) but the
  // stepper now lives inside the explorer itself.
  function renderScopeFilters() {
    const catContainer = $("#scopeCategoryFilters");
    const subContainer = $("#scopeSubFilters");
    if (catContainer) catContainer.innerHTML = "";
    if (subContainer) subContainer.innerHTML = "";
  }

  function scopeCardsHtml(dict) {
    return SCOPE_CATEGORIES.map(rawCat => {
      const cat = getLocalizedCategory(rawCat);
      const catItems = PHONES.filter(item => item.category === cat.id);
      const isSelected = activeScopeCategory === cat.id;
      const countText = typeof dict.catalogue.servicesCount === "function"
        ? dict.catalogue.servicesCount(catItems.length)
        : `${catItems.length}`;
      const tagsHtml = catItems.map(rawPhone => {
        const localized = getLocalizedPhone(rawPhone);
        return `<span class="scope-card-tag"><b>${localized.subCode}</b> ${localized.subName || localized.model}</span>`;
      }).join("");
      return `
        <article class="scope-overview-card ${isSelected ? "is-selected" : ""}" data-flip-id="scope-${cat.id}" role="listitem">
          <button class="scope-card-hit" type="button" data-select-scope="${cat.id}" aria-pressed="${isSelected}" aria-label="${escAttr(cat.label)}"></button>
          <div class="scope-card-media">
            <img src="${cat.image}" alt="" loading="lazy">
            <span class="scope-card-count">${countText}</span>
          </div>
          <div class="scope-card-body">
            <span class="scope-card-kicker">${cat.num} · ${dict.catalogue.scopePrefix} ${cat.code}</span>
            <h3 class="scope-card-title">${cat.label}</h3>
            <p class="scope-card-desc">${cat.desc}</p>
            <div class="scope-card-tags">${tagsHtml}</div>
            <span class="scope-card-cta" aria-hidden="true">
              <span>${isSelected ? dict.catalogue.selectedScope : dict.catalogue.discoverScope}</span>
              <span class="scope-card-arrow dir-arrow">${isSelected ? "✓" : "→"}</span>
            </span>
          </div>
        </article>
      `;
    }).join("");
  }

  function stepperHtml(dict) {
    const labels = { overview: dict.explorer.stepOverview, specs: dict.explorer.stepSpecs, quote: dict.explorer.stepQuote };
    const currentIdx = SCOPE_STEPS.indexOf(activeScopeStep);
    return `
      <div class="explorer-stepper" role="tablist" aria-label="${dict.explorer.stepsAria}" style="--step:${currentIdx}">
        ${SCOPE_STEPS.map((step, index) => {
          const state = index < currentIdx ? "is-done" : index === currentIdx ? "is-active" : "";
          return `
            <button class="explorer-step ${state}" type="button" role="tab" data-scope-step="${step}"
              aria-selected="${index === currentIdx}" tabindex="${index === currentIdx ? "0" : "-1"}">
              <span class="explorer-step-num ltr-num">${index < currentIdx ? "✓" : `0${index + 1}`}</span>
              <span class="explorer-step-label">${labels[step]}</span>
            </button>
          `;
        }).join("")}
        <span class="explorer-step-rail" aria-hidden="true"><i></i></span>
      </div>
    `;
  }

  function explorerPanelHtml(dict, cat, catItems, phone, rawIndex) {
    const specLabels = dict.specLabels || SPEC_LABELS;
    const subTabsHtml = catItems.map(({ rawPhone }) => {
      const localized = getLocalizedPhone(rawPhone);
      const active = localized.id === phone.id;
      return `
        <button class="scope-detail-tab ${active ? "is-active" : ""}" type="button" data-select-sub="${localized.id}" aria-pressed="${active}">
          <span class="scope-sub-code ltr-num">${localized.subCode}</span>
          <span class="scope-sub-name">${localized.subName || localized.model}</span>
        </button>
      `;
    }).join("");

    if (activeScopeStep === "specs") {
      return `
        <div class="explorer-panel" data-panel="specs">
          <div class="scope-detail-tabs" role="group" aria-label="${dict.catalogue.subAria}">${subTabsHtml}</div>
          <article class="phone-section scope-focused-detail explorer-specs" data-phone-section="${phone.id}">
            <div class="spec-viewer" data-spec-viewer>
              <div class="spec-viewer-canvas">
                <img class="spec-viewer-image" src="${phone.image}" alt="${escAttr(phone.model)}" draggable="false">
              </div>
              <i class="reg reg-tl" aria-hidden="true"></i><i class="reg reg-tr" aria-hidden="true"></i>
              <i class="reg reg-bl" aria-hidden="true"></i><i class="reg reg-br" aria-hidden="true"></i>
              <span class="spec-viewer-tag ltr-num">${phone.subCode} · ${phone.specs.storage}</span>
              <div class="spec-viewer-hud">
                <span class="spec-viewer-hint">${dict.explorer.zoomHint}</span>
                <div class="spec-viewer-tools">
                  <button type="button" data-zoom="out" aria-label="${dict.explorer.zoomOut}">−</button>
                  <output class="spec-viewer-level ltr-num" aria-live="polite">100%</output>
                  <button type="button" data-zoom="in" aria-label="${dict.explorer.zoomIn}">+</button>
                  <button type="button" data-zoom="reset" aria-label="${dict.explorer.zoomReset}">↺</button>
                  <button type="button" data-open-phone="${rawIndex}" aria-label="${dict.explorer.expand} — ${escAttr(phone.model)}">⤢</button>
                </div>
              </div>
            </div>
            <div class="spec-sheet">
              <header class="spec-sheet-head">
                <img class="spec-sheet-seal" src="assets/logo/logo-dark.png" alt="BECTIM" width="46" height="46">
                <div class="spec-sheet-heading">
                  <p class="spec-sheet-kicker">${dict.explorer.sheetTitle} · <span class="ltr-num">${phone.subCode}</span></p>
                  <h3 class="spec-sheet-title">${phone.model}</h3>
                </div>
                <span class="spec-sheet-ref"><small>${dict.explorer.sheetRef}</small><b class="ltr-num">${phone.specs.storage}</b></span>
              </header>
              <p class="model-badge">${phone.badge}</p>
              <p class="phone-summary">${phone.summary}</p>
              <dl class="spec-summary">
                ${Object.entries(phone.specs).map(([key, value]) => `
                  <div><dt>${specLabels[key] || SPEC_LABELS[key] || key}</dt><dd>${value}</dd></div>
                `).join("")}
              </dl>
              <footer class="spec-sheet-foot">
                <span>${dict.explorer.sheetFooter}</span>
                <span class="phone-price">${phone.price}</span>
              </footer>
              <div class="explorer-actions">
                <button class="button button-dark" type="button" data-scope-step="quote">${dict.explorer.quoteCta} <span class="dir-arrow" aria-hidden="true">→</span></button>
                <button class="button button-outline" type="button" data-open-phone="${rawIndex}">${dict.catalogue.fullSheet} <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    if (activeScopeStep === "quote") {
      const serviceOptionsHtml = catItems.map(({ rawPhone }) => {
        const localized = getLocalizedPhone(rawPhone);
        return `<option value="${localized.id}" ${localized.id === phone.id ? "selected" : ""}>${cat.code} — ${localized.model}</option>`;
      }).join("");
      return `
        <div class="explorer-panel" data-panel="quote">
          <div class="explorer-quote">
            <aside class="explorer-quote-summary">
              <p class="explorer-label">${dict.explorer.selection}</p>
              <figure class="explorer-quote-media"><img src="${phone.image}" alt=""></figure>
              <p class="scope-category-kicker">${cat.num} · ${dict.catalogue.scopePrefix} ${cat.code}</p>
              <h4 class="explorer-quote-title">${phone.model}</h4>
              <p class="explorer-quote-ref ltr-num">${phone.specs.storage} · ALGERAC N° 2-095</p>
              <button class="explorer-back" type="button" data-scope-step="specs"><span class="dir-arrow" aria-hidden="true">←</span> ${dict.explorer.back}</button>
            </aside>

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
                  <input id="inqCompany" name="company" type="text" value="${escAttr(inquiryDraft.company)}" placeholder="${dict.catalogue.formCompanyPh}" required autocomplete="organization">
                </div>
                <div class="form-field">
                  <label for="inqPhone">${dict.catalogue.formPhoneLabel}</label>
                  <input id="inqPhone" name="phone" type="tel" value="${escAttr(inquiryDraft.phone)}" placeholder="${dict.catalogue.formPhonePh}" required autocomplete="tel">
                </div>
                <div class="form-field">
                  <label for="inqEmail">${dict.catalogue.formEmailLabel}</label>
                  <input id="inqEmail" name="email" type="email" value="${escAttr(inquiryDraft.email)}" placeholder="${dict.catalogue.formEmailPh}" autocomplete="email">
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
          </div>
        </div>
      `;
    }

    return `
      <div class="explorer-panel" data-panel="overview">
        <div class="explorer-overview">
          <figure class="explorer-hero-media">
            <img src="${cat.image}" alt="${escAttr(cat.label)}">
            <figcaption class="ltr-num">${cat.num} · ${cat.code} · ALGERAC N° 2-095</figcaption>
          </figure>
          <div class="explorer-overview-copy">
            <p class="scope-category-kicker">${cat.num} · ${dict.catalogue.scopePrefix} ${cat.code}</p>
            <h3 class="scope-category-title">${cat.label}</h3>
            <p class="scope-category-desc">${cat.desc}</p>
            <p class="explorer-label">${dict.explorer.services}</p>
            <div class="scope-detail-tabs explorer-services" role="group" aria-label="${dict.catalogue.subAria}">${subTabsHtml}</div>
            <div class="explorer-actions">
              <button class="button button-dark" type="button" data-scope-step="specs">${dict.explorer.specsCta} <span class="dir-arrow" aria-hidden="true">→</span></button>
              <button class="button button-outline" type="button" data-scope-step="quote">${dict.explorer.quoteCta}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Remembers which control had focus so a re-render does not drop keyboard users.
  function captureExplorerFocus(root) {
    const el = document.activeElement;
    if (!el || !root.contains(el)) return null;
    if (el.id) return `#${el.id}`;
    for (const key of ["scopeStep", "selectSub", "selectScope", "zoom"]) {
      if (el.dataset && el.dataset[key]) {
        const attr = key.replace(/[A-Z]/g, char => `-${char.toLowerCase()}`);
        return `[data-${attr}="${el.dataset[key]}"]`;
      }
    }
    return ".explorer-step.is-active";
  }

  // transition: "none" | "scope" (layout morph) | "step-forward" | "step-back" | "sub"
  function renderShowcase(transition = "none") {
    if (typeof transition !== "string") transition = "none";
    const dict = getDict();
    const showcase = $("#phoneShowcase");
    if (!showcase) return;

    // Only kill the triggers that belong to the explorer: other sections keep their scroll animations.
    if (hasGsap) {
      window.ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger && trigger.trigger !== showcase && showcase.contains(trigger.trigger)) trigger.kill();
      });
    }

    renderScopeFilters();

    const animated = hasGsap && !reducedMotion && transition !== "none";
    const focusSelector = captureExplorerFocus(showcase);
    const flipState = animated && hasFlip && transition === "scope"
      ? window.Flip.getState(showcase.querySelectorAll("[data-flip-id]"))
      : null;
    const previousStage = showcase.querySelector(".explorer-stage");
    const previousStageHeight = previousStage ? previousStage.offsetHeight : 0;

    let workspaceHtml = `
      <div class="scope-empty-prompt" data-flip-id="explorer-prompt">
        <span class="scope-empty-mark" aria-hidden="true"></span>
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
          workspaceHtml = `
            <section id="scopeDetailWorkspace" class="scope-detail-workspace explorer-main" data-flip-id="explorer-workspace" aria-labelledby="activeScopeHeading">
              <header class="scope-workspace-header">
                <p id="activeScopeHeading" class="explorer-current"><span class="ltr-num">${cat.num}</span> ${cat.label}</p>
                <button class="scope-close-btn" type="button" data-reset-scope="true">
                  <span class="dir-arrow" aria-hidden="true">←</span> <span>${dict.catalogue.closeScope}</span>
                </button>
              </header>
              ${stepperHtml(dict)}
              <div class="explorer-stage">
                ${explorerPanelHtml(dict, cat, catItems, phone, activeEntry.rawIndex)}
              </div>
            </section>
          `;
        }
      }
    }

    showcase.innerHTML = `
      <div class="explorer ${activeScopeCategory ? "is-active" : "is-idle"}" data-step="${activeScopeStep}">
        <div class="scope-overview-grid explorer-rail" role="list" aria-label="${dict.explorer.chooseTitle}">
          ${scopeCardsHtml(dict)}
        </div>
        ${workspaceHtml}
      </div>
    `;

    initProductMotion(false);

    if (focusSelector) {
      const nextFocus = showcase.querySelector(focusSelector) || showcase.querySelector(".explorer-step.is-active");
      if (nextFocus) nextFocus.focus({ preventScroll: true });
    }

    if (!animated) {
      if (hasGsap) window.ScrollTrigger.refresh();
      return;
    }

    const gsap = window.gsap;
    if (flipState) {
      window.Flip.from(flipState, {
        duration: 0.85,
        ease: "power3.inOut",
        absolute: true,
        prune: true,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.3, ease: "power3.out", clearProps: "transform" }),
        onLeave: elements => gsap.to(elements, { opacity: 0, duration: 0.2 })
      });
    } else {
      const stage = showcase.querySelector(".explorer-stage");
      const panel = stage && stage.querySelector(".explorer-panel");
      if (stage && previousStageHeight) {
        const nextHeight = stage.offsetHeight;
        gsap.fromTo(stage, { height: previousStageHeight }, { height: nextHeight, duration: 0.6, ease: "power3.inOut", clearProps: "height,overflow", overflow: "hidden" });
      }
      if (panel && transition === "sub") {
        gsap.fromTo(panel.querySelectorAll(".spec-viewer, .spec-sheet > *, .explorer-overview > *, .explorer-quote > *"),
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.035, ease: "power3.out", clearProps: "transform,opacity" });
      } else if (panel) {
        const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
        const direction = (transition === "step-back" ? -1 : 1) * rtl;
        gsap.fromTo(panel, { opacity: 0, x: 48 * direction }, { opacity: 1, x: 0, duration: 0.65, ease: "power3.out", clearProps: "transform,opacity" });
      }
    }
    gsap.delayedCall(0.95, () => window.ScrollTrigger.refresh());
  }

  function scrollToExplorer(force = false) {
    const target = $("#scopeDetailWorkspace") || $("#phoneShowcase");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (!force && rect.top > 60 && rect.top < window.innerHeight * 0.45) return;
    const top = rect.top + window.scrollY - 104;
    if (lenis) lenis.scrollTo(top, { duration: 0.9 });
    else window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  }

  function applyScopeFilter(category, sub = null, shouldScroll = false) {
    const previousCategory = activeScopeCategory;
    activeScopeCategory = category;
    if (category) {
      const catItems = PHONES.filter(item => item.category === category);
      activeScopeSub = sub && catItems.some(item => item.id === sub)
        ? sub
        : (catItems[0] ? catItems[0].id : null);
      if (category !== previousCategory) activeScopeStep = "overview";
    } else {
      activeScopeSub = null;
      activeScopeStep = "overview";
    }

    renderShowcase(category !== previousCategory ? "scope" : "sub");
    if (shouldScroll && activeScopeCategory) {
      window.setTimeout(() => scrollToExplorer(), reducedMotion ? 0 : 350);
    }
  }

  function setScopeStep(step) {
    if (!activeScopeCategory || !SCOPE_STEPS.includes(step) || step === activeScopeStep) return;
    const forward = SCOPE_STEPS.indexOf(step) > SCOPE_STEPS.indexOf(activeScopeStep);
    activeScopeStep = step;
    renderShowcase(forward ? "step-forward" : "step-back");
    const workspace = $("#scopeDetailWorkspace");
    if (workspace && workspace.getBoundingClientRect().top < 64) scrollToExplorer(true);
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

      const stepBtn = event.target.closest("[data-scope-step]");
      if (stepBtn) {
        setScopeStep(stepBtn.dataset.scopeStep);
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
          if (activeScopeStep !== "overview") setScopeStep("overview");
          scrollToExplorer();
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

    // Arrow keys move between the stepper tabs (mirrored in RTL).
    showcase.addEventListener("keydown", event => {
      const tab = event.target.closest(".explorer-step");
      if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const rtl = document.documentElement.dir === "rtl";
      let index = SCOPE_STEPS.indexOf(activeScopeStep);
      if (event.key === "Home") index = 0;
      else if (event.key === "End") index = SCOPE_STEPS.length - 1;
      else index += (event.key === "ArrowRight") !== rtl ? 1 : -1;
      setScopeStep(SCOPE_STEPS[Math.max(0, Math.min(SCOPE_STEPS.length - 1, index))]);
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

  // Zoomable photo viewer in the spec step: click / buttons / ctrl+wheel / pinch, drag to pan.
  function initSpecViewers(root = document) {
    root.querySelectorAll("[data-spec-viewer]").forEach(viewer => {
      const canvas = viewer.querySelector(".spec-viewer-canvas");
      const image = viewer.querySelector(".spec-viewer-image");
      const level = viewer.querySelector(".spec-viewer-level");
      if (!canvas || !image) return;
      const MIN = 1;
      const MAX = 4;
      const state = { scale: 1, x: 0, y: 0 };
      const pointers = new Map();
      let drag = null;
      let pinch = null;
      let moved = false;
      const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

      const apply = (smooth = true) => {
        const maxX = ((state.scale - 1) * canvas.clientWidth) / 2;
        const maxY = ((state.scale - 1) * canvas.clientHeight) / 2;
        state.x = clamp(state.x, -maxX, maxX);
        state.y = clamp(state.y, -maxY, maxY);
        image.style.transition = smooth && !reducedMotion ? "transform .5s var(--ease-out)" : "none";
        image.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;
        viewer.classList.toggle("is-zoomed", state.scale > 1.01);
        if (level) level.textContent = `${Math.round(state.scale * 100)}%`;
      };

      const localPoint = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
      };

      const zoomTo = (scale, cx = 0, cy = 0, smooth = true) => {
        const next = clamp(scale, MIN, MAX);
        const ratio = next / state.scale;
        state.x = cx - (cx - state.x) * ratio;
        state.y = cy - (cy - state.y) * ratio;
        state.scale = next;
        if (next === MIN) {
          state.x = 0;
          state.y = 0;
        }
        apply(smooth);
      };

      viewer.addEventListener("click", event => {
        const tool = event.target.closest("[data-zoom]");
        if (!tool) return;
        if (tool.dataset.zoom === "in") zoomTo(state.scale * 1.5);
        else if (tool.dataset.zoom === "out") zoomTo(state.scale / 1.5);
        else zoomTo(1);
      });

      canvas.addEventListener("click", event => {
        if (moved) return;
        const point = localPoint(event.clientX, event.clientY);
        if (state.scale > 1.01) zoomTo(1);
        else zoomTo(2.25, point.x, point.y);
      });

      canvas.addEventListener("wheel", event => {
        if (!event.ctrlKey && !event.metaKey) return;
        event.preventDefault();
        const point = localPoint(event.clientX, event.clientY);
        zoomTo(state.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12), point.x, point.y, false);
      }, { passive: false });

      canvas.addEventListener("pointerdown", event => {
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        moved = false;
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), scale: state.scale };
          drag = null;
        } else if (state.scale > 1.01) {
          drag = { x: event.clientX, y: event.clientY, startX: state.x, startY: state.y };
          canvas.setPointerCapture(event.pointerId);
        }
      });

      canvas.addEventListener("pointermove", event => {
        if (!pointers.has(event.pointerId)) return;
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        if (pinch && pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          const mid = localPoint((a.x + b.x) / 2, (a.y + b.y) / 2);
          zoomTo(pinch.scale * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.distance), mid.x, mid.y, false);
          moved = true;
          return;
        }
        if (!drag) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        state.x = drag.startX + dx;
        state.y = drag.startY + dy;
        apply(false);
      });

      const endPointer = event => {
        pointers.delete(event.pointerId);
        if (pointers.size < 2) pinch = null;
        if (!pointers.size) drag = null;
      };
      canvas.addEventListener("pointerup", endPointer);
      canvas.addEventListener("pointercancel", endPointer);

      apply(false);
    });
  }

  // Sector glyphs replace the generic badge image inside each standards card.
  const SECTOR_GLYPHS = {
    energy: '<path d="M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 9 7 12 3Z"/><path d="M12 11c1.2 1.6 2.4 2.6 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1.6 1.2-2.6 2.4-4.2Z"/>',
    industry: '<path d="M3 20h18"/><path d="M5 20V9l5 3V9l5 3V5h4v15"/><path d="M8 16h2M13 16h2"/>',
    logistics: '<path d="M4 5h16"/><path d="M14 5v5"/><path d="M14 10a2.5 2.5 0 1 1-2.2 3.7"/><path d="M6 5l-2 15M6 5l4 15"/>',
    trade: '<path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16Z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5v8"/>'
  };

  function applyPartnerVisibility(sector) {
    $$("#partnerGrid .partner-tile").forEach(tile => {
      tile.hidden = !(sector === "all" || tile.dataset.sector === sector);
    });
  }

  function renderPartnerGrid(sector = activePartnerSector) {
    activePartnerSector = sector;
    const dict = getDict();
    const grid = $("#partnerGrid");
    if (!grid) return;
    grid.innerHTML = PARTNERS.map((partner, index) => {
      const [method, ...refs] = partner.name.split(" · ");
      return `
        <article class="partner-tile" data-sector="${partner.sector}" data-flip-id="partner-${index}">
          <div class="partner-tile-top">
            <span class="partner-logo-frame" aria-hidden="true">
              <svg class="partner-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${SECTOR_GLYPHS[partner.sector] || SECTOR_GLYPHS.industry}</svg>
            </span>
            <span class="partner-index ltr-num">${String(index + 1).padStart(2, "0")}</span>
          </div>
          <h3 class="partner-name">${method}</h3>
          ${refs.length ? `<p class="partner-refs ltr-num">${refs.join(" · ")}</p>` : ""}
          <p class="partner-sector-tag">${dict.sectorLabels[partner.sector] || partner.label}</p>
        </article>
      `;
    }).join("");
    applyPartnerVisibility(sector);
  }

  function initPartnerFilters() {
    $("#partnerFilters").addEventListener("click", event => {
      const selected = event.target.closest("[data-sector]");
      if (!selected || selected.dataset.sector === activePartnerSector) return;

      $$(".partner-filter").forEach(button => {
        const active = button === selected;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      activePartnerSector = selected.dataset.sector;
      const tiles = $$("#partnerGrid .partner-tile");
      if (hasFlip && !reducedMotion) {
        const gsap = window.gsap;
        const state = window.Flip.getState(tiles);
        applyPartnerVisibility(activePartnerSector);
        window.Flip.from(state, {
          duration: 0.7,
          ease: "power3.inOut",
          absolute: true,
          stagger: 0.015,
          onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.9, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, delay: 0.15, stagger: 0.04, ease: "power3.out" }),
          onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.9, duration: 0.3, ease: "power2.in" }),
          onComplete: () => window.ScrollTrigger.refresh()
        });
      } else {
        applyPartnerVisibility(activePartnerSector);
      }
    });
    renderPartnerGrid();
  }

  // Binds the interactive pieces of the freshly rendered explorer.
  function initProductMotion() {
    initSpecViewers($("#phoneShowcase") || document);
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
          <li><strong>Activity:</strong> Technical expertise, inspection &amp; testing (ISO 17020 accredited inspection body).</li>
          <li><strong>Accreditation:</strong> ALGERAC N° 2-095 · ISO/IEC 17020:2012.</li>
          <li><strong>Headquarters:</strong> Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers.</li>
          <li><strong>Email address:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a class="ltr-num" href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a></li>
          <li><strong>Phone:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · Mobile: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
      </section>

      <section class="legal-article">
        <h3><span>02</span> ALGERAC Accreditation Scope</h3>
        <p>BECTIM is an ISO 17020 accredited inspection body accredited by ALGERAC (Inspection Department, ISO/IEC 17020:2012). ALGERAC is signatory to the EA-MLA and ILAC-MRA mutual recognition agreements.</p>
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
          <li><strong>النشاط:</strong> الخبرة التقنية والتفتيش والمراقبة (هيئة تفتيش معتمدة وفق ISO 17020).</li>
          <li><strong>الاعتماد:</strong> ALGERAC N° 2-095 · ISO/IEC 17020:2012.</li>
          <li><strong>المقر الاجتماعي:</strong> شارع أحمد عساس، فيلا رقم 06، الحراش، الجزائر.</li>
          <li><strong>البريد الإلكتروني:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> · <a class="ltr-num" href="mailto:bectim_expertise@yahoo.fr">bectim_expertise@yahoo.fr</a></li>
          <li><strong>الهاتف:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · النقال: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
      </section>

      <section class="legal-article">
        <h3><span>02</span> نطاق اعتماد ALGERAC</h3>
        <p>BECTIM هيئة تفتيش معتمدة وفق ISO 17020 من طرف ALGERAC (قسم التفتيش، ISO/IEC 17020:2012)، وALGERAC موقّعة على اتفاقيات EA-MLA و ILAC-MRA.</p>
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
    document.documentElement.classList.toggle("menu-open", open);
    if (open) $("#siteHeader").classList.remove("is-hidden");
    if (lenis) {
      if (open) lenis.stop();
      else if (!$$(".modal-layer.is-open").length) lenis.start();
    }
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
    revealHero();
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
          revealHero();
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

    heroRevealed = false;
    if (reducedMotion) {
      curtain.classList.add("is-hidden");
      curtain.setAttribute("aria-hidden", "true");
      revealHero();
      return;
    }

    if (lenis) lenis.stop();
    curtain.dataset.finishing = "false";
    curtain.classList.remove("is-hidden", "is-wiping", "use-css");
    curtain.setAttribute("aria-hidden", "false");
    if (hasGsap) {
      window.gsap.set(curtain, { clearProps: "opacity,scale,transform" });
      window.gsap.set(".intro-glow, .intro-streak, #tv-logo-wrap, #tv-sub, .intro-panel, .intro-ring, .intro-ring-arc, .intro-copy, .intro-caption, .intro-skip", { clearProps: "all" });
      window.gsap.set(".hero-copy > *, .hero-mission-card, .hero-bottom", { opacity: 0 });
    }
    void curtain.offsetWidth;
    curtain.classList.add("is-playing");

    if (hasGsap) {
      // Calibration ring draws, the wordmark is scanned in, then the obsidian panels split open.
      introTimeline = window.gsap.timeline({ onComplete: completeIntro })
        .fromTo(".intro-ring", { rotate: -90, scale: 0.86, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" }, 0)
        .fromTo(".intro-ring-arc", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, 0)
        .fromTo(".intro-glow", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 0.85, duration: 1.3, ease: "power3.out" }, 0.15)
        .fromTo("#tv-logo-wrap", { clipPath: "inset(0 100% 0 0)", opacity: 1 }, { clipPath: "inset(0 0% 0 0)", duration: 1.05, ease: "expo.inOut" }, 0.35)
        .fromTo(".intro-streak", { xPercent: 0, opacity: 1 }, { xPercent: 100, duration: 1.05, ease: "expo.inOut" }, 0.35)
        .to(".intro-streak", { opacity: 0, duration: 0.25 }, 1.35)
        .fromTo("#tv-sub", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }, 1.0)
        .to(".intro-caption, .intro-skip", { opacity: 0, duration: 0.3 }, 1.9)
        .to(".intro-copy", { scale: 0.94, opacity: 0, duration: 0.55, ease: "power2.in" }, 1.95)
        .to(".intro-glow", { opacity: 0, duration: 0.5 }, 1.95)
        .to(".intro-panel-top", { yPercent: -100, duration: 0.95, ease: "power4.inOut" }, 2.25)
        .to(".intro-panel-bottom", { yPercent: 100, duration: 0.95, ease: "power4.inOut" }, 2.25)
        .call(revealHero, null, 2.6);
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
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      header.classList.toggle("is-scrolled", y > 24);
      header.classList.remove("is-hidden");
      header.style.setProperty("--scroll-progress", (y / max).toFixed(4));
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
    ["#navLinkedin", "#mobileLinkedin", "#contactLinkedin", "#footerLinkedin"].forEach(selector => {
      const el = $(selector);
      if (el) el.href = STORE.linkedinUrl;
    });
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

  // ==========================================================
  // Motion design & micro-interactions (GSAP + ScrollTrigger)
  // Everything here is progressive: without GSAP, a coarse pointer or with
  // prefers-reduced-motion the page stays fully usable and static.
  // ==========================================================
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Sliding underline under the nav: follows hover/focus, rests on the section in view.
  function initNavIndicator() {
    const nav = $(".nav-links");
    const indicator = $(".nav-indicator");
    if (!nav || !indicator) return;
    const links = $$(".nav-links a[href^='#']");
    const sections = links
      .map(link => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);
    let activeLink = null;

    const moveTo = element => {
      if (!element) {
        indicator.style.opacity = "0";
        return;
      }
      const navBox = nav.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      indicator.style.opacity = "1";
      indicator.style.width = `${box.width}px`;
      indicator.style.transform = `translate3d(${box.left - navBox.left}px, 0, 0)`;
    };

    const setActive = id => {
      activeLink = id ? links.find(link => link.getAttribute("href") === `#${id}`) || null : null;
      links.forEach(link => {
        if (link === activeLink) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      if (!nav.matches(":hover")) moveTo(activeLink);
    };

    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting));
      const current = sections.find(section => visible.get(section.id));
      if (current) setActive(current.id);
      else if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    }, { rootMargin: "-42% 0px -52% 0px" });
    sections.forEach(section => observer.observe(section));

    nav.addEventListener("pointerover", event => {
      const target = event.target.closest("a, button");
      if (target && nav.contains(target)) moveTo(target);
    });
    nav.addEventListener("pointerleave", () => moveTo(activeLink));
    nav.addEventListener("focusin", event => moveTo(event.target.closest("a, button")));
    nav.addEventListener("focusout", () => moveTo(activeLink));
    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(() => moveTo(activeLink));
      [nav, ...links].forEach(element => resizeObserver.observe(element));
    }
  }

  // Sliding highlight behind the active sector filter.
  function initFilterThumb() {
    const wrap = $("#partnerFilters");
    if (!wrap) return;
    const thumb = document.createElement("span");
    thumb.className = "filter-thumb";
    thumb.setAttribute("aria-hidden", "true");
    wrap.prepend(thumb);
    const sync = () => {
      const active = wrap.querySelector(".partner-filter.is-active");
      if (!active) return;
      thumb.style.width = `${active.offsetWidth}px`;
      thumb.style.height = `${active.offsetHeight}px`;
      thumb.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
    };
    sync();
    wrap.addEventListener("click", () => window.requestAnimationFrame(sync));
    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(sync);
      [wrap, ...$$(".partner-filter", wrap)].forEach(element => resizeObserver.observe(element));
    }
    window.requestAnimationFrame(() => wrap.classList.add("is-ready"));
  }

  // Magnetic CTAs: the button leans toward the pointer and springs back.
  function initMagnetic() {
    if (!finePointer || reducedMotion || !hasGsap) return;
    const gsap = window.gsap;
    $$(".nav-cta, .hero-cta, .hero-about-btn, .hero-controls button, .accessories-cta, .become-partner-cta, .become-partner-secondary, .contact-whatsapp, .contact-email-btn, .map-directions, .lang-switch, [data-magnetic]").forEach(element => {
      const xTo = gsap.quickTo(element, "x", { duration: 0.55, ease: "power3.out" });
      const yTo = gsap.quickTo(element, "y", { duration: 0.55, ease: "power3.out" });
      const pull = element.classList.contains("lang-switch") ? 0.12 : 0.28;
      element.addEventListener("pointermove", event => {
        const rect = element.getBoundingClientRect();
        xTo((event.clientX - (rect.left + rect.width / 2)) * pull);
        yTo((event.clientY - (rect.top + rect.height / 2)) * pull * 1.2);
      });
      element.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // Restrained 3D tilt + specular glare on the equipment bento cards.
  function initTiltCards() {
    if (!finePointer || reducedMotion || !hasGsap) return;
    const gsap = window.gsap;
    $$("[data-tilt-card]").forEach(card => {
      gsap.set(card, { transformPerspective: 1000 });
      const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.7, ease: "power3.out" });
      const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.7, ease: "power3.out" });
      const max = card.classList.contains("bento-card--feature") ? 4 : 7;
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        rotateY((px - 0.5) * max * 2);
        rotateX((0.5 - py) * max * 2);
        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        rotateX(0);
        rotateY(0);
      });
    });
  }

  function initScrollReveals() {
    if (!hasGsap || reducedMotion) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // Section headings: eyebrow + copy rise, the h2 is unmasked from below.
    $$(".section-heading, .accessories-heading, .partners-heading, .contact-heading, .become-partner-copy, .accred-copy").forEach(head => {
      const trigger = { trigger: head, start: "top 86%", once: true };
      const title = head.querySelector("h2");
      if (title) {
        gsap.fromTo(title, { clipPath: "inset(0 0 100% 0)", y: 34 },
          { clipPath: "inset(0 0 -12% 0)", y: 0, duration: 1.1, ease: "expo.out", clearProps: "clipPath,transform", scrollTrigger: trigger });
      }
      const rest = head.querySelectorAll(".eyebrow, :scope > p:not(.eyebrow), :scope > div > p, .become-partner-actions, .store-status");
      if (rest.length) {
        gsap.fromTo(rest, { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: trigger });
      }
    });

    // Grouped elements enter in staggered batches.
    const batch = (selector, from = { y: 44, opacity: 0 }) => {
      const elements = $$(selector);
      if (!elements.length) return;
      gsap.set(elements, from);
      ScrollTrigger.batch(elements, {
        start: "top 96%",
        once: true,
        onEnter: group => gsap.to(group, { y: 0, x: 0, opacity: 1, scale: 1, duration: 0.95, stagger: 0.09, ease: "power3.out", overwrite: "auto" })
      });
    };
    batch(".trust-item", { y: 24, opacity: 0 });
    batch(".service-item");
    batch(".bento-card", { y: 60, opacity: 0 });
    batch(".partner-pillar");
    batch(".contact-card, .contact-cta-stack", { y: 30, opacity: 0 });
    batch(".service-sav", { y: 30, opacity: 0 });

    ["#phoneShowcase", "#partnerFilters", "#partnerGrid", ".accessories-cta-wrap"].forEach(selector => {
      const element = $(selector);
      if (!element) return;
      gsap.fromTo(element, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: element, start: "top 90%", once: true } });
    });

    // Editorial image reveal masks.
    $$(".bento-card .accessory-image, .contact-map").forEach(element => {
      const isMap = element.classList.contains("contact-map");
      gsap.fromTo(element,
        isMap ? { clipPath: "inset(10% 10% 10% 10%)" } : { scale: 1.35 },
        isMap
          ? { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", clearProps: "clipPath", scrollTrigger: { trigger: element, start: "top 85%", once: true } }
          : { scale: 1.06, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: element, start: "top 92%", once: true } });
    });

    // Hero depth: background drifts slower than the copy while scrolling out.
    gsap.to(".hero-slides", { yPercent: 12, ease: "none", scrollTrigger: { trigger: "#accueil", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-copy, .hero-mission-card", { y: -70, ease: "none", scrollTrigger: { trigger: "#accueil", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-seal-watermark", { rotation: 90, ease: "none", scrollTrigger: { trigger: "#accueil", start: "top top", end: "bottom top", scrub: true } });

    // Accreditation seal: rings draw in, text ring turns with scroll.
    const seal = $(".accred-seal");
    if (seal) {
      gsap.fromTo(seal, { scale: 0.82, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: seal, start: "top 85%", once: true } });
      gsap.fromTo(".seal-guilloche use", { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.04, ease: "power2.out", scrollTrigger: { trigger: seal, start: "top 85%", once: true } });
      gsap.to(".seal-text-ring", { rotation: 140, svgOrigin: "200 200", ease: "none", scrollTrigger: { trigger: ".accreditation", start: "top bottom", end: "bottom top", scrub: 1.2 } });
    }

    gsap.fromTo(".footer-watermark", { yPercent: 30 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".site-footer", start: "top bottom", end: "bottom bottom", scrub: true } });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }

  function initMotionDesign() {
    $$(".mobile-menu-links > *, .mobile-menu-socials, .mobile-menu-cta-group").forEach((element, index) => {
      element.style.setProperty("--i", index);
    });
    initNavIndicator();
    initFilterThumb();
    initMagnetic();
    initTiltCards();
    initScrollReveals();
  }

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
  initMotionDesign();
  playIntro();
})();
