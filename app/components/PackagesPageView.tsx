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
import { CONTACT_INFO, PACKAGES, SERVICES } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

export function PackagesPageView() {
  const { setSelectedService } = useConsultation();

  return (
    <>
      {/* Spacious 2-column Detailed Package Showcase */}
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <RevealGrid className="grid grid-cols-2 gap-7 max-[860px]:grid-cols-1">
            {PACKAGES.map((pkg, index) => {
              const linkedServices = SERVICES.filter(
                (s) => s.packageName === pkg.name
              );

              return (
                <RevealItem key={pkg.name} hoverLift className="h-full">
                  <article className="group relative flex h-full flex-col border border-[#e8e6d4] bg-white p-8 text-ink transition-colors duration-300 hover:border-gold hover:shadow-[0_16px_36px_-20px_rgba(20,35,28,0.16)] max-[600px]:p-6">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="grid h-14 w-14 flex-none place-items-center border border-gold/40 bg-ivory">
                          <Icon name={pkg.icon} className="h-8 w-8 text-gold-d" />
                        </div>
                        <div>
                          <span className="block font-inter text-[0.78rem] font-medium text-gold-d">
                            0{index + 1}
                          </span>
                          <h2 className="m-0 text-[1.45rem] font-semibold leading-[1.3]">
                            {pkg.name}
                          </h2>
                        </div>
                      </div>

                      <span className="border border-gold/35 bg-ivory2 px-3 py-1 text-[0.78rem] font-medium text-gold-d">
                        {pkg.items.length} بنود
                      </span>
                    </div>

                    <p className="mt-4 mb-6 text-[0.98rem] text-mute">
                      {pkg.description}
                    </p>

                    <div className="border-t border-line pt-5">
                      <h3 className="mt-0 mb-3 text-[0.95rem] font-semibold text-gold-d">
                        تشمل الباقة
                      </h3>
                      <ol className="m-0 grid list-none gap-2.5 p-0 text-[0.93rem]">
                        {pkg.items.map((item, itemIdx) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 leading-[1.65]"
                          >
                            <span className="mt-1 font-inter text-[0.75rem] font-medium text-gold-d">
                              {String(itemIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-ink/90">{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {pkg.subItems && (
                      <div className="mt-5 border border-gold/40 bg-ivory2 p-5">
                        <h3 className="mt-0 mb-2.5 text-[0.92rem] font-semibold text-gold-d">
                          اختيار إحدى الخدمات التالية
                        </h3>
                        <ul className="m-0 grid list-none gap-2 p-0 text-[0.9rem] text-ink">
                          {pkg.subItems.map((sub) => (
                            <li
                              key={sub}
                              className="relative ps-5 before:absolute before:start-0 before:top-[0.75em] before:h-px before:w-[9px] before:bg-gold before:content-['']"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {linkedServices.length > 0 && (
                      <div className="mt-6 border-t border-[#e8e6d4] pt-4">
                        <span className="mb-2 block text-[0.8rem] font-medium text-mute">
                          الخدمات المرتبطة:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {linkedServices.map((svc) => (
                            <Link
                              key={svc.slug}
                              href={`/services/${svc.slug}`}
                              className="border border-[#d9d6bf] bg-ivory px-3 py-1 text-[0.82rem] text-ink transition-colors hover:border-gold hover:text-gold-d"
                            >
                              {svc.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-auto flex flex-wrap gap-3 pt-7">
                      <MotionLink
                        href="/contact"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2, ease: LUXURY_EASE }}
                        onClick={() => setSelectedService(pkg.name)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-5 py-3 text-[0.95rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                      >
                        طلب الباقة
                      </MotionLink>
                      <a
                        href={CONTACT_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-gold px-4 py-3 text-[0.92rem] font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white"
                      >
                        واتساب
                      </a>
                    </div>
                  </article>
                </RevealItem>
              );
            })}
          </RevealGrid>
        </div>
      </section>

      {/* Structured Comparison Matrix */}
      <section className="bg-ivory2 py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="مقارنة الباقات القانونية"
            lead="تُحدد التفاصيل والتكلفة بالاتفاق مع المكتب بحسب مرحلة احتياجك."
          />

          <RevealBlock>
            <div className="overflow-x-auto border border-[#e8e6d4] bg-white">
              <table className="w-full min-w-[720px] border-collapse text-start text-[0.93rem]">
                <thead>
                  <tr className="border-b border-gold/40 bg-forest text-white">
                    <th className="px-5 py-4 text-start font-semibold text-gold-l">
                      الباقة
                    </th>
                    <th className="px-5 py-4 text-start font-semibold">
                      الوصف
                    </th>
                    <th className="px-5 py-4 text-start font-semibold">
                      الخدمات المرتبطة
                    </th>
                    <th className="px-5 py-4 text-start font-semibold">
                      نطاق العمل
                    </th>
                    <th className="px-5 py-4 text-start font-semibold">
                      الإجراء
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PACKAGES.map((pkg, idx) => {
                    const linked = SERVICES.filter(
                      (s) => s.packageName === pkg.name
                    );
                    return (
                      <tr
                        key={pkg.name}
                        className={`border-b border-[#e8e6d4] last:border-b-0 ${
                          idx % 2 === 1 ? "bg-ivory/60" : "bg-white"
                        }`}
                      >
                        <td className="px-5 py-5 align-top font-semibold text-ink">
                          <div className="flex items-center gap-2.5">
                            <Icon
                              name={pkg.icon}
                              className="h-5 w-5 flex-none text-gold-d"
                            />
                            <span>{pkg.name}</span>
                          </div>
                        </td>
                        <td className="max-w-[26ch] px-5 py-5 align-top text-mute">
                          {pkg.description}
                        </td>
                        <td className="px-5 py-5 align-top">
                          <div className="flex flex-col gap-1">
                            {linked.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="text-gold-d transition-colors hover:text-gold"
                              >
                                {s.title}
                              </Link>
                            ))}
                          </div>
                        </td>
                        <td className="px-5 py-5 align-top text-ink">
                          {pkg.items.length} بنود
                          {pkg.subItems
                            ? ` + ${pkg.subItems.length} خيارات إضافية`
                            : ""}
                        </td>
                        <td className="px-5 py-5 align-top">
                          <Link
                            href="/contact"
                            onClick={() => setSelectedService(pkg.name)}
                            className="inline-flex whitespace-nowrap rounded-[2px] border border-gold bg-gold px-4 py-2 text-[0.85rem] font-medium text-white transition-colors hover:border-gold-d hover:bg-gold-d"
                          >
                            طلب الباقة
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
