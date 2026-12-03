"use client";

import { createContext, useContext, useMemo, useState } from "react";

const TRANSLATIONS = {
  en: {
    langCode: "en",
    navbar: {
      brandName: "SWASTIK MOTORS",
      location: "SATNA • M.P.",
      dealerBadge: "Mahindra Tractors Dealer",
      links: [
        { id: "fleet", label: "Fleet", href: "#fleet" },
        { id: "implements", label: "Implements", href: "#implements" },
        { id: "about", label: "About", href: "#about" },
        { id: "showroom", label: "Showroom", href: "#showroom" },
      ],
      bookVisit: "Book Visit",
    },
    hero: {
      eyebrow: "EST. SATNA • AUTHORIZED MAHINDRA DEALERSHIP",
      headlineLines: ["POWERING VINDHYA'S", "HARVEST."],
      welcomeDevanagari:
        "स्वास्तिक मोटर्स परिवार आपका हार्दिक स्वागत एवं अभिनंदन करता है",
      ctaExplore: "Explore 5 Models",
      ctaEmi: "Calculate Kisan EMI",
      trustItems: ["PATERI, SATNA", "4.4★ RATED", "6-YR WARRANTY"],
      hudPower: "57 HP • 4 CYL",
      hudHydraulics: "2200 KG HYDRAULICS",
      tractorAlt:
        "Mahindra Arjun Novo 605 DI-i tractor at Swastik Motors Satna",
    },
    lineup: {
      heading: "TRACTOR LINEUP",
      ctaPrice: "Get On-Road Price",
    },
    implementsSection: {
      heading: "HEAVY IMPLEMENTS",
      subheading: "GENUINE MAHINDRA ATTACHMENTS ENGINEERED FOR VINDHYA SOIL",
      fieldTagLabel: "Field Application",
    },
    aboutSection: {
      heading: "SWASTIK MOTORS",
      subtitle: "Authorized Mahindra Dealership • Satna, M.P.",
      storyP1:
        "Serving Satna and the wider Vindhya agricultural belt from our Pateri showroom on Panna Road, Swastik Motors delivers Mahindra's complete 24 HP to 57 HP tractor range alongside certified 3S after-sales care.",
      storyP2:
        "From selecting the right horsepower and heavy tillage implement for black-cotton soil to fast turnaround at our authorized service bays and 100% genuine Mahindra spare parts counter, every farmer gets dependable year-round support.",
      metrics: [
        { value: "4.4 ★", title: "Google Rating", sub: "33+ Verified Reviews" },
        { value: "3S Facility", title: "Authorized Hub", sub: "Sales • Service • Spares" },
        { value: "Satna & Vindhya", title: "Regional Reach", sub: "District-Wide Support" },
      ],
      galleryFrames: [
        "Showroom Exterior & Fleet Display",
        "Grand Entrance — Swastik Motors, Satna",
        "Customer Consultation & Sales Lounge",
        "Mahindra Excellence & Trophy Gallery",
      ],
      hoverUpload: "Click to Add / Replace Photo",
    },
    showroomSection: {
      eyebrow: "PATERI • PANNA ROAD • SATNA",
      heading: "SHOWROOM & CONTACT",
      hoursLabel: "Operating Hours",
      addressLabel: "Showroom Address",
      phoneLabel: "Direct Helpline",
      callCta: "Call Showroom",
      directionsCta: "Get Directions",
      reviewCta: "Write a Review",
      footerNav: [
        { label: "Fleet", href: "#fleet" },
        { label: "Implements", href: "#implements" },
        { label: "About", href: "#about" },
        { label: "Showroom", href: "#showroom" },
      ],
      copyright:
        "© 2026 Swastik Motors, Satna. Authorized Mahindra Tractors Dealership.",
    },
  },
  hi: {
    langCode: "hi",
    navbar: {
      brandName: "स्वास्तिक मोटर्स",
      location: "सतना • म.प्र.",
      dealerBadge: "अधिकृत महिंद्रा ट्रैक्टर्स डीलर",
      links: [
        { id: "fleet", label: "ट्रैक्टर रेंज", href: "#fleet" },
        { id: "implements", label: "कृषि यंत्र", href: "#implements" },
        { id: "about", label: "हमारे बारे में", href: "#about" },
        { id: "showroom", label: "शोरूम", href: "#showroom" },
      ],
      bookVisit: "शोरूम विजिट",
    },
    hero: {
      eyebrow: "स्था. सतना • अधिकृत महिंद्रा ट्रैक्टर्स डीलरशिप",
      headlineLines: ["विंध्य की खेती की", "असली ताकत।"],
      welcomeDevanagari:
        "स्वास्तिक मोटर्स परिवार आपका हार्दिक स्वागत एवं अभिनंदन करता है",
      ctaExplore: "5 मॉडल देखें",
      ctaEmi: "किसान EMI गणना",
      trustItems: ["पतेरी, सतना", "4.4★ रेटेड", "6-वर्ष वारंटी"],
      hudPower: "57 HP • 4 सिलेंडर",
      hudHydraulics: "2200 किग्रा हाइड्रोलिक्स",
      tractorAlt:
        "स्वास्तिक मोटर्स सतना में महिंद्रा अर्जुन नोवो 605 DI-i ट्रैक्टर",
    },
    lineup: {
      heading: "ट्रैक्टर रेंज",
      ctaPrice: "ऑन-रोड कीमत जानें",
    },
    implementsSection: {
      heading: "भारी कृषि यंत्र",
      subheading: "विंध्य की मिट्टी के लिए उपयुक्त महिंद्रा असली कृषि उपकरण",
      fieldTagLabel: "कृषि उपयोग",
    },
    aboutSection: {
      heading: "स्वास्तिक मोटर्स",
      subtitle: "अधिकृत महिंद्रा डीलरशिप • सतना, म.प्र.",
      storyP1:
        "पतेरी, पन्ना रोड स्थित स्वास्तिक मोटर्स शोरूम सतना और पूरे विंध्य क्षेत्र के किसानों को 24 HP से 57 HP तक की संपूर्ण महिंद्रा ट्रैक्टर रेंज और अधिकृत 3S सेवाएं प्रदान करता है।",
      storyP2:
        "काली मिट्टी के लिए सही ट्रैक्टर व कृषि यंत्र चुनने से लेकर प्रमाणित सर्विस बे और 100% असली महिंद्रा स्पेयर पार्ट्स तक, हर किसान को भरोसेमंद और त्वरित सहयोग मिलता है।",
      metrics: [
        { value: "4.4 ★", title: "गूगल रेटिंग", sub: "33+ प्रमाणित समीक्षाएं" },
        { value: "3S सुविधा", title: "अधिकृत केंद्र", sub: "सेल्स • सर्विस • स्पेयर्स" },
        { value: "सतना व विंध्य", title: "क्षेत्रीय नेटवर्क", sub: "जिला-व्यापी सहायता" },
      ],
      galleryFrames: [
        "शोरूम फ्रंट एवं ट्रैक्टर डिस्प्ले",
        "मुख्य प्रवेश द्वार — स्वास्तिक मोटर्स, सतना",
        "ग्राहक परामर्श एवं सेल्स हॉल",
        "महिंद्रा सम्मान एवं पुरस्कार गैलरी",
      ],
      hoverUpload: "फ़ोटो जोड़ने / बदलने के लिए क्लिक करें",
    },
    showroomSection: {
      eyebrow: "पतेरी • पन्ना रोड • सतना",
      heading: "शोरूम एवं संपर्क",
      hoursLabel: "कार्य समय",
      addressLabel: "शोरूम पता",
      phoneLabel: "सीधा संपर्क नंबर",
      callCta: "शोरूम कॉल करें",
      directionsCta: "दिशा-निर्देश देखें",
      reviewCta: "समीक्षा लिखें",
      footerNav: [
        { label: "ट्रैक्टर रेंज", href: "#fleet" },
        { label: "कृषि यंत्र", href: "#implements" },
        { label: "हमारे बारे में", href: "#about" },
        { label: "शोरूम", href: "#showroom" },
      ],
      copyright:
        "© 2026 स्वास्तिक मोटर्स, सतना। अधिकृत महिंद्रा ट्रैक्टर्स डीलरशिप।",
    },
  },
};

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: TRANSLATIONS.en,
});

/**
 * Provides bilingual ('en' / 'hi') copy and toggle controls across the app.
 */
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () =>
        setLanguage((prev) => (prev === "en" ? "hi" : "en")),
      t: TRANSLATIONS[language] ?? TRANSLATIONS.en,
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook to access current language state and translated dealership copy.
 */
export function useLanguage() {
  return useContext(LanguageContext);
}
