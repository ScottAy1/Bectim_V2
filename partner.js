// ==========================================================
// BECTIM — Intervention & Quote Request Page
// Handles FR / EN / AR translations, sticky navbar, and
// direct-to-email partner request formatting & dispatch.
// ==========================================================
(() => {
  const STORE = {
    name: "BECTIM",
    commercialEmail: "bectim_expertise@bectim.com",
    whatsapp: "213555012673"
  };

  const TRANSLATIONS = {
    fr: {
      meta: {
        title: "Demande d'intervention / Devis — BECTIM",
        description: "Demandez une intervention d'inspection ou un devis auprès de BECTIM, organisme d'inspection accrédité ALGERAC N° 2-095."
      },
      nav: {
        aria: "Navigation principale",
        langAria: "Choisir la langue",
        home: "Accueil",
        catalogue: "Catalogue",
        accessories: "Accessoires",
        partners: "Partenaires",
        about: "À propos de nous",
        becomePartner: "Devenir partenaire",
        contact: "Contact",
        email: "E-mail",
        emailDirect: "Envoyer un e-mail",
        whatsapp: "WhatsApp",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu"
      },
      hero: {
        back: "Retour au site",
        eyebrow: "DEMANDE D'INTERVENTION · BECTIM",
        title: "Demandez une intervention ou un devis.",
        desc: 'Remplissez ce formulaire avec vos coordonnées et le type d’inspection souhaité. Votre demande est transmise directement par e-mail à notre équipe (<span class="ltr-num">bectim_expertise@bectim.com</span>).'
      },
      aside: {
        eyebrow: "POURQUOI BECTIM",
        title: "Organisme accrédité ALGERAC N° 2-095.",
        b1: "Accrédité ISO/IEC 17020:2012 (Type A — tierce partie indépendante)",
        b2: "Inspecteurs qualifiés aux méthodes PT, VT, UT et appareils de levage (APL)",
        b3: "Agréage des produits manufacturés et agroalimentaires",
        b4: "Déploiement rapide sur site et rapports traçables & conformes",
        directLabel: "Contact direct",
        note: "Tél : 020 43 45 11 · Mobile : 0555 01 26 73 · Rue Ahmed Assas, Villa N° 06, El Harrach, Alger."
      },
      form: {
        title: "Demande de partenariat",
        subtitle: "Les champs marqués d’un * sont obligatoires.",
        fullName: "Nom complet",
        fullNamePh: "Ex. Jean Dupont",
        companyName: "Nom de l’entreprise",
        companyNamePh: "Ex. Example Company LLC",
        jobTitle: "Fonction / Poste",
        jobTitlePh: "Ex. Gérant, Responsable achats",
        phone: "Numéro de téléphone",
        phonePh: "Ex. 0555 01 26 73",
        email: "Adresse e-mail",
        emailPh: "bectim_expertise@bectim.com",
        wilaya: "Région / Ville",
        wilayaPh: "Ex. Ville, Région...",
        address: "Adresse complète",
        addressPh: "Rue, ville, code postal",
        activity: "Type d’activité",
        activityPlaceholder: "Sélectionnez un secteur",
        actReseller: "Revendeur / Boutique spécialisée",
        actDistributor: "Grossiste / Distributeur régional",
        actCorporate: "Entreprise / Équipement B2B",
        actTelecom: "Télécoms & Technologies",
        actIndustry: "Énergie & Industrie",
        actOther: "Autre secteur",
        needs: "Produits & volumes souhaités",
        needsPh: "Ex. Produits du catalogue, accessoires, quantité mensuelle estimée...",
        message: "Message / Détails complémentaires",
        messagePh: "Présentez votre activité et vos besoins commerciaux...",
        submit: "Envoyer la demande par e-mail",
        hint: "Destination : bectim_expertise@bectim.com",
        acceptCgv: 'J’ai pris connaissance et j’accepte les <a href="conditions-generales.html" target="_blank" rel="noopener noreferrer">Conditions Générales d’Utilisation</a> de BECTIM. *',
        errRequired: "Veuillez remplir tous les champs obligatoires marqués d’un *.",
        errEmail: "Veuillez saisir une adresse e-mail valide.",
        errAcceptCgv: "Veuillez accepter les Conditions Générales d’Utilisation et de Vente (CGU/CGV) avant d’envoyer votre demande."
      },
      footer: {
        cgv: "CGU / CGV"
      },
      result: {
        eyebrow: "DEMANDE PRÊTE À L’ENVOI",
        title: "Votre e-mail de partenariat a été préparé.",
        desc: 'Si votre application de messagerie ne s’est pas ouverte automatiquement, utilisez l’une des options ci-dessous pour envoyer votre dossier directement à <strong class="ltr-num">bectim_expertise@bectim.com</strong> :',
        openMail: "Ouvrir mon application e-mail",
        openGmail: "Ouvrir dans Gmail",
        copy: "Copier le récapitulatif",
        copied: "Récapitulatif copié ✓",
        whatsapp: "Envoyer aussi sur WhatsApp"
      },
      mailTemplate: {
        subject: company => `Demande de partenariat B2B — ${company}`,
        intro: `Bonjour ${STORE.name},\n\nVoici ma demande pour devenir partenaire commercial :`,
        labels: {
          fullName: "Nom complet",
          companyName: "Entreprise",
          jobTitle: "Fonction",
          phone: "Téléphone",
          email: "E-mail",
          wilaya: "Région / Ville",
          address: "Adresse",
          activity: "Type d'activité",
          needs: "Produits & volumes",
          message: "Message"
        },
        quickMailSubject: `Demande de partenariat B2B — ${STORE.name}`,
        quickMailBody: `Bonjour ${STORE.name},\n\nJe souhaite devenir partenaire commercial.\n\nCordialement,`,
        quickWhatsApp: `Bonjour ${STORE.name}, je souhaite devenir partenaire commercial.`
      }
    },
    en: {
      meta: {
        title: "Request an Intervention / Quote — BECTIM",
        description: "Request an inspection intervention or quote from BECTIM, ALGERAC N° 2-095 accredited inspection body."
      },
      nav: {
        aria: "Main navigation",
        langAria: "Choose language",
        home: "Home",
        catalogue: "Catalogue",
        accessories: "Accessories",
        partners: "Partners",
        about: "About us",
        becomePartner: "Become a partner",
        contact: "Contact",
        email: "Email",
        emailDirect: "Send an email",
        whatsapp: "WhatsApp",
        openMenu: "Open menu",
        closeMenu: "Close menu"
      },
      hero: {
        back: "Back to site",
        eyebrow: "INTERVENTION REQUEST · BECTIM",
        title: "Request an intervention or quote.",
        desc: 'Fill out this form with your contact details and requested inspection type. Your request is prepared and sent directly by email (<span class="ltr-num">bectim_expertise@bectim.com</span>).'
      },
      aside: {
        eyebrow: "WHY CHOOSE BECTIM",
        title: "Accredited ALGERAC N° 2-095.",
        b1: "ISO/IEC 17020:2012 accredited Type A independent third-party body",
        b2: "Qualified inspectors trained in PT, VT, UT and lifting appliances",
        b3: "Commercial inspection of manufactured and agri-food products",
        b4: "Rapid field deployment and traceable, compliant reports",
        directLabel: "Direct contact",
        note: "Tel: 020 43 45 11 · Mobile: 0555 01 26 73 · Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers."
      },
      form: {
        title: "Partnership application",
        subtitle: "Fields marked with * are required.",
        fullName: "Full name",
        fullNamePh: "e.g. Jane Doe",
        companyName: "Company name",
        companyNamePh: "e.g. Example Company LLC",
        jobTitle: "Job title / Role",
        jobTitlePh: "e.g. Managing Director, Procurement Manager",
        phone: "Phone number",
        phonePh: "e.g. 0555 01 26 73",
        email: "Email address",
        emailPh: "bectim_expertise@bectim.com",
        wilaya: "Region / City",
        wilayaPh: "e.g. City, Region...",
        address: "Full address",
        addressPh: "Street, city, postal code",
        activity: "Business type",
        activityPlaceholder: "Select a sector",
        actReseller: "Reseller / Retail store",
        actDistributor: "Wholesaler / Regional distributor",
        actCorporate: "Enterprise / B2B supply",
        actTelecom: "Telecoms & Technology",
        actIndustry: "Energy & Industry",
        actOther: "Other sector",
        needs: "Products & expected volumes",
        needsPh: "e.g. Catalog items, accessories, estimated monthly quantity...",
        message: "Message / Additional details",
        messagePh: "Tell us about your business and commercial needs...",
        submit: "Send application by email",
        hint: "Recipient: bectim_expertise@bectim.com",
        acceptCgv: 'I have read and accept the <a href="conditions-generales.html" target="_blank" rel="noopener noreferrer">General Terms</a> of BECTIM. *',
        errRequired: "Please fill in all required fields marked with *.",
        errEmail: "Please enter a valid email address.",
        errAcceptCgv: "Please accept the Terms of Use and Sale (CGU/CGV) before submitting your application."
      },
      footer: {
        cgv: "Terms (CGU / CGV)"
      },
      result: {
        eyebrow: "READY TO SEND",
        title: "Your partnership email has been prepared.",
        desc: 'If your email app did not open automatically, use any option below to send your request directly to <strong class="ltr-num">bectim_expertise@bectim.com</strong>:',
        openMail: "Open my email app",
        openGmail: "Open in Gmail",
        copy: "Copy summary",
        copied: "Summary copied ✓",
        whatsapp: "Also send on WhatsApp"
      },
      mailTemplate: {
        subject: company => `B2B Partnership Application — ${company}`,
        intro: `Hello ${STORE.name},\n\nHere are my details to become a commercial partner:`,
        labels: {
          fullName: "Full name",
          companyName: "Company",
          jobTitle: "Role",
          phone: "Phone",
          email: "Email",
          wilaya: "Region / City",
          address: "Address",
          activity: "Business type",
          needs: "Products & volumes",
          message: "Message"
        },
        quickMailSubject: `B2B Partnership Inquiry — ${STORE.name}`,
        quickMailBody: `Hello ${STORE.name},\n\nI would like to become a commercial partner.\n\nBest regards,`,
        quickWhatsApp: `Hello ${STORE.name}, I would like to become a commercial partner.`
      }
    },
    ar: {
      meta: {
        title: "طلب تدخل / عرض سعر — BECTIM",
        description: "اطلب تدخلاً تقنياً أو عرض سعر من BECTIM، هيئة التفتيش المعتمدة ALGERAC N° 2-095."
      },
      nav: {
        aria: "القائمة الرئيسية",
        langAria: "اختر اللغة",
        home: "الرئيسية",
        catalogue: "الكتالوج",
        accessories: "الإكسسوارات",
        partners: "شركاؤنا",
        about: "من نحن",
        becomePartner: "كن شريكاً لنا",
        contact: "اتصل بنا",
        email: "البريد",
        emailDirect: "إرسال بريد إلكتروني",
        whatsapp: "واتساب",
        openMenu: "فتح القائمة",
        closeMenu: "إغلاق القائمة"
      },
      hero: {
        back: "العودة إلى الموقع",
        eyebrow: "طلب تدخل / عرض سعر · BECTIM",
        title: "اطلب تدخلاً تقنياً أو عرض سعر من BECTIM.",
        desc: 'املأ هذه الاستمارة ببياناتك ونوع الفحص المطلوب. يتم تجهيز طلبك وإرساله مباشرة عبر البريد الإلكتروني (<span class="ltr-num">bectim_expertise@bectim.com</span>).'
      },
      aside: {
        eyebrow: "لماذا تنضم إلينا",
        title: "شبكة توزيع موثوقة.",
        b1: "منتجات أصلية ومعتمدة مع ضمان رسمي لمدة 12 شهراً",
        b2: "أسعار B2B تنافسية لبائعي التجزئة والموزعين والشركات",
        b3: "توصيل وطني آمن وسريع",
        b4: "مرافقة تجارية مخصصة وخدمة ما بعد البيع رسمية",
        directLabel: "التواصل التجاري المباشر",
        note: "رد سريع عبر البريد الإلكتروني أو الهاتف خلال أوقات العمل."
      },
      form: {
        title: "استمارة طلب الشراكة",
        subtitle: "الحقول التي تحمل علامة * إلزامية.",
        fullName: "الاسم الكامل",
        fullNamePh: "مثال: الاسم الكامل",
        companyName: "اسم الشركة أو المؤسسة",
        companyNamePh: "مثال: Example Company",
        jobTitle: "المنصب / الصفة",
        jobTitlePh: "مثال: مدير، مسؤول المشتريات",
        phone: "رقم الهاتف",
        phonePh: "مثال: 0555 01 26 73",
        email: "البريد الإلكتروني",
        emailPh: "bectim_expertise@bectim.com",
        wilaya: "المدينة / المنطقة",
        wilayaPh: "مثال: المدينة، المنطقة...",
        address: "العنوان الكامل",
        addressPh: "الشارع، المدينة، الرمز البريدي",
        activity: "طبيعة النشاط",
        activityPlaceholder: "اختر قطاع النشاط",
        actReseller: "بائع تجزئة / متجر متخصص",
        actDistributor: "تاجر جملة / موزع جهوي",
        actCorporate: "شركة / تجهيز B2B",
        actTelecom: "الاتصالات والتكنولوجيا",
        actIndustry: "الطاقة والصناعة",
        actOther: "قطاع آخر",
        needs: "المنتجات والكميات المطلوبة",
        needsPh: "مثال: منتجات الكتالوج، الإكسسوارات، الكمية الشهرية التقديرية...",
        message: "رسالة / تفاصيل إضافية",
        messagePh: "قدّم نبذة عن نشاطك واحتياجاتك التجارية...",
        submit: "إرسال الطلب عبر البريد الإلكتروني",
        hint: "المستلم: bectim_expertise@bectim.com",
        acceptCgv: 'أقرّ بأنني اطّلعت وأوافق على <a href="conditions-generales.html" target="_blank" rel="noopener noreferrer">الشروط العامة</a> الخاصة بـ BECTIM. *',
        errRequired: "يرجى ملء جميع الحقول الإلزامية التي تحمل علامة *.",
        errEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
        errAcceptCgv: "يرجى الموافقة على الشروط العامة للاستخدام والبيع (CGU/CGV) قبل إرسال طلبك."
      },
      footer: {
        cgv: "الشروط العامة (CGU/CGV)"
      },
      result: {
        eyebrow: "الطلب جاهز للإرسال",
        title: "تم تجهيز رسالة طلب الشراكة الخاصة بك.",
        desc: 'إذا لم يُفتح تطبيق البريد الإلكتروني تلقائياً، يمكنك استخدام أحد الخيارات أدناه لإرسال طلبك مباشرة إلى <strong class="ltr-num">bectim_expertise@bectim.com</strong>:',
        openMail: "فتح تطبيق البريد الإلكتروني",
        openGmail: "فتح عبر Gmail",
        copy: "نسخ الملخص",
        copied: "تم نسخ الملخص ✓",
        whatsapp: "إرسال أيضاً عبر واتساب"
      },
      mailTemplate: {
        subject: company => `طلب شراكة تجارية B2B — ${company}`,
        intro: `مرحباً ${STORE.name}،\n\nفيما يلي بيانات طلبي لأصبح شريكاً تجارياً:`,
        labels: {
          fullName: "الاسم الكامل",
          companyName: "الشركة / المؤسسة",
          jobTitle: "المنصب",
          phone: "رقم الهاتف",
          email: "البريد الإلكتروني",
          wilaya: "المدينة / المنطقة",
          address: "العنوان",
          activity: "طبيعة النشاط",
          needs: "المنتجات والكميات",
          message: "الرسالة"
        },
        quickMailSubject: `طلب شراكة تجارية B2B — ${STORE.name}`,
        quickMailBody: `مرحباً ${STORE.name}،\n\nأرغب في أن أصبح شريكاً تجارياً معكم.\n\nمع التحية،`,
        quickWhatsApp: `مرحباً ${STORE.name}، أرغب في أن أصبح شريكاً تجارياً معكم.`
      }
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const getByPath = (obj, path) => path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  const waLink = msg => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const mailtoLink = (subject, body) => `mailto:${STORE.commercialEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailLink = (subject, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STORE.commercialEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  let currentLang = "fr";
  let lastSubmission = null;
  let copyTimer;
  const getDict = () => TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  function applyLanguage(lang, persist = true) {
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
    $$("[data-i18n-placeholder]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18nPlaceholder);
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    $$(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const toggle = $("#mobileMenuToggle");
    if (toggle) {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", isOpen ? dict.nav.closeMenu : dict.nav.openMenu);
    }

    const quickMail = gmailLink(dict.mailTemplate.quickMailSubject, dict.mailTemplate.quickMailBody);
    const quickWa = waLink(dict.mailTemplate.quickWhatsApp);
    if ($("#partnerNavEmail")) {
      $("#partnerNavEmail").href = quickMail;
      $("#partnerNavEmail").target = "_blank";
      $("#partnerNavEmail").rel = "noopener noreferrer";
    }
    if ($("#partnerMobileEmail")) {
      $("#partnerMobileEmail").href = quickMail;
      $("#partnerMobileEmail").target = "_blank";
      $("#partnerMobileEmail").rel = "noopener noreferrer";
    }
    if ($("#partnerNavWhatsApp")) $("#partnerNavWhatsApp").href = quickWa;
    if ($("#partnerMobileWhatsApp")) $("#partnerMobileWhatsApp").href = quickWa;

    if (lastSubmission) renderSubmissionResult(lastSubmission, false);

    if (persist) {
      try {
        localStorage.setItem("siteLang", currentLang);
      } catch (error) {
        // Ignore storage errors.
      }
    }
  }

  function buildEmailContent(data) {
    const dict = getDict();
    const t = dict.mailTemplate;
    const activitySelect = $("#activity");
    const activityOption = activitySelect ? activitySelect.querySelector(`option[value="${data.activity}"]`) : null;
    const activityLabel = activityOption ? activityOption.textContent : data.activity;

    const lines = [
      t.intro,
      "",
      `${t.labels.fullName}: ${data.fullName}`,
      `${t.labels.companyName}: ${data.companyName}`,
      data.jobTitle ? `${t.labels.jobTitle}: ${data.jobTitle}` : null,
      `${t.labels.phone}: ${data.phone}`,
      `${t.labels.email}: ${data.email}`,
      `${t.labels.wilaya}: ${data.wilaya}`,
      `${t.labels.address}: ${data.address}`,
      `${t.labels.activity}: ${activityLabel}`,
      data.needs ? `${t.labels.needs}: ${data.needs}` : null,
      data.message ? `\n${t.labels.message}:\n${data.message}` : null
    ].filter(Boolean);

    return {
      subject: t.subject(data.companyName),
      body: lines.join("\n")
    };
  }

  function renderSubmissionResult(data, triggerMailClient = true) {
    const { subject, body } = buildEmailContent(data);
    const mailHref = mailtoLink(subject, body);
    const gmailHref = gmailLink(subject, body);
    const waHref = waLink(`${subject}\n\n${body}`);

    $("#resultMailto").href = mailHref;
    $("#resultGmail").href = gmailHref;
    $("#resultWhatsApp").href = waHref;
    $("#resultPreview").textContent = `To: ${STORE.commercialEmail}\nSubject: ${subject}\n\n${body}`;

    const resultBox = $("#formResult");
    resultBox.hidden = false;
    if (triggerMailClient) {
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      window.location.href = mailHref;
    }
  }

  function initForm() {
    const form = $("#partnerApplicationForm");
    const errorEl = $("#formError");
    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();
      const dict = getDict();
      const data = {
        fullName: $("#fullName").value.trim(),
        companyName: $("#companyName").value.trim(),
        jobTitle: $("#jobTitle").value.trim(),
        phone: $("#phone").value.trim(),
        email: $("#email").value.trim(),
        wilaya: $("#wilaya").value.trim(),
        address: $("#address").value.trim(),
        activity: $("#activity").value.trim(),
        needs: $("#needs").value.trim(),
        message: $("#message").value.trim()
      };

      if (!data.fullName || !data.companyName || !data.phone || !data.email || !data.wilaya || !data.address || !data.activity) {
        errorEl.textContent = dict.form.errRequired;
        errorEl.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errorEl.textContent = dict.form.errEmail;
        errorEl.hidden = false;
        return;
      }
      const acceptBox = $("#acceptCgv");
      if (acceptBox && !acceptBox.checked) {
        errorEl.textContent = dict.form.errAcceptCgv;
        errorEl.hidden = false;
        acceptBox.focus();
        return;
      }

      errorEl.hidden = true;
      lastSubmission = data;
      renderSubmissionResult(data, true);
    });

    $("#resultCopy").addEventListener("click", async () => {
      const btn = $("#resultCopy");
      const text = $("#resultPreview").textContent;
      window.clearTimeout(copyTimer);
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.append(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        btn.textContent = getDict().result.copied;
      } catch (error) {
        // Ignore clipboard denial.
      }
      copyTimer = window.setTimeout(() => {
        btn.textContent = getDict().result.copy;
      }, 2200);
    });
  }

  function initHeaderAndMenu() {
    const header = $("#siteHeader");
    const syncHeader = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });

    const menu = $("#mobileMenu");
    const toggle = $("#mobileMenuToggle");
    if (!menu || !toggle) return;

    const setOpen = open => {
      const dict = getDict();
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      menu.toggleAttribute("inert", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? dict.nav.closeMenu : dict.nav.openMenu);
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", event => {
      if (event.target.closest("a, button")) setOpen(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
    });
  }

  $$(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang && btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang, true);
      }
    });
  });

  let savedLang = "fr";
  try {
    const stored = localStorage.getItem("siteLang");
    if (stored && TRANSLATIONS[stored]) savedLang = stored;
  } catch (error) {
    // Default to French.
  }

  initHeaderAndMenu();
  initForm();
  applyLanguage(savedLang, false);
})();
