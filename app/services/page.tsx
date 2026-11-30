import type { Metadata } from "next";
import { CtaBanner } from "@/app/components/CtaBanner";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { JsonLd } from "@/app/components/JsonLd";
import { PageBanner } from "@/app/components/PageBanner";
import { ServicesPageView } from "@/app/components/ServicesPageView";
import { buildPageMetadata } from "@/app/lib/site";
import { getServicesStructuredData } from "@/app/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "الخدمات القانونية",
  description:
    "خدمات قانونية متخصصة تغطي الاستشارات القانونية، إعداد الدعاوى والمذكرات، صياغة العقود والمطالبات، التفاوض والتواصل القانوني، الترافع والتمثيل، وطلبات التنفيذ في السعودية.",
  path: "/services",
  keywords: [
    "الخدمات القانونية",
    "استشارات قانونية",
    "صياغة العقود",
    "الدعاوى والمذكرات",
    "الترافع والتمثيل القانوني",
    "طلبات التنفيذ",
    "التفاوض القانوني",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={getServicesStructuredData()} />
      <Header />
      <main id="top">
        <PageBanner
          title="الخدمات القانونية"
          lead="خدمات تغطي الرأي القانوني، والإجراءات، والعقود، والترافع أمام الجهات القضائية."
          breadcrumbs={[
            { label: "الرئيسية", href: "/" },
            { label: "الخدمات القانونية" },
          ]}
        />
        <ServicesPageView />
        <CtaBanner ctaHref="/contact" />
      </main>
      <Footer />
    </>
  );
}
