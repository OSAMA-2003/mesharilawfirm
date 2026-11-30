"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useConsultation } from "@/app/components/ConsultationContext";
import { Icon } from "@/app/components/Icons";
import {
  LUXURY_EASE,
  RevealBlock,
  RevealGrid,
  RevealItem,
  SectionHeadingReveal,
} from "@/app/components/MotionPrimitives";
import {
  CONTACT_INFO,
  STEPS,
  type PackageItem,
  type ServiceItem,
} from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

interface ServiceDetailViewProps {
  service: ServiceItem;
  relatedPackage: PackageItem;
  otherServices: ServiceItem[];
}

export function ServiceDetailView({
  service,
  relatedPackage,
  otherServices,
}: ServiceDetailViewProps) {
  const { setSelectedService } = useConsultation();

  return (
    <>
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-[1.15fr_1fr] items-start gap-12 max-[860px]:grid-cols-1 max-[860px]:gap-9">
          {/* Main Column: Service Overview + 4-Step Execution Flow */}
          <div className="space-y-8">
            <RevealBlock>
              <div className="border border-[#e8e6d4] bg-white p-9 max-[600px]:p-6">
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 flex-none place-items-center border border-gold/40 bg-ivory">
                    <Icon
                      name={service.icon}
                      className="h-8 w-8 text-gold-d"
                    />
                  </div>
                  <div>
                    <span className="block text-[0.8rem] font-medium text-gold-d">
                      {relatedPackage.name}
                    </span>
                    <h2 className="m-0 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.35]">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-5 mb-0 text-[1.06rem] leading-[1.9] text-mute">
                  {service.description}
                </p>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="m-0 border-s-[3px] border-gold ps-[14px] text-[0.98rem] font-medium text-gold-d">
                    الوضوح في المشورة، والاحترافية في الإجراء، والالتزام في
                    التعامل.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MotionLink
                    href="/contact"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    onClick={() => setSelectedService(relatedPackage.name)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d max-[600px]:flex-1"
                  >
                    طلب الباقة
                  </MotionLink>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[22px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white max-[600px]:flex-1"
                  >
                    محادثة مباشرة
                  </a>
                </div>
              </div>
            </RevealBlock>

            {/* Compact 2x2 Execution Workflow inside main column */}
            <RevealBlock delay={0.08}>
              <div className="border border-[#e8e6d4] bg-ivory2 p-8 max-[600px]:p-6">
                <h3 className="mt-0 mb-6 border-s-[3px] border-gold ps-3 text-[1.2rem] font-semibold text-ink">
                  كيف نعمل
                </h3>
                <div className="grid grid-cols-2 gap-4 max-[600px]:grid-cols-1">
                  {STEPS.map((step, idx) => (
                    <div
                      key={step.title}
                      className="border border-[#e8e6d4] bg-white p-5"
                    >
                      <span className="inline-grid h-8 w-8 place-items-center border border-gold font-inter text-[0.82rem] font-medium text-gold-d">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-3 mb-1 text-[0.98rem] font-semibold text-ink">
                        {step.title}
                      </h4>
                      <p className="m-0 text-[0.88rem] text-mute">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Sticky Dark Forest Package Scope Sidebar */}
          <RevealBlock delay={0.1} className="min-[861px]:sticky min-[861px]:top-24">
            <div className="border border-gold/40 bg-forest p-9 text-white max-[600px]:p-6">
              <div className="flex items-center justify-between gap-4">
                <Icon
                  name={relatedPackage.icon}
                  className="h-[44px] w-[44px] text-gold-l"
                />
                <span className="border border-gold/45 bg-forest2 px-3 py-1 text-[0.8rem] text-gold-l">
                  الباقة المرتبطة
                </span>
              </div>

              <h3 className="mt-4 mb-2 text-[1.45rem] font-semibold text-white">
                {relatedPackage.name}
              </h3>
              <p className="m-0 text-[0.95rem] text-[#c9cdbf]">
                {relatedPackage.description}
              </p>

              <h4 className="mt-6 mb-3 text-[0.98rem] font-semibold text-gold-l">
                تشمل الباقة
              </h4>
              <ol className="m-0 grid list-none gap-2.5 p-0 text-[0.93rem] text-[#e6e4d2]">
                {relatedPackage.items.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 font-inter text-[0.76rem] font-medium text-gold-l">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              {relatedPackage.subItems && (
                <div className="mt-6 border border-gold/35 bg-forest2 p-4">
                  <h4 className="mt-0 mb-2.5 text-[0.94rem] font-semibold text-gold-l">
                    اختيار إحدى الخدمات التالية
                  </h4>
                  <ul className="m-0 grid list-none gap-2 p-0 text-[0.9rem] text-[#e6e4d2]">
                    {relatedPackage.subItems.map((sub) => (
                      <li
                        key={sub}
                        className="relative ps-5 before:absolute before:start-0 before:top-[0.75em] before:h-px before:w-[9px] before:bg-gold-l before:content-['']"
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 grid gap-2.5">
                <MotionLink
                  href="/contact"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedService(relatedPackage.name)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-gold bg-gold px-4 py-[11px] text-[0.95rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                >
                  طلب الباقة
                </MotionLink>
                <MotionLink
                  href="/legal-packages"
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-gold bg-transparent px-4 py-[11px] text-[0.93rem] font-medium text-gold-l transition-colors duration-250 hover:bg-gold hover:text-white"
                >
                  مقارنة جميع الباقات
                </MotionLink>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Other Legal Services */}
      <section className="bg-ivory2 py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="خدمات قانونية أخرى"
            lead="خدمات تغطي الرأي القانوني، والإجراءات، والعقود، والترافع أمام الجهات القضائية."
          />

          <RevealGrid className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
            {otherServices.map((item) => (
              <RevealItem key={item.slug} hoverLift className="h-full">
                <article className="group relative flex h-full flex-col gap-[10px] overflow-hidden border border-[#e8e6d4] bg-white px-[26px] py-[30px] transition-colors duration-300 hover:border-gold">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      name={item.icon}
                      className="h-[42px] w-[42px] text-gold-d"
                    />
                    <span className="text-[0.78rem] text-mute">
                      {item.packageName}
                    </span>
                  </div>
                  <h3 className="m-0 text-[1.15rem] font-semibold leading-[1.35]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[0.95rem] text-mute">
                    {item.description}
                  </p>
                  <Link
                    href={`/services/${item.slug}`}
                    className="mt-auto inline-flex items-center gap-1 text-[0.92rem] font-medium text-gold-d transition-all duration-200 group-hover:-translate-x-1 group-hover:text-gold"
                  >
                    عرض الخدمة ←
                  </Link>
                </article>
              </RevealItem>
            ))}
          </RevealGrid>
        </div>
      </section>
    </>
  );
}
