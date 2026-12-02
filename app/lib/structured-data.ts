import {
  ABOUT_CONTENT,
  ADDITIONAL_SERVICES,
  CONTACT_INFO,
  CORPORATE_LEGAL_TASKS,
  PACKAGES,
  SERVICES,
  SPECIALIZED_SERVICES,
  TEAM_MEMBERS,
  type FaqItem,
  type PackageItem,
  type ServiceItem,
} from "@/app/data/lawFirm";
import {
  SITE_ALTERNATE_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/app/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;
const LAWYER_ID = `${SITE_URL}/#lawyer`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    url: SITE_URL,
    inLanguage: "ar-SA",
    publisher: { "@id": ORG_ID },
  };
}

export function buildLawyerNode() {
  return {
    "@type": "Person",
    "@id": LAWYER_ID,
    name: "مشاري عبدالرحمن مطر الثبيتي",
    jobTitle: "المحامي والمستشار القانوني",
    image: absoluteUrl("/about.png"),
    identifier: {
      "@type": "PropertyValue",
      name: "رقم الترخيص",
      value: "40178",
    },
    worksFor: { "@id": ORG_ID },
  };
}

export function buildOrganizationNode() {
  return {
    "@type": ["LegalService", "Organization"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    foundingDate: ABOUT_CONTENT.foundedYear,
    description:
      "تأسس مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في عام 2019 في مدينة جدة، ويقدم خدمات قانونية متكاملة عبر مقره الرئيسي في جدة وفرعه في الرياض في كافة أنحاء المملكة العربية السعودية.",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo.png"),
    },
    image: [absoluteUrl("/hero.jpg"), absoluteUrl("/about.png")],
    telephone: "+966567227622",
    email: CONTACT_INFO.email,
    hasMap: CONTACT_INFO.jeddahMapLink,
    founder: { "@id": LAWYER_ID },
    employee: { "@id": LAWYER_ID },
    areaServed: [
      { "@type": "City", name: "جدة" },
      { "@type": "City", name: "الرياض" },
      { "@type": "Country", name: "المملكة العربية السعودية" },
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: CONTACT_INFO.jeddahAddress,
        addressLocality: "جدة",
        addressCountry: "SA",
      },
      {
        "@type": "PostalAddress",
        streetAddress: CONTACT_INFO.riyadhAddress,
        addressLocality: "الرياض",
        addressCountry: "SA",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+966567227622",
        contactType: "customer service",
        areaServed: "SA",
        availableLanguage: ["Arabic"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+966567227221",
        url: CONTACT_INFO.whatsappHref,
        contactType: "customer service",
        areaServed: "SA",
        availableLanguage: ["Arabic"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "الخدمات والباقات القانونية",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

export function buildBreadcrumbList(
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqNode(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getHomeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteNode(),
      buildOrganizationNode(),
      buildLawyerNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_NAME,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "ar-SA",
      },
    ],
  };
}

export function getAboutStructuredData() {
  const url = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildLawyerNode(),
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: `من نحن | ${SITE_NAME}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        mainEntity: { "@id": LAWYER_ID },
        inLanguage: "ar-SA",
      },
      buildBreadcrumbList([
        { name: "الرئيسية", path: "/" },
        { name: "من نحن", path: "/about" },
      ]),
    ],
  };
}

export function getServicesStructuredData() {
  const url = absoluteUrl("/services");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: `الخدمات القانونية | ${SITE_NAME}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "ar-SA",
      },
      {
        "@type": "ItemList",
        name: "الخدمات القانونية",
        itemListElement: [
          ...SPECIALIZED_SERVICES.map((service, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              provider: { "@id": ORG_ID },
            },
          })),
          ...CORPORATE_LEGAL_TASKS.map((task, idx) => ({
            "@type": "ListItem",
            position: SPECIALIZED_SERVICES.length + idx + 1,
            item: {
              "@type": "Service",
              name: task,
              provider: { "@id": ORG_ID },
            },
          })),
          ...ADDITIONAL_SERVICES.map((item, idx) => ({
            "@type": "ListItem",
            position:
              SPECIALIZED_SERVICES.length +
              CORPORATE_LEGAL_TASKS.length +
              idx +
              1,
            item: {
              "@type": "Service",
              name: item.title,
              provider: { "@id": ORG_ID },
            },
          })),
        ],
      },
      buildBreadcrumbList([
        { name: "الرئيسية", path: "/" },
        { name: "الخدمات القانونية", path: "/services" },
      ]),
    ],
  };
}

export function getServiceDetailStructuredData(
  service: ServiceItem,
  relatedPackage: PackageItem
) {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${service.title} | ${SITE_NAME}`,
        description: service.description,
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: "ar-SA",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.description,
        url,
        serviceType: service.title,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "City", name: "جدة" },
          { "@type": "City", name: "الرياض" },
          { "@type": "Country", name: "المملكة العربية السعودية" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: relatedPackage.name,
          itemListElement: relatedPackage.items.map((item) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: item,
            },
          })),
        },
      },
      buildBreadcrumbList([
        { name: "الرئيسية", path: "/" },
        { name: "الخدمات القانونية", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
      ]),
    ],
  };
}

export function getPackagesStructuredData(faqs: FaqItem[]) {
  const url = absoluteUrl("/legal-packages");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `الباقات القانونية | ${SITE_NAME}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "ar-SA",
      },
      {
        "@type": "OfferCatalog",
        name: "الباقات القانونية",
        url,
        itemListElement: PACKAGES.map((pkg) => ({
          "@type": "Offer",
          name: pkg.name,
          description: pkg.description,
          itemOffered: {
            "@type": "Service",
            name: pkg.name,
            description: [...pkg.items, ...(pkg.subItems ?? [])].join(" — "),
            provider: { "@id": ORG_ID },
          },
        })),
      },
      buildFaqNode(faqs),
      buildBreadcrumbList([
        { name: "الرئيسية", path: "/" },
        { name: "الباقات القانونية", path: "/legal-packages" },
      ]),
    ],
  };
}

export function getContactStructuredData(faqs: FaqItem[]) {
  const url = absoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: `تواصل معنا | ${SITE_NAME}`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
        inLanguage: "ar-SA",
      },
      buildFaqNode(faqs),
      buildBreadcrumbList([
        { name: "الرئيسية", path: "/" },
        { name: "تواصل معنا", path: "/contact" },
      ]),
    ],
  };
}

export function getTeamStructuredData() {
  const url = absoluteUrl("/team");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildLawyerNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `فريق العمل | ${SITE_NAME}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "ar-SA",
      },
      {
        "@type": "ItemList",
        name: "فريق العمل",
        itemListElement: TEAM_MEMBERS.map((member, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Person",
            name: member.name,
            jobTitle: member.role,
            ...(member.bio ? { description: member.bio } : {}),
            worksFor: { "@id": ORG_ID },
          },
        })),
      },
      buildBreadcrumbList([
        { name: "الرئيسية", path: "/" },
        { name: "فريق العمل", path: "/team" },
      ]),
    ],
  };
}
