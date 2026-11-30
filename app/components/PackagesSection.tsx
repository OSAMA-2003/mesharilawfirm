"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/app/components/Icons";
import { useConsultation } from "@/app/components/ConsultationContext";
import {
  LUXURY_EASE,
  RevealGrid,
  RevealItem,
  SectionHeadingReveal,
} from "@/app/components/MotionPrimitives";
import { PACKAGES, type PackageItem } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

interface PackagesSectionProps {
  requestHref?: string;
  showAllItems?: boolean;
  hideHeading?: boolean;
}

export function PackagesSection({
  requestHref = "#contact",
  showAllItems = false,
  hideHeading = false,
}: PackagesSectionProps) {
  const { setSelectedService } = useConsultation();
  const [activePackage, setActivePackage] = useState<PackageItem | null>(null);

  useEffect(() => {
    if (!activePackage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePackage(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePackage]);

  const handleRequestPackage = (packageName: string) => {
    setSelectedService(packageName);
    setActivePackage(null);
  };

  return (
    <section
      id="packages"
      className="relative bg-forest py-24 text-white max-[860px]:py-[68px]"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
        {!hideHeading && (
          <SectionHeadingReveal
            title="الباقات القانونية"
            lead="أربع باقات مرتبة بحسب مرحلة احتياجك، من الرأي القانوني حتى التمثيل الكامل. تُحدد التفاصيل والتكلفة بالاتفاق مع المكتب."
            leadClassName="text-[#c9cdbf]"
          />
        )}

        <RevealGrid className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
          {PACKAGES.map((pkg) => (
            <RevealItem key={pkg.name} hoverLift className="h-full">
              <article className="group relative flex h-full flex-col gap-[14px] overflow-hidden border border-[rgba(162,143,66,0.28)] bg-forest2 px-[26px] py-8 transition-colors duration-300 hover:border-gold hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.55)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold-l transition-transform duration-300 group-hover:scale-x-100"
                />
                <Icon
                  name={pkg.icon}
                  className="h-[46px] w-[46px] text-gold-l transition-transform duration-300 group-hover:scale-105"
                />
                <h3 className="m-0 text-[1.4rem] font-semibold leading-[1.35] text-white">
                  {pkg.name}
                </h3>
                <p className="m-0 text-[0.93rem] text-[#c9cdbf]">
                  {pkg.description}
                </p>
                <ul className="my-[6px] mb-[10px] grid list-none gap-2 p-0 text-[0.92rem] text-[#e6e4d2]">
                  {(showAllItems ? pkg.items : pkg.items.slice(0, 3)).map(
                    (item) => (
                      <li
                        key={item}
                        className="relative ps-5 before:absolute before:start-0 before:top-[0.75em] before:h-px before:w-[9px] before:bg-gold-l before:content-['']"
                      >
                        {item}
                      </li>
                    )
                  )}
                </ul>
                {showAllItems && pkg.subItems && (
                  <div className="mb-[10px] border-t border-[rgba(162,143,66,0.22)] pt-3">
                    <p className="mt-0 mb-2 text-[0.84rem] font-medium text-gold-l">
                      اختيار إحدى الخدمات التالية:
                    </p>
                    <ul className="m-0 grid list-none gap-2 p-0 text-[0.88rem] text-[#e6e4d2]">
                      {pkg.subItems.map((sub) => (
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
                <div className="mt-auto grid gap-[10px]">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActivePackage(pkg)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-4 py-[11px] text-[0.93rem] font-medium text-gold-l transition-colors duration-250 hover:bg-gold hover:text-white"
                  >
                    تفاصيل الباقة
                  </motion.button>
                  {requestHref.startsWith("#") ? (
                    <motion.a
                      href={requestHref}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleRequestPackage(pkg.name)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-4 py-[11px] text-[0.93rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                    >
                      طلب الباقة
                    </motion.a>
                  ) : (
                    <MotionLink
                      href={requestHref}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleRequestPackage(pkg.name)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-4 py-[11px] text-[0.93rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                    >
                      طلب الباقة
                    </MotionLink>
                  )}
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGrid>
      </div>

      <AnimatePresence>
        {activePackage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setActivePackage(null);
              }
            }}
            className="fixed inset-0 z-[70] grid place-items-center bg-[#0a120e]/75 p-[14px] backdrop-blur-[4px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="max-h-[88vh] w-[min(640px,100%)] overflow-hidden border border-gold bg-ivory text-ink shadow-2xl"
            >
              <div className="flex items-start justify-between gap-[14px] bg-forest px-[30px] py-[26px] text-white">
                <div>
                  <h3
                    id="dialog-title"
                    className="m-0 text-[1.5rem] font-semibold leading-[1.35]"
                  >
                    {activePackage.name}
                  </h3>
                  <p className="mt-1 mb-0 text-[0.92rem] text-[#c9cdbf]">
                    {activePackage.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePackage(null)}
                  aria-label="إغلاق"
                  className="cursor-pointer border-0 bg-transparent text-[1.8rem] leading-none text-white transition-colors hover:text-gold-l"
                >
                  ×
                </button>
              </div>

              <div className="max-h-[calc(88vh-160px)] overflow-auto px-[30px] pt-[26px] pb-[30px]">
                <h4 className="mt-0 mb-2 font-semibold text-gold-d">
                  تشمل الباقة
                </h4>
                <ul className="m-0 grid gap-[7px] ps-5 marker:text-gold">
                  {activePackage.items.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.08 + idx * 0.03,
                        ease: LUXURY_EASE,
                      }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>

                {activePackage.subItems && (
                  <>
                    <h4 className="mt-[18px] mb-2 font-semibold text-gold-d">
                      اختيار إحدى الخدمات التالية
                    </h4>
                    <ul className="m-0 grid gap-[7px] ps-5 marker:text-gold">
                      {activePackage.subItems.map((sub, idx) => (
                        <motion.li
                          key={sub}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.2 + idx * 0.04,
                            ease: LUXURY_EASE,
                          }}
                        >
                          {sub}
                        </motion.li>
                      ))}
                    </ul>
                  </>
                )}

                {requestHref.startsWith("#") ? (
                  <motion.a
                    href={requestHref}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRequestPackage(activePackage.name)}
                    className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                  >
                    طلب الباقة
                  </motion.a>
                ) : (
                  <MotionLink
                    href={requestHref}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRequestPackage(activePackage.name)}
                    className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                  >
                    طلب الباقة
                  </MotionLink>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
