// ==========================================================
// BECTIM — Terms of Use & Sale (CGU / CGV) Page
// Handles full FR / EN / AR translations (18 articles + TOC),
// sticky navbar, RTL layout, and PDF printing.
// ==========================================================
(() => {
  const TRANSLATIONS = {
    fr: {
      meta: {
        title: "Conditions Générales — BECTIM",
        description: "Conditions Générales d’Utilisation de BECTIM — Organisme d'inspection accrédité ALGERAC N° 2-095."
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
        whatsapp: "WhatsApp",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu"
      },
      hero: {
        back: "Retour au site",
        eyebrow: "RELATIONS COMMERCIALES ENTRE PROFESSIONNELS (B2B)",
        title: "Conditions Générales d’Utilisation et de Vente.",
        subtitle: "Expertise technique, inspection & contrôle — BECTIM (ALGERAC N° 2-095).",
        updatedLabel: "Dernière mise à jour :",
        updatedDate: "01 janvier 2026",
        refNote: "",
        printBtn: "Imprimer / Enregistrer en PDF"
      },
      toc: {
        title: "SOMMAIRE"
      }
    },
    en: {
      meta: {
        title: "General Terms — BECTIM",
        description: "General Terms for BECTIM — Accredited inspection body ALGERAC N° 2-095."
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
        whatsapp: "WhatsApp",
        openMenu: "Open menu",
        closeMenu: "Close menu"
      },
      hero: {
        back: "Back to site",
        eyebrow: "BUSINESS-TO-BUSINESS COMMERCIAL TERMS (B2B)",
        title: "Terms of Use & Terms of Sale.",
        subtitle: "Technical expertise, inspection & testing — BECTIM (ALGERAC N° 2-095).",
        updatedLabel: "Last updated:",
        updatedDate: "January 1, 2026",
        refNote: "",
        printBtn: "Print / Save as PDF"
      },
      toc: {
        title: "CONTENTS"
      }
    },
    ar: {
      meta: {
        title: "الشروط العامة للاستخدام والبيع (CGU/CGV) — BECTIM",
        description: "الشروط العامة للاستخدام والبيع للمحترفين (B2B) لشركة BECTIM."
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
        whatsapp: "واتساب",
        openMenu: "فتح القائمة",
        closeMenu: "إغلاق القائمة"
      },
      hero: {
        back: "العودة إلى الموقع",
        eyebrow: "العلاقات التجارية بين المحترفين (B2B)",
        title: "الشروط العامة للاستخدام والبيع.",
        subtitle: "توزيع المنتجات والتجهيزات — BECTIM.",
        updatedLabel: "آخر تحديث:",
        updatedDate: "01 يناير 2026",
        refNote: "",
        printBtn: "طباعة / حفظ بصيغة PDF"
      },
      toc: {
        title: "الفهرس"
      }
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const getByPath = (obj, path) => path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

  const CGV_TOC_FR = $("#cgvTocNav") ? $("#cgvTocNav").innerHTML : "";
  const CGV_DOC_FR = $("#cgvDocument") ? $("#cgvDocument").innerHTML : "";

  const CGV_TOCS = {
    fr: CGV_TOC_FR,
    en: `
      <a href="#article-1"><span>01</span> Company identification</a>
      <a href="#article-2"><span>02</span> Purpose and scope</a>
      <a href="#article-3"><span>03</span> Use of the website</a>
      <a href="#article-4"><span>04</span> Product presentation</a>
      <a href="#article-5"><span>05</span> Prices and commercial offers</a>
      <a href="#article-6"><span>06</span> Inquiries and orders</a>
      <a href="#article-7"><span>07</span> Payment terms</a>
      <a href="#article-8"><span>08</span> Delivery and receipt</a>
      <a href="#article-9"><span>09</span> 12-month commercial warranty</a>
      <a href="#article-10"><span>10</span> Returns and claims</a>
      <a href="#article-11"><span>11</span> Liability</a>
      <a href="#article-12"><span>12</span> Personal data protection</a>
      <a href="#article-13"><span>13</span> Intellectual property</a>
      <a href="#article-14"><span>14</span> External links and services</a>
      <a href="#article-15"><span>15</span> Force majeure</a>
      <a href="#article-16"><span>16</span> Amendment of terms</a>
      <a href="#article-17"><span>17</span> Governing law and disputes</a>
      <a href="#article-18"><span>18</span> Acceptance of terms</a>
    `,
    ar: `
      <a href="#article-1"><span>01</span> التعريف بالشركة</a>
      <a href="#article-2"><span>02</span> الموضوع ونطاق التطبيق</a>
      <a href="#article-3"><span>03</span> استخدام الموقع الإلكتروني</a>
      <a href="#article-4"><span>04</span> عرض المنتجات</a>
      <a href="#article-5"><span>05</span> الأسعار والعروض التجارية</a>
      <a href="#article-6"><span>06</span> الاستفسارات والطلبات</a>
      <a href="#article-7"><span>07</span> شروط الدفع</a>
      <a href="#article-8"><span>08</span> التوصيل واستلام المنتجات</a>
      <a href="#article-9"><span>09</span> الضمان التجاري لمدة 12 شهراً</a>
      <a href="#article-10"><span>10</span> الإرجاع والشكاوى</a>
      <a href="#article-11"><span>11</span> المسؤولية</a>
      <a href="#article-12"><span>12</span> حماية المعطيات الشخصية</a>
      <a href="#article-13"><span>13</span> الملكية الفكرية</a>
      <a href="#article-14"><span>14</span> الروابط والخدمات الخارجية</a>
      <a href="#article-15"><span>15</span> القوة القاهرة</a>
      <a href="#article-16"><span>16</span> تعديل الشروط العامة</a>
      <a href="#article-17"><span>17</span> القانون المطبق وتسوية النزاعات</a>
      <a href="#article-18"><span>18</span> قبول الشروط العامة</a>
    `
  };

  const CGV_DOCS = {
    fr: CGV_DOC_FR,
    en: `
      <div class="cgv-doc-header">
        <p class="cgv-doc-brand">BECTIM</p>
        <h2>GENERAL TERMS OF USE AND INSPECTION SERVICES</h2>
        <p class="cgv-doc-sub">Type A third-party inspection body · ALGERAC N° 2-095 · ISO/IEC 17020:2012</p>
        <ul class="legal-list">
          <li><strong>Headquarters:</strong> Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</li>
          <li><strong>Email:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a></li>
          <li><strong>Phone:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · Mobile: <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
        <p class="legal-intro">These terms define the conditions for using the BECTIM catalog website and govern commercial relations with its business clients.</p>
      </div>

      <section id="article-1" class="legal-article">
        <h3><span>ARTICLE 1</span> COMPANY IDENTIFICATION</h3>
        <p>This website is published by BECTIM, specializing in B2B product and equipment distribution.</p>
        <ul class="legal-list">
          <li><strong>Company name:</strong> BECTIM</li>
          <li><strong>Activity:</strong> Product and equipment distribution</li>
          <li><strong>Registered office address:</strong> Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</li>
          <li><strong>Email address:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a></li>
          <li><strong>Phone:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
      </section>

      <section id="article-2" class="legal-article">
        <h3><span>ARTICLE 2</span> PURPOSE AND SCOPE OF APPLICATION</h3>
        <p>These General Terms of Use and Sale define the conditions for accessing and using the BECTIM website as well as the general terms governing commercial relations between the company and its business clients.</p>
      </section>

      <section id="article-3" class="legal-article">
        <h3><span>ARTICLE 3</span> USE OF THE WEBSITE</h3>
        <p>Users agree to provide accurate contact information and refrain from unlawful or disruptive use of the website. BECTIM reserves the right to update or temporarily suspend website features for maintenance.</p>
      </section>

      <section id="article-4" class="legal-article">
        <h3><span>ARTICLE 4</span> PRODUCT PRESENTATION</h3>
        <p>Product descriptions, visuals, and specifications are provided for informational purposes only. Listing a product does not guarantee permanent stock availability.</p>
      </section>

      <section id="article-5" class="legal-article">
        <h3><span>ARTICLE 5</span> PRICES AND COMMERCIAL OFFERS</h3>
        <p>Prices are communicated via quotation, commercial offer, or proforma invoice and may vary depending on quantities, product references, and agreed commercial terms.</p>
      </section>

      <section id="article-6" class="legal-article">
        <h3><span>ARTICLE 6</span> INQUIRIES AND ORDERS</h3>
        <p>An inquiry or quote request does not constitute a binding order. Every order requires written confirmation from BECTIM.</p>
      </section>

      <section id="article-7" class="legal-article">
        <h3><span>ARTICLE 7</span> PAYMENT TERMS</h3>
        <p>Payment terms, due dates, and accepted payment methods are mutually agreed and specified on the corresponding quotation or invoice.</p>
      </section>

      <section id="article-8" class="legal-article">
        <h3><span>ARTICLE 8</span> DELIVERY AND RECEIPT OF PRODUCTS</h3>
        <p>Delivery locations, estimated lead times, and transport terms are confirmed upon order validation. Clients must inspect goods upon receipt and report any anomaly promptly.</p>
      </section>

      <section id="article-9" class="legal-article">
        <h3><span>ARTICLE 9</span> 12-MONTH COMMERCIAL WARRANTY</h3>
        <p>Products supplied by BECTIM carry a twelve (12) month commercial warranty against manufacturing defects from the date of invoicing, excluding physical damage, liquid exposure, misuse, or unauthorized repairs.</p>
      </section>

      <section id="article-10" class="legal-article">
        <h3><span>ARTICLE 10</span> RETURNS AND CLAIMS</h3>
        <p>Any return request or claim must be submitted in writing to BECTIM's sales department and requires prior written approval before shipping items back.</p>
      </section>

      <section id="article-11" class="legal-article">
        <h3><span>ARTICLE 11</span> LIABILITY</h3>
        <p>BECTIM takes reasonable care to ensure accurate website content and service reliability but cannot be held liable for indirect damages or events beyond its control.</p>
      </section>

      <section id="article-12" class="legal-article">
        <h3><span>ARTICLE 12</span> PERSONAL DATA PROTECTION</h3>
        <p>Personal data collected through contact forms or commercial exchanges are used solely to process inquiries and manage client relationships. For any request, contact <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a>.</p>
      </section>

      <section id="article-13" class="legal-article">
        <h3><span>ARTICLE 13</span> INTELLECTUAL PROPERTY</h3>
        <p>All website content, texts, graphics, and logos are protected under applicable intellectual property laws. Third-party trademarks remain the property of their respective owners.</p>
      </section>

      <section id="article-14" class="legal-article">
        <h3><span>ARTICLE 14</span> EXTERNAL LINKS AND SERVICES</h3>
        <p>BECTIM does not control external third-party websites linked from this site and accepts no responsibility for their content or policies.</p>
      </section>

      <section id="article-15" class="legal-article">
        <h3><span>ARTICLE 15</span> FORCE MAJEURE</h3>
        <p>Neither party shall be held liable for delays or non-performance resulting from a recognized force majeure event beyond its reasonable control.</p>
      </section>

      <section id="article-16" class="legal-article">
        <h3><span>ARTICLE 16</span> AMENDMENT OF GENERAL TERMS</h3>
        <p>BECTIM reserves the right to amend these General Terms at any time. The applicable version is the one published on the date of consultation or order confirmation.</p>
      </section>

      <section id="article-17" class="legal-article">
        <h3><span>ARTICLE 17</span> GOVERNING LAW AND DISPUTE RESOLUTION</h3>
        <p>These General Terms are governed by the laws applicable in the company's jurisdiction. Parties agree to seek an amicable settlement before referring any dispute to competent courts.</p>
      </section>

      <section id="article-18" class="legal-article">
        <h3><span>ARTICLE 18</span> ACCEPTANCE OF GENERAL TERMS</h3>
        <p>Using this website or placing an order with BECTIM implies acceptance of these General Terms.</p>
      </section>

      <div class="legal-contact-card cgv-signature-card">
        <strong>BECTIM</strong>
        <span>Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</span>
        <span><a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> &nbsp;|&nbsp; <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></span>
        <span>Technical expertise, inspection &amp; testing · ALGERAC N° 2-095.</span>
      </div>
    `,
    ar: `
      <div class="cgv-doc-header">
        <p class="cgv-doc-brand">BECTIM</p>
        <h2>الشروط العامة للاستخدام والبيع</h2>
        <p class="cgv-doc-sub">العلاقات التجارية بين المحترفين (B2B)</p>
        <ul class="legal-list">
          <li><strong>آخر تحديث:</strong> 01 يناير 2026</li>
          <li><strong>المقر الاجتماعي:</strong> Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</li>
          <li><strong>البريد الإلكتروني:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a></li>
          <li><strong>الهاتف:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
        <p class="legal-intro">تحدّد هذه الشروط كيفيات استخدام موقع الكتالوج الخاص بشركة BECTIM وتؤطّر العلاقات التجارية مع عملائها المحترفين.</p>
      </div>

      <section id="article-1" class="legal-article">
        <h3><span>المادة 1</span> التعريف بالشركة</h3>
        <p>يُشرف على نشر هذا الموقع الإلكتروني شركة BECTIM، المتخصصة في توزيع المنتجات والتجهيزات للمحترفين.</p>
        <ul class="legal-list">
          <li><strong>التسمية:</strong> BECTIM</li>
          <li><strong>النشاط:</strong> توزيع المنتجات والتجهيزات</li>
          <li><strong>العنوان:</strong> Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</li>
          <li><strong>البريد الإلكتروني:</strong> <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a></li>
          <li><strong>الهاتف:</strong> <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></li>
        </ul>
      </section>

      <section id="article-2" class="legal-article">
        <h3><span>المادة 2</span> الموضوع ونطاق التطبيق</h3>
        <p>تحدّد هذه الشروط العامة للاستخدام والبيع كيفيات الولوج إلى موقع BECTIM والشروط المطبّقة على العلاقات التجارية بين الشركة وعملائها.</p>
      </section>

      <section id="article-3" class="legal-article">
        <h3><span>المادة 3</span> استخدام الموقع الإلكتروني</h3>
        <p>يلتزم المستخدم بتقديم معلومات دقيقة وعدم استخدام الموقع لأغراض غير مشروعة، وتحتفظ BECTIM بحق تحديث الموقع أو تعليقه مؤقتاً للصيانة.</p>
      </section>

      <section id="article-4" class="legal-article">
        <h3><span>المادة 4</span> عرض المنتجات</h3>
        <p>تُعرض أوصاف المنتجات وصورها ومواصفاتها على سبيل الإرشاد فقط ولا يشكّل عرض منتج ضماناً لتوفره الدائم.</p>
      </section>

      <section id="article-5" class="legal-article">
        <h3><span>المادة 5</span> الأسعار والعروض التجارية</h3>
        <p>تُبلَّغ الأسعار عبر عرض سعر أو فاتورة أولية وقد تختلف بحسب الكميات والمراجع والشروط التجارية المتفق عليها.</p>
      </section>

      <section id="article-6" class="legal-article">
        <h3><span>المادة 6</span> طلبات الاستفسار والطلبيات</h3>
        <p>لا يشكّل طلب الاستفسار طلبية ملزمة، وتخضع كل طلبية لتأكيد كتابي من طرف BECTIM.</p>
      </section>

      <section id="article-7" class="legal-article">
        <h3><span>المادة 7</span> شروط الدفع</h3>
        <p>تُحدَّد وسائل وآجال الدفع باتفاق مشترك وتُبيَّن في عرض السعر أو الفاتورة المعنية.</p>
      </section>

      <section id="article-8" class="legal-article">
        <h3><span>المادة 8</span> التوصيل واستلام المنتجات</h3>
        <p>تُحدَّد شروط وآجال التوصيل عند تأكيد الطلبية، ويُدعى العميل للتحقق من المنتجات عند الاستلام والإبلاغ الفوري عن أي ملاحظة.</p>
      </section>

      <section id="article-9" class="legal-article">
        <h3><span>المادة 9</span> الضمان التجاري لمدة 12 شهراً</h3>
        <p>تستفيد المنتجات من ضمان تجاري لمدة 12 شهراً ضد عيوب التصنيع من تاريخ الفوترة، باستثناء الأضرار الناتجة عن سوء الاستعمال أو الصدمات أو السوائل أو الإصلاح غير المعتمد.</p>
      </section>

      <section id="article-10" class="legal-article">
        <h3><span>المادة 10</span> الإرجاع والشكاوى</h3>
        <p>يجب توجيه كل طلب إرجاع أو شكوى كتابياً إلى المصلحة التجارية ولا يُقبل أي إرجاع دون موافقة مسبقة.</p>
      </section>

      <section id="article-11" class="legal-article">
        <h3><span>المادة 11</span> المسؤولية</h3>
        <p>تبذل BECTIM الوسائل المعقولة لضمان دقة المعلومات ولا تتحمل مسؤولية الأضرار غير المباشرة أو الأحداث الخارجة عن إرادتها.</p>
      </section>

      <section id="article-12" class="legal-article">
        <h3><span>المادة 12</span> حماية المعطيات الشخصية</h3>
        <p>تُستخدم المعطيات الشخصية حصراً لمعالجة الطلبات والمتابعة التجارية. لأي استفسار يرجى مراسلة <a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a>.</p>
      </section>

      <section id="article-13" class="legal-article">
        <h3><span>المادة 13</span> الملكية الفكرية</h3>
        <p>جميع محتويات الموقع محمية بقوانين الملكية الفكرية، وتبقى العلامات التجارية التابعة لأطراف ثالثة ملكاً لأصحابها.</p>
      </section>

      <section id="article-14" class="legal-article">
        <h3><span>المادة 14</span> الروابط والخدمات الخارجية</h3>
        <p>لا تتحكم BECTIM في المواقع الخارجية المرتبطة بالموقع ولا تتحمل مسؤولية محتواها.</p>
      </section>

      <section id="article-15" class="legal-article">
        <h3><span>المادة 15</span> القوة القاهرة</h3>
        <p>لا يتحمل أي طرف مسؤولية التأخر أو عدم التنفيذ الناتج عن حالة قوة قاهرة خارجة عن إرادته.</p>
      </section>

      <section id="article-16" class="legal-article">
        <h3><span>المادة 16</span> تعديل الشروط العامة</h3>
        <p>تحتفظ BECTIM بحق تعديل هذه الشروط في أي وقت، وتُطبَّق النسخة المنشورة بتاريخ الطلب أو التصفح.</p>
      </section>

      <section id="article-17" class="legal-article">
        <h3><span>المادة 17</span> القانون الواجب التطبيق وتسوية النزاعات</h3>
        <p>تخضع هذه الشروط للتشريعات المعمول بها في بلد الشركة، ويسعى الطرفان لحل ودي قبل اللجوء للقضاء المختص.</p>
      </section>

      <section id="article-18" class="legal-article">
        <h3><span>المادة 18</span> قبول الشروط العامة</h3>
        <p>يترتب على استخدام الموقع أو تقديم طلبية لدى BECTIM قبول هذه الشروط العامة.</p>
      </section>

      <div class="legal-contact-card cgv-signature-card">
        <strong>BECTIM</strong>
        <span>Rue Ahmed Assas, Villa N° 06, El Harrach, Algiers</span>
        <span><a class="ltr-num" href="mailto:bectim_expertise@bectim.com">bectim_expertise@bectim.com</a> &nbsp;|&nbsp; <a class="ltr-num" href="tel:+21320434511">020 43 45 11</a> · <a class="ltr-num" href="tel:+213555012673">0555 01 26 73</a></span>
        <span>توزيع المنتجات والتجهيزات B2B.</span>
      </div>
    `
  };

  let currentLang = "fr";
  const getDict = () => TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  function renderCgvDocument() {
    const dir = currentLang === "ar" ? "rtl" : "ltr";
    const tocNav = $("#cgvTocNav");
    if (tocNav) {
      tocNav.innerHTML = CGV_TOCS[currentLang] || CGV_TOCS.fr;
      tocNav.setAttribute("lang", currentLang);
      tocNav.setAttribute("dir", dir);
    }
    const doc = $("#cgvDocument");
    if (doc) {
      doc.innerHTML = CGV_DOCS[currentLang] || CGV_DOCS.fr;
      doc.setAttribute("lang", currentLang);
      doc.setAttribute("dir", dir);
    }
  }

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
    $$("[data-i18n-aria]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18nAria);
      if (typeof value === "string") el.setAttribute("aria-label", value);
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

    renderCgvDocument();

    if (persist) {
      try {
        localStorage.setItem("siteLang", currentLang);
      } catch (error) {
        // Ignore storage errors.
      }
    }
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

  const printBtn = $("#printCgv");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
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
  applyLanguage(savedLang, false);
})();
