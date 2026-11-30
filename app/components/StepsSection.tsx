"use client";

import { motion } from "framer-motion";
import {
  LUXURY_EASE,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";
import { STEPS } from "@/app/data/lawFirm";

export function StepsSection() {
  return (
    <section className="py-24 max-[860px]:py-[68px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
        <SectionHeadingReveal title="كيف نعمل" />

        <ol className="relative m-0 grid list-none grid-cols-4 p-0 max-[860px]:grid-cols-1 max-[860px]:gap-[6px]">
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1;

            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: LUXURY_EASE,
                }}
                className="relative pe-[18px] ps-0 max-[860px]:ps-[66px] max-[860px]:pe-0 max-[860px]:pb-7"
              >
                {!isLast && (
                  <>
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 + index * 0.14,
                        ease: LUXURY_EASE,
                      }}
                      className="absolute top-[23px] start-[46px] end-0 h-px origin-right bg-line max-[860px]:hidden"
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 + index * 0.14,
                        ease: LUXURY_EASE,
                      }}
                      className="absolute top-[46px] bottom-0 start-[23px] hidden w-px origin-top bg-line max-[860px]:block"
                    />
                  </>
                )}

                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.85, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.12,
                    ease: LUXURY_EASE,
                  }}
                  className="relative z-10 grid h-[46px] w-[46px] place-items-center border border-gold bg-ivory font-inter text-[1.05rem] font-medium text-gold-d max-[860px]:absolute max-[860px]:start-0 max-[860px]:top-0"
                >
                  {index + 1}
                </motion.span>
                <h3 className="mt-[18px] mb-[6px] max-w-[16ch] text-[1.05rem] font-semibold leading-[1.35] max-[860px]:mt-0 max-[860px]:max-w-none max-[860px]:pt-2">
                  {step.title}
                </h3>
                <p className="m-0 max-w-[24ch] text-[0.9rem] text-mute max-[860px]:max-w-none">
                  {step.description}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
