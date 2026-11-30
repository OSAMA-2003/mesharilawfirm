"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";

const MotionLink = motion.create(Link);

interface CtaBannerProps {
  ctaHref?: string;
}

export function CtaBanner({ ctaHref = "#contact" }: CtaBannerProps) {
  return (
    <div className="relative overflow-hidden border-y border-gold bg-forest py-[84px] text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(162,143,66,0.14),transparent_65%)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="relative z-10 mx-auto w-[min(1160px,calc(100%-40px))]"
      >
        <h2 className="m-0 text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.35]">
          هل تحتاج إلى استشارة قانونية؟
        </h2>
        <p className="mx-auto mt-[14px] mb-[30px] max-w-[46ch] text-[#c9cdbf]">
          تواصل معنا لمناقشة طلبك وتحديد الخدمة القانونية المناسبة.
        </p>
        {ctaHref.startsWith("#") ? (
          <motion.a
            href={ctaHref}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: LUXURY_EASE }}
            className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -start-full w-1/2 skew-x-[-20deg] bg-white/20 transition-all duration-700 group-hover:start-[140%]"
            />
            <span className="relative">اطلب استشارة قانونية</span>
          </motion.a>
        ) : (
          <MotionLink
            href={ctaHref}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: LUXURY_EASE }}
            className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -start-full w-1/2 skew-x-[-20deg] bg-white/20 transition-all duration-700 group-hover:start-[140%]"
            />
            <span className="relative">اطلب استشارة قانونية</span>
          </MotionLink>
        )}
      </motion.div>
    </div>
  );
}
