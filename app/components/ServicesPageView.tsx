"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useConsultation } from "@/app/components/ConsultationContext";
import { Icon } from "@/app/components/Icons";
import {
  LUXURY_EASE,
  RevealBlock,
  SectionHeadingReveal,
} from "@/app/components/MotionPrimitives";
import { PACKAGES, SERVICES } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

const FILTER_TABS = ["الكل", ...SERVICES.map((svc) => svc.title)] as const;

export function ServicesPageView() {
  const { setSelectedService } = useConsultation();
  const [selectedFilter, setSelectedFilter] = useState<string>("الكل");

  const filteredServices =
    selectedFilter === "الكل"
      ? SERVICES
      : SERVICES.filter((svc) => svc.title === selectedFilter);

  return (
    <>
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          {/* Service-type interactive filter bar */}
          <RevealBlock className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#e8e6d4] pb-6">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="تصفية حسب نوع الخدمة"
            >
              {FILTER_TABS.map((tab) => {
                const active = selectedFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(tab)}
                    className={`relative cursor-pointer rounded-[2px] border px-4 py-2 text-[0.92rem] font-medium transition-colors duration-200 ${
                      active
                        ? "border-gold text-white"
                        : "border-[#d9d6bf] bg-white text-ink hover:border-gold hover:text-gold-d"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-filter-pill"
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="absolute inset-0 -z-0 bg-gold"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-[0.88rem] text-mute">
              عرض {filteredServices.length} من {SERVICES.length} خدمات
            </span>
          </RevealBlock>

          {/* Detailed 2-column Service Cards with Package Deliverables Preview */}
          <motion.div
            layout
            className="grid grid-cols-2 gap-6 max-[860px]:grid-cols-1"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => {
                const serviceIndex =
                  SERVICES.findIndex((s) => s.slug === service.slug) + 1;
                const pkg =
                  PACKAGES.find((p) => p.name === service.packageName) ??
                  PACKAGES[0];

                return (
                  <motion.article
                    key={service.slug}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease: LUXURY_EASE }}
                    whileHover={{ y: -4 }}
                    className="group relative flex flex-col border border-[#e8e6d4] bg-white p-8 transition-colors duration-300 hover:border-gold hover:shadow-[0_16px_36px_-20px_rgba(45,45,45,0.18)] max-[600px]:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="grid h-14 w-14 flex-none place-items-center border border-gold/40 bg-ivory">
                          <Icon
                            name={service.icon}
                            className="h-8 w-8 text-gold-d transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div>
                          <span className="block font-inter text-[0.78rem] font-medium text-gold-d">
                            0{serviceIndex}
                          </span>
                          <h2 className="m-0 text-[1.3rem] font-semibold leading-[1.3] text-ink">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <span className="border border-gold/40 bg-ivory2 px-3 py-1 text-[0.8rem] font-medium text-gold-d">
                        {pkg.name}
                      </span>
                    </div>

                    <p className="mt-4 mb-5 text-[0.98rem] text-mute">
                      {service.description}
                    </p>

                    <div className="mb-6 border-t border-line pt-4">
                      <span className="mb-2.5 block text-[0.84rem] font-semibold text-gold-d">
                        تشمل الباقة المرتبطة ({pkg.name}):
                      </span>
                      <ul className="m-0 grid list-none gap-2 p-0 text-[0.9rem] text-ink/90">
                        {pkg.items.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="relative ps-5 before:absolute before:start-0 before:top-[0.75em] before:h-px before:w-[9px] before:bg-gold before:content-['']"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-3 border-t border-[#e8e6d4] pt-5">
                      <Link
                        href="/legal-packages"
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-4 py-[11px] text-[0.92rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                      >
                        عرض تفاصيل الباقة ←
                      </Link>
                      <MotionLink
                        href="/contact"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedService(pkg.name)}
                        className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-gold bg-transparent px-4 py-[11px] text-[0.92rem] font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white"
                      >
                        طلب الباقة
                      </MotionLink>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <p className="mt-6 mb-0 text-[0.82rem] text-mute">
            * نصوص الخدمات قابلة للتعديل، وتُستكمل بمجالات الممارسة المعتمدة
            لدى المكتب.
          </p>
        </div>
      </section>

      {/* Service-to-Package Quick Reference */}
      <section className="bg-ivory2 py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="الباقات القانونية"
            lead="أربع باقات مرتبة بحسب مرحلة احتياجك، من الرأي القانوني حتى التمثيل الكامل."
          />

          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
            {PACKAGES.map((pkg) => {
              const linkedServices = SERVICES.filter(
                (s) => s.packageName === pkg.name
              );
              return (
                <div
                  key={pkg.name}
                  className="flex flex-col border border-[#e8e6d4] bg-white p-6"
                >
                  <Icon name={pkg.icon} className="h-9 w-9 text-gold-d" />
                  <h3 className="mt-4 mb-1.5 text-[1.15rem] font-semibold">
                    {pkg.name}
                  </h3>
                  <p className="m-0 text-[0.88rem] text-mute">
                    {pkg.description}
                  </p>
                  <div className="mt-4 border-t border-line pt-3">
                    <span className="mb-2 block text-[0.78rem] font-semibold text-gold-d">
                      الخدمات المرتبطة:
                    </span>
                    <ul className="m-0 grid list-none gap-1.5 p-0 text-[0.88rem]">
                      {linkedServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="text-ink transition-colors hover:text-gold-d"
                          >
                            • {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/legal-packages"
                    className="mt-auto pt-5 text-[0.88rem] font-medium text-gold-d transition-colors hover:text-gold"
                  >
                    تفاصيل الباقة ←
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
