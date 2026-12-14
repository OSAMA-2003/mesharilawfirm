"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/app/components/Icons";
import {
  LUXURY_EASE,
  RevealBlock,
  RevealGrid,
  RevealItem,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";
import { ABOUT_CONTENT, STEPS, VALUES } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

export function AboutPageView() {
  return (
    <>
      {/* Editorial Executive Profile */}
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-[0.85fr_1.15fr] items-stretch gap-12 max-[860px]:grid-cols-1 max-[860px]:gap-10">
          {/* Portrait + Credentials Card */}
          <RevealBlock className="flex flex-col">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/40 bg-char">
              <Image
                src="/about.jpeg"
                alt={`المحامي والمستشار القانوني ${ABOUT_CONTENT.founder.name}`}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 440px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-char via-char/60 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="block text-[0.78rem] text-gold-l">
                  {ABOUT_CONTENT.founder.role}
                </span>
                <b className="mt-0.5 block text-[1.12rem] font-semibold">
                  {ABOUT_CONTENT.founder.name}
                </b>
              </div>
            </div>

            <div className="grid grid-cols-3 border-x border-b border-[#e8e6d4] bg-white">
              <div className="border-e border-[#e8e6d4] p-4">
                <span className="block text-[0.75rem] text-mute">
                  رقم الترخيص
                </span>
                <b className="mt-1 inline-block font-inter text-[1.08rem] font-semibold text-gold-d [direction:ltr] [unicode-bidi:embed]">
                  {ABOUT_CONTENT.founder.license}
                </b>
              </div>
              <div className="border-e border-[#e8e6d4] p-4">
                <span className="block text-[0.75rem] text-mute">
                  سنوات الخبرة
                </span>
                <b className="mt-1 block text-[0.92rem] font-semibold text-ink">
                  +10 سنوات
                </b>
              </div>
              <div className="p-4">
                <span className="block text-[0.75rem] text-mute">
                  الفروع
                </span>
                <b className="mt-1 block text-[0.92rem] font-semibold text-ink">
                  جدة - الرياض
                </b>
              </div>
            </div>
          </RevealBlock>

          {/* Editorial Narrative */}
          <div className="flex flex-col justify-center">
            <SectionHeadingReveal
              title={
                <>
                  مشاري الثبيتي
                  <small className="mt-1.5 block text-[0.55em] font-medium text-gold-d">
                    للمحاماة والاستشارات القانونية
                  </small>
                </>
              }
              className="mb-8"
            />

            <RevealBlock delay={0.08} className="space-y-5">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={
                    idx === 0
                      ? "m-0 text-[1.06rem] font-medium leading-[1.9] text-ink"
                      : "m-0 text-mute"
                  }
                >
                  {paragraph}
                </p>
              ))}

              <div className="border-s-[3px] border-gold bg-ivory2 px-5 py-4 text-[1.05rem] font-semibold text-gold-d">
                الوضوح في المشورة، والاحترافية في الإجراء، والالتزام في التعامل.
              </div>
            </RevealBlock>

            <RevealBlock delay={0.16} className="mt-8 flex flex-wrap gap-3">
              <MotionLink
                href="/contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d max-[600px]:flex-1"
              >
                تواصل مع المكتب
              </MotionLink>
              <MotionLink
                href="/team"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[26px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white max-[600px]:flex-1"
              >
                فريق العمل
              </MotionLink>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Founder Profile + Mission Section */}
      <section className="bg-ivory2 py-20 max-[860px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-12 gap-8 max-[860px]:grid-cols-1">
          {/* Founder Bio Card */}
          <RevealBlock className="col-span-5 max-[860px]:col-span-1">
            <div className="flex h-full flex-col border border-gold/40 bg-char p-8 text-white">
              <span className="inline-block w-fit border border-gold/45 bg-char2 px-3 py-1 text-[0.78rem] text-gold-l">
                {ABOUT_CONTENT.founder.experience}
              </span>
              <h2 className="mt-5 mb-1.5 text-[1.45rem] font-semibold leading-[1.35] text-white">
                المحامي {ABOUT_CONTENT.founder.name}
              </h2>
              <p className="mt-0 mb-5 text-[0.9rem] text-gold-l">
                {ABOUT_CONTENT.founder.role}
              </p>
              <p className="m-0 text-[0.96rem] leading-[1.85] text-[#ecebe2]">
                {ABOUT_CONTENT.founder.bio}
              </p>
              <div className="mt-auto border-t border-gold/25 pt-5 text-[0.86rem] text-[#c8c8c2]">
                رقم الترخيص:{" "}
                <b className="font-inter font-medium text-gold-l [direction:ltr] [unicode-bidi:embed]">
                  {ABOUT_CONTENT.founder.license}
                </b>
              </div>
            </div>
          </RevealBlock>

          {/* Our Mission */}
          <RevealBlock delay={0.08} className="col-span-7 max-[860px]:col-span-1">
            <div className="h-full border border-[#e8e6d4] bg-white p-8 max-[600px]:p-6">
              <SectionHeadingReveal title="رسالتنا" className="mb-6" />
              <div className="space-y-4">
                {ABOUT_CONTENT.mission.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="m-0 text-[0.97rem] leading-[1.85] text-mute"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Core Values Grid (2x2 detailed cards) */}
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="لماذا نحن"
            lead="قيم نلتزم بها في كل طلب نستلمه."
          />

          <RevealGrid className="grid grid-cols-2 gap-6 max-[700px]:grid-cols-1">
            {VALUES.map((val, index) => (
              <RevealItem key={val.title} hoverLift>
                <div className="group relative flex h-full items-start gap-5 border border-[#e8e6d4] bg-white p-7 transition-colors duration-300 hover:border-gold">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="grid h-14 w-14 flex-none place-items-center border border-gold/40 bg-ivory">
                    <Icon name={val.icon} className="h-7 w-7 text-gold-d" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="m-0 text-[1.2rem] font-semibold text-ink">
                        {val.title}
                      </h3>
                      <span className="font-inter text-[0.82rem] font-medium text-gold-d">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-2 mb-0 text-[0.96rem] text-mute">
                      {val.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGrid>
        </div>
      </section>

      {/* Dark Charcoal Methodology Strip */}
      <section className="bg-char py-20 text-white max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="كيف نعمل"
            lead="أربع خطوات واضحة من استلام طلبك حتى بدء تنفيذ الخدمة."
            leadClassName="text-[#c8c8c2]"
          />

          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                  ease: LUXURY_EASE,
                }}
                className="border border-gold/30 bg-char2 p-6"
              >
                <span className="inline-grid h-10 w-10 place-items-center border border-gold font-inter text-[0.95rem] font-medium text-gold-l">
                  0{index + 1}
                </span>
                <h3 className="mt-5 mb-2 text-[1.08rem] font-semibold text-white">
                  {step.title}
                </h3>
                <p className="m-0 text-[0.92rem] text-[#c8c8c2]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
