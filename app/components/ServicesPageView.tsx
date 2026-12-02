"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
  ADDITIONAL_SERVICES,
  CORPORATE_LEGAL_TASKS,
  PACKAGES,
  SPECIALIZED_SERVICES,
} from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

type CategoryFilter = "all" | "specialized" | "corporate" | "additional";

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "specialized", label: "الخدمات القانونية" },
  { id: "corporate", label: "المهام القانونية للشركات والمؤسسات" },
  { id: "additional", label: "خدمات إضافية" },
];

export function ServicesPageView() {
  const { setSelectedService } = useConsultation();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");

  const showSpecialized =
    selectedCategory === "all" || selectedCategory === "specialized";
  const showCorporate =
    selectedCategory === "all" || selectedCategory === "corporate";
  const showAdditional =
    selectedCategory === "all" || selectedCategory === "additional";

  return (
    <>
      {/* Category Filter Bar */}
      <section className="pt-14 pb-4">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <RevealBlock className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8e6d4] pb-6">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="تصفية حسب القسم"
            >
              {FILTER_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`relative cursor-pointer rounded-[2px] border px-4 py-2 text-[0.92rem] font-medium transition-colors duration-200 ${
                      active
                        ? "border-gold text-white"
                        : "border-[#d9d6bf] bg-white text-ink hover:border-gold hover:text-gold-d"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-category-pill"
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="absolute inset-0 -z-0 bg-gold"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      <AnimatePresence mode="sync">
        {/* 1. Core Legal Services (10 items) */}
        {showSpecialized && (
          <motion.section
            key="specialized-section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="pt-10 pb-20 max-[860px]:pb-14"
          >
            <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
              <SectionHeadingReveal
                title="الخدمات القانونية المتخصصة"
                lead="حلول قانونية متكاملة تغطي التقاضي والاستشارات والشركات والعقود والتحصيل والعقارات والموارد البشرية."
                className="mb-10"
              />

              <div className="grid grid-cols-2 gap-6 max-[860px]:grid-cols-1">
                {SPECIALIZED_SERVICES.map((service, index) => {
                  const pkg =
                    PACKAGES.find((p) => p.name === service.packageName) ??
                    PACKAGES[0];

                  return (
                    <motion.article
                      key={service.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.45,
                        delay: (index % 4) * 0.05,
                        ease: LUXURY_EASE,
                      }}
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
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <h2 className="m-0 text-[1.22rem] font-semibold leading-[1.35] text-ink">
                              {service.title}
                            </h2>
                          </div>
                        </div>

                        <span className="flex-none border border-gold/40 bg-ivory2 px-3 py-1 text-[0.78rem] font-medium text-gold-d">
                          {pkg.name}
                        </span>
                      </div>

                      <p className="mt-4 mb-6 text-[0.97rem] leading-[1.8] text-mute">
                        {service.description}
                      </p>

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
                          طلب الخدمة
                        </MotionLink>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* 2. Corporate & Institutional Legal Tasks (6 items) */}
        {showCorporate && (
          <motion.section
            key="corporate-section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="bg-ivory2 py-20 max-[860px]:py-14"
          >
            <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
              <SectionHeadingReveal
                title="المهام القانونية الخاصة بالشركات والمؤسسات"
                lead="مهام مؤسسية تضمن سلامة الحوكمة والامتثال وإدارة المخاطر القانونية."
              />

              <RevealGrid className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
                {CORPORATE_LEGAL_TASKS.map((task, idx) => (
                  <RevealItem key={task} hoverLift>
                    <div className="flex h-full items-start gap-4 border border-[#e8e6d4] bg-white p-6 transition-colors duration-300 hover:border-gold">
                      <span className="grid h-10 w-10 flex-none place-items-center border border-gold/40 bg-ivory font-inter text-[0.88rem] font-medium text-gold-d">
                        0{idx + 1}
                      </span>
                      <h3 className="m-0 pt-1.5 text-[1.04rem] font-semibold leading-[1.55] text-ink">
                        {task}
                      </h3>
                    </div>
                  </RevealItem>
                ))}
              </RevealGrid>
            </div>
          </motion.section>
        )}

        {/* 3. Additional Services (4 items) */}
        {showAdditional && (
          <motion.section
            key="additional-section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="py-20 max-[860px]:py-14"
          >
            <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
              <SectionHeadingReveal title="خدمات إضافية" />

              <RevealGrid className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
                {ADDITIONAL_SERVICES.map((item) => (
                  <RevealItem key={item.title} hoverLift>
                    <div className="flex h-full flex-col gap-4 border border-[#e8e6d4] bg-white p-6 transition-colors duration-300 hover:border-gold">
                      <Icon
                        name={item.icon}
                        className="h-10 w-10 text-gold-d"
                      />
                      <h3 className="m-0 text-[1.05rem] font-semibold leading-[1.55] text-ink">
                        {item.title}
                      </h3>
                    </div>
                  </RevealItem>
                ))}
              </RevealGrid>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
