"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { LUXURY_EASE } from "@/app/components/MotionPrimitives";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest pt-[120px] pb-[90px] text-white"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.12, opacity: 0.65 }}
        animate={{ scale: 1.04, opacity: 1 }}
        transition={{ duration: 1.4, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/hero.jpg"
          alt="مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في المملكة العربية السعودية"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-left min-[861px]:block"
        />
        <Image
          src="/hero-mobile.png"
          alt="مكتب مشاري الثبيتي للمحاماة والاستشارات القانونية في المملكة العربية السعودية"
          fill
          priority
          sizes="100vw"
          className="block object-cover object-center min-[861px]:hidden"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(270deg,rgba(14,26,20,0.78)_0%,rgba(14,26,20,0.55)_45%,rgba(14,26,20,0.05)_80%)] max-[860px]:bg-[linear-gradient(0deg,rgba(14,26,20,0.9)_0%,rgba(14,26,20,0.62)_60%,rgba(14,26,20,0.35)_100%)]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-[min(1160px,calc(100%-40px))]"
      >
        <div className="max-w-[560px]">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE, delay: 0.1 }}
            className="mb-[26px] h-[2px] w-16 origin-right bg-gold"
          />

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE, delay: 0.2 }}
            className="m-0 text-[clamp(2.6rem,6.4vw,4.8rem)] font-bold leading-[1.2] tracking-normal"
          >
            العدالة تبدأ بالثقة
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE, delay: 0.34 }}
            className="mt-[22px] mb-[34px] max-w-[46ch] text-[1.15rem] text-[#e6e4d2]"
          >
            نقدم حلولاً قانونية متخصصة، ونرافق عملاءنا بخبرة ومهنية في مختلف
            المجالات القانونية.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE, delay: 0.48 }}
            className="flex flex-wrap gap-[14px] flex-col md:flex-row"
          >
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d max-[600px]:flex-1"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -start-full w-1/2 skew-x-[-20deg] bg-white/20 transition-all duration-700 group-hover:start-[140%]"
              />
              <span className="relative">اطلب استشارة قانونية</span>
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-white/55 bg-transparent px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-l hover:text-gold-l max-[600px]:flex-1"
            >
              تعرف على خدماتنا
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#services"
        aria-label="التمرير للخدمات"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-gold-l/80 transition-colors hover:text-gold-l"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block h-7 w-px bg-gradient-to-b from-transparent via-gold-l to-gold"
        />
      </motion.a>
    </section>
  );
}
