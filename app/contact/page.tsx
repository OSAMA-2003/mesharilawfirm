import type { Metadata } from "next";
import { ContactPageView } from "@/app/components/ContactPageView";
import { FaqSection } from "@/app/components/FaqSection";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { JsonLd } from "@/app/components/JsonLd";
import { PageBanner } from "@/app/components/PageBanner";
import { FAQS_CONTACT } from "@/app/data/lawFirm";
import { buildPageMetadata } from "@/app/lib/site";
import { getContactStructuredData } from "@/app/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "تواصل معنا وطلب استشارة قانونية",
  description:
    "تواصل مع مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في جدة والرياض عبر الهاتف أو واتساب أو نموذج طلب الاستشارة القانونية.",
  path: "/contact",
  keywords: [
    "طلب استشارة قانونية",
    "تواصل مع محامي",
    "محامي جدة",
    "محامي الرياض",
    "رقم مكتب محاماة",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={getContactStructuredData(FAQS_CONTACT)} />
      <Header />
      <main id="top">
        <PageBanner
          title="تواصل معنا"
          lead="تواصل معنا لمناقشة طلبك وتحديد الخدمة القانونية المناسبة."
          breadcrumbs={[
            { label: "الرئيسية", href: "/" },
            { label: "تواصل معنا" },
          ]}
        />
        <ContactPageView />
        <FaqSection
          title="أسئلة شائعة حول التواصل وطلب الاستشارة"
          lead="تفاصيل واضحة حول طريقة إرسال طلبك والخطوات التالية."
          items={FAQS_CONTACT}
          className="bg-ivory2 py-20 max-[860px]:py-14"
        />
      </main>
      <Footer />
    </>
  );
}
