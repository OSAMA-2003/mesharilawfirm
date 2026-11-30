import type { Metadata } from "next";
import { AboutPageView } from "@/app/components/AboutPageView";
import { CtaBanner } from "@/app/components/CtaBanner";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { JsonLd } from "@/app/components/JsonLd";
import { PageBanner } from "@/app/components/PageBanner";
import { buildPageMetadata } from "@/app/lib/site";
import { getAboutStructuredData } from "@/app/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "من نحن — المحامي مشاري عبدالرحمن الثبيتي",
  description:
    "تعرف على مكتب مشاري عبدالرحمن مطر الثبيتي للمحاماة والاستشارات القانونية في جدة والرياض، رقم الترخيص 40178، ومنهجية العمل القائمة على الوضوح والاحترافية والسرية والالتزام.",
  path: "/about",
  keywords: [
    "مشاري عبدالرحمن مطر الثبيتي",
    "مكتب محاماة في السعودية",
    "محامي مرخص 40178",
    "من نحن مكتب مشاري الثبيتي",
    "محامي جدة والرياض",
  ],
  image: {
    url: "/about.png",
    width: 1000,
    height: 1250,
    alt: "المحامي والمستشار القانوني مشاري عبدالرحمن مطر الثبيتي",
  },
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getAboutStructuredData()} />
      <Header />
      <main id="top">
        <PageBanner
          title="من نحن"
          lead="الوضوح في المشورة، والاحترافية في الإجراء، والالتزام في التعامل."
          breadcrumbs={[
            { label: "الرئيسية", href: "/" },
            { label: "من نحن" },
          ]}
        />
        <AboutPageView />
        <CtaBanner ctaHref="/contact" />
      </main>
      <Footer />
    </>
  );
}
