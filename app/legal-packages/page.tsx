import type { Metadata } from "next";
import { CtaBanner } from "@/app/components/CtaBanner";
import { FaqSection } from "@/app/components/FaqSection";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { JsonLd } from "@/app/components/JsonLd";
import { PackagesPageView } from "@/app/components/PackagesPageView";
import { PageBanner } from "@/app/components/PageBanner";
import { FAQS_PACKAGES } from "@/app/data/lawFirm";
import { buildPageMetadata } from "@/app/lib/site";
import { getPackagesStructuredData } from "@/app/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "الباقات القانونية",
  description:
    "أربع باقات قانونية مرتبة بحسب مرحلة احتياجك: باقة الرأي، باقة البيان، باقة الإجراء، وباقة التمثيل الكامل في المملكة العربية السعودية.",
  path: "/legal-packages",
  keywords: [
    "الباقات القانونية",
    "باقة الرأي",
    "باقة البيان",
    "باقة الإجراء",
    "باقة التمثيل",
    "التمثيل القانوني",
    "استشارات قانونية في السعودية",
  ],
});

export default function LegalPackagesPage() {
  return (
    <>
      <JsonLd data={getPackagesStructuredData(FAQS_PACKAGES)} />
      <Header />
      <main id="top">
        <PageBanner
          title="الباقات القانونية"
          lead="أربع باقات مرتبة بحسب مرحلة احتياجك، من الرأي القانوني حتى التمثيل الكامل. تُحدد التفاصيل والتكلفة بالاتفاق مع المكتب."
          breadcrumbs={[
            { label: "الرئيسية", href: "/" },
            { label: "الباقات القانونية" },
          ]}
        />
        <PackagesPageView />
        <FaqSection
          title="أسئلة شائعة حول الباقات القانونية"
          lead="إجابات واضحة حول نطاق الباقات وآلية تحديد الخدمة المناسبة."
          items={FAQS_PACKAGES}
        />
        <CtaBanner ctaHref="/contact" />
      </main>
      <Footer />
    </>
  );
}
