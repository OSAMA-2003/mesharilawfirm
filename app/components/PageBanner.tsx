"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/app/components/MotionPrimitives";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  lead?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({ title, lead, breadcrumbs }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-gold/40 bg-forest pt-[136px] pb-[72px] text-white max-[860px]:pt-[116px] max-[860px]:pb-[54px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(162,143,66,0.14),transparent_60%)]"
      />
      <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-40px))]">
        <motion.nav
          aria-label="مسار التنقل"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="mb-5 flex flex-wrap items-center gap-2 text-[0.88rem] text-[#c9cdbf]"
        >
          {breadcrumbs.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-gold-l">
                  /
                </span>
              )}
              {item.href ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-gold-l"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-gold-l">{item.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE, delay: 0.08 }}
          className="mb-5 h-[2px] w-14 origin-right bg-gold"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE, delay: 0.14 }}
          className="m-0 text-[clamp(2rem,4.4vw,3.1rem)] font-bold leading-[1.25]"
        >
          {title}
        </motion.h1>

        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE, delay: 0.24 }}
            className="mt-4 mb-0 max-w-[56ch] text-[1.05rem] text-[#c9cdbf]"
          >
            {lead}
          </motion.p>
        )}
      </div>
    </section>
  );
}
