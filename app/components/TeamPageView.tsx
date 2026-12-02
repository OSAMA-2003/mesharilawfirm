"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LUXURY_EASE,
  RevealBlock,
  RevealGrid,
  RevealItem,
  SectionHeadingReveal,
} from "@/app/components/MotionPrimitives";
import { ABOUT_CONTENT, TEAM_MEMBERS } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

export function TeamPageView() {
  return (
    <>
      {/* Founder Featured Card */}
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal title="مؤسس المكتب" className="mb-10" />

          <RevealBlock>
            <article className="grid grid-cols-[340px_1fr] items-stretch border border-gold/40 bg-char text-white max-[860px]:grid-cols-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-char2 max-[860px]:aspect-[4/4]">
                <Image
                  src="/about.png"
                  alt={`المحامي والمستشار القانوني ${ABOUT_CONTENT.founder.name}`}
                  fill
                  priority
                  sizes="(max-width: 860px) 100vw, 340px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-center p-9 max-[600px]:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-gold/50 bg-char2 px-3 py-1 text-[0.78rem] text-gold-l">
                    {ABOUT_CONTENT.founder.experience}
                  </span>
                  <span className="border border-gold/30 px-3 py-1 text-[0.78rem] text-[#c8c8c2]">
                    رقم الترخيص:{" "}
                    <b className="font-inter font-medium text-gold-l [direction:ltr] [unicode-bidi:embed]">
                      {ABOUT_CONTENT.founder.license}
                    </b>
                  </span>
                </div>

                <h2 className="mt-5 mb-1.5 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.35] text-white">
                  المحامي {ABOUT_CONTENT.founder.name}
                </h2>
                <p className="mt-0 mb-5 text-[0.95rem] text-gold-l">
                  {ABOUT_CONTENT.founder.role}
                </p>

                <p className="m-0 max-w-[62ch] text-[0.98rem] leading-[1.9] text-[#ecebe2]">
                  {ABOUT_CONTENT.founder.bio}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <MotionLink
                    href="/contact"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-gold bg-gold px-6 py-3 text-[0.95rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                  >
                    طلب استشارة قانونية
                  </MotionLink>
                  <MotionLink
                    href="/about"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-gold bg-transparent px-6 py-3 text-[0.95rem] font-medium text-gold-l transition-colors duration-250 hover:bg-gold hover:text-white"
                  >
                    عن المكتب
                  </MotionLink>
                </div>
              </div>
            </article>
          </RevealBlock>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="bg-ivory2 py-20 max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="فريق العمل"
            lead="فريق من المحامين والمستشارين ذوي الكفاءة والخبرة في مختلف التخصصات القانونية."
          />

          <RevealGrid className="grid grid-cols-3 gap-6 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
            {TEAM_MEMBERS.map((member, index) => (
              <RevealItem key={member.name} hoverLift className="h-full">
                <article className="group relative flex h-full flex-col border border-[#e8e6d4] bg-white p-7 transition-colors duration-300 hover:border-gold hover:shadow-[0_16px_36px_-20px_rgba(45,45,45,0.16)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="border border-gold/40 bg-ivory px-3 py-1 text-[0.78rem] font-medium text-gold-d">
                      {member.role}
                    </span>
                    <span className="font-inter text-[0.8rem] font-medium text-gold-d">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 mb-3 text-[1.2rem] font-semibold leading-[1.4] text-ink">
                    {member.name}
                  </h3>

                  {member.bio && (
                    <p className="m-0 text-[0.95rem] leading-[1.85] text-mute">
                      {member.bio}
                    </p>
                  )}
                </article>
              </RevealItem>
            ))}
          </RevealGrid>
        </div>
      </section>
    </>
  );
}
