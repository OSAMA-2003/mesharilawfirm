import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/app/components/CtaBanner";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { JsonLd } from "@/app/components/JsonLd";
import { PageBanner } from "@/app/components/PageBanner";
import { ServiceDetailView } from "@/app/components/ServiceDetailView";
import { PACKAGES, SERVICES } from "@/app/data/lawFirm";
import { buildPageMetadata } from "@/app/lib/site";
import { getServiceDetailStructuredData } from "@/app/lib/structured-data";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "الخدمات القانونية",
    };
  }

  return buildPageMetadata({
    title: service.title,
    description: `${service.description} متوفرة ضمن ${service.packageName} لدى مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في السعودية.`,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      service.packageName,
      "خدمات قانونية في السعودية",
      "مكتب مشاري الثبيتي للمحاماة",
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedPackage =
    PACKAGES.find((pkg) => pkg.name === service.packageName) ?? PACKAGES[0];
  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={getServiceDetailStructuredData(service, relatedPackage)} />
      <Header />
      <main id="top">
        <PageBanner
          title={service.title}
          lead={service.description}
          breadcrumbs={[
            { label: "الرئيسية", href: "/" },
            { label: "الخدمات القانونية", href: "/services" },
            { label: service.title },
          ]}
        />
        <ServiceDetailView
          service={service}
          relatedPackage={relatedPackage}
          otherServices={otherServices}
        />
        <CtaBanner ctaHref="/contact" />
      </main>
      <Footer />
    </>
  );
}
