import type { Metadata } from "next";
import { CtaBanner } from "@/app/components/CtaBanner";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { JsonLd } from "@/app/components/JsonLd";
import { PageBanner } from "@/app/components/PageBanner";
import { TeamPageView } from "@/app/components/TeamPageView";
import { buildPageMetadata } from "@/app/lib/site";
import { getTeamStructuredData } from "@/app/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "فريق العمل",
  description:
    "تعرف على فريق المحامين والمستشارين القانونيين في مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في جدة والرياض.",
  path: "/team",
  keywords: [
    "فريق العمل",
    "محامون ومستشارون في السعودية",
    "مشاري عبدالرحمن مطر الثبيتي",
    "مكتب مشاري الثبيتي للمحاماة",
  ],
});

export default function TeamPage() {
  return (
    <>
      <JsonLd data={getTeamStructuredData()} />
      <Header />
      <main id="top">
        <PageBanner
          title="فريق العمل"
          lead="يضم المكتب فريقاً من المحامين والمستشارين ذوي الخبرة العالية في مختلف التخصصات القانونية."
          breadcrumbs={[
            { label: "الرئيسية", href: "/" },
            { label: "فريق العمل" },
          ]}
        />
        <TeamPageView />
        <CtaBanner ctaHref="/contact" />
      </main>
      <Footer />
    </>
  );
}
