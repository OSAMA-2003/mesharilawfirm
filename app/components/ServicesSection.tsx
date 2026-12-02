"use client";

import Link from "next/link";
import { Icon } from "@/app/components/Icons";
import {
  RevealGrid,
  RevealItem,
  SectionHeadingReveal,
} from "@/app/components/MotionPrimitives";
import { SERVICES } from "@/app/data/lawFirm";

interface ServicesSectionProps {
  detailMode?: boolean;
  hideHeading?: boolean;
}

export function ServicesSection({
  detailMode = false,
  hideHeading = false,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-24 max-[860px]:py-[68px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
        {!hideHeading && (
          <SectionHeadingReveal
            title="الخدمات القانونية"
            lead="خدمات تغطي الرأي القانوني، والإجراءات، والعقود، والترافع أمام الجهات القضائية."
          />
        )}

        <RevealGrid className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
          {SERVICES.map((service) => (
            <RevealItem key={service.title} hoverLift className="h-full">
              <article className="group relative flex h-full flex-col gap-[10px] overflow-hidden border border-[#e8e6d4] bg-white px-[26px] py-[30px] transition-colors duration-300 hover:border-gold hover:shadow-[0_14px_34px_-18px_rgba(45,45,45,0.18)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                />
                <Icon
                  name={service.icon}
                  className="h-[46px] w-[46px] text-gold-d transition-transform duration-300 group-hover:scale-105"
                />
                <h3 className="m-0 text-[1.15rem] font-semibold leading-[1.35]">
                  {service.title}
                </h3>
                <p className="m-0 text-[0.95rem] text-mute">
                  {service.description}
                </p>
                {detailMode ? (
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-[0.92rem] font-medium text-gold-d transition-all duration-200 group-hover:-translate-x-1 group-hover:text-gold"
                    >
                      عرض الخدمة ←
                    </Link>
                    <Link
                      href="/legal-packages"
                      className="text-[0.84rem] text-mute transition-colors hover:text-gold-d"
                    >
                      {service.packageName}
                    </Link>
                  </div>
                ) : (
                  <a
                    href="#packages"
                    className="mt-auto inline-flex items-center gap-1 text-[0.92rem] font-medium text-gold-d transition-all duration-200 group-hover:-translate-x-1 group-hover:text-gold"
                  >
                    {service.linkLabel}
                  </a>
                )}
              </article>
            </RevealItem>
          ))}
        </RevealGrid>

        <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-[0.8rem] text-mute">
            * نصوص الخدمات قابلة للتعديل، وتُستكمل بمجالات الممارسة المعتمدة لدى
            المكتب.
          </p>
          {!detailMode && (
            <Link
              href="/services"
              className="text-[0.9rem] font-medium text-gold-d transition-colors hover:text-gold"
            >
              عرض كافة الخدمات القانونية ←
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
