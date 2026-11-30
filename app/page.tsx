import type { Metadata } from "next";
import { AboutSection } from "@/app/components/AboutSection";
import { ConsultationProvider } from "@/app/components/ConsultationContext";
import { ContactSection } from "@/app/components/ContactSection";
import { CtaBanner } from "@/app/components/CtaBanner";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { HeroSection } from "@/app/components/HeroSection";
import { JsonLd } from "@/app/components/JsonLd";
import { PackagesSection } from "@/app/components/PackagesSection";
import { ServicesSection } from "@/app/components/ServicesSection";
import { StepsSection } from "@/app/components/StepsSection";
import { WhySection } from "@/app/components/WhySection";
import { SITE_NAME, buildPageMetadata } from "@/app/lib/site";
import { getHomeStructuredData } from "@/app/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_NAME} | مكتب محاماة واستشارات قانونية في السعودية`,
  absoluteTitle: true,
  description:
    "مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في جدة والرياض، المملكة العربية السعودية. نقدم الاستشارات القانونية، الدعاوى والمذكرات، العقود والمطالبات، الترافع والتمثيل القانوني، وطلبات التنفيذ.",
  path: "/",
  keywords: [
    "مشاري الثبيتي للمحاماة والاستشارات القانونية",
    "مكتب محاماة",
    "محامي في السعودية",
    "محامي جدة",
    "محامي الرياض",
    "استشارات قانونية",
    "خدمات قانونية",
    "محاماة واستشارات قانونية",
  ],
});

export default function Home() {
  return (
    <ConsultationProvider>
      <JsonLd data={getHomeStructuredData()} />
      <Header />
      <main id="top">
        <HeroSection />
        <ServicesSection />
        <PackagesSection />
        <AboutSection />
        <WhySection />
        <StepsSection />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
    </ConsultationProvider>
  );
}
