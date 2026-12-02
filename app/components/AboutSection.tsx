"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  LUXURY_EASE,
  RevealBlock,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";
import { ABOUT_CONTENT } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

interface AboutSectionProps {
  contactHref?: string;
}

export function AboutSection({ contactHref = "#contact" }: AboutSectionProps) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.04, 1]);

  return (
    <section id="about" className="py-24 max-[860px]:py-[68px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-2 items-center gap-16 max-[860px]:grid-cols-1 max-[860px]:gap-10">
        <div
          ref={imageWrapRef}
          className="relative mb-[14px] ml-[14px] aspect-[4/5]"
        >
          <motion.div
            aria-hidden="true"
            style={{ y: frameY }}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: LUXURY_EASE, delay: 0.15 }}
            className="pointer-events-none absolute top-[14px] right-[-14px] bottom-[-14px] left-[14px] -z-10 border border-gold"
          />
          <motion.div
            role="img"
            aria-label="الأستاذ مشاري الثبيتي"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="relative h-full w-full overflow-hidden bg-char"
          >
            <motion.div
              style={{ scale: portraitScale }}
              className="relative h-full w-full"
            >
              <Image
                src="/about2.png"
                alt="المحامي والمستشار القانوني مشاري عبدالرحمن مطر الثبيتي"
                fill
                sizes="(max-width: 860px) 100vw, 560px"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>
        </div>

        <div>
          <SectionHeadingReveal
            title={
              <>
                مشاري الثبيتي
                <small className="mt-1 block text-[0.55em] font-medium text-gold-d">
                  للمحاماة والاستشارات القانونية
                </small>
              </>
            }
          />

          <RevealBlock delay={0.1}>
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`${index > 0 ? "mt-4 " : ""}text-mute`}
              >
                {paragraph}
              </p>
            ))}
          </RevealBlock>

          <RevealBlock delay={0.18}>
            <p className="mt-[22px] mb-0 border-s-[3px] border-gold ps-[14px] text-[1.1rem] font-semibold text-gold-d">
              الوضوح في المشورة، والاحترافية في الإجراء، والالتزام في التعامل.
            </p>

            <div className="my-[22px] mb-[30px] flex flex-wrap gap-7 border-y border-line py-4">
              <div>
                <span className="block text-[0.78rem] text-mute">
                  المحامي والمستشار القانوني
                </span>
                <b className="font-medium">{ABOUT_CONTENT.founder.name}</b>
              </div>
              <div>
                <span className="block text-[0.78rem] text-mute">
                  الخبرة المهنية
                </span>
                <b className="font-medium">{ABOUT_CONTENT.founder.experience}</b>
              </div>
              <div>
                <span className="block text-[0.78rem] text-mute">
                  رقم الترخيص
                </span>
                <b className="inline-block font-medium [direction:ltr] [unicode-bidi:embed]">
                  {ABOUT_CONTENT.founder.license}
                </b>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {contactHref.startsWith("#") ? (
                <motion.a
                  href={contactHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[26px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white"
                >
                  تواصل مع المكتب
                </motion.a>
              ) : (
                <MotionLink
                  href={contactHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[26px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white"
                >
                  تواصل مع المكتب
                </MotionLink>
              )}
              <MotionLink
                href="/team"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[#d9d6bf] bg-white px-[22px] py-[13px] text-base font-medium text-ink transition-colors duration-250 hover:border-gold hover:text-gold-d"
              >
                فريق العمل
              </MotionLink>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
