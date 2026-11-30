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
import { STEPS, VALUES } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

export function AboutPageView() {
  return (
    <>
      {/* Editorial Executive Profile */}
      <section className="py-20 max-[860px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-[0.85fr_1.15fr] items-stretch gap-12 max-[860px]:grid-cols-1 max-[860px]:gap-10">
          {/* Portrait + Credentials Card */}
          <RevealBlock className="flex flex-col">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/40 bg-forest">
              <Image
                src="/about.png"
                alt="المحامي والمستشار القانوني مشاري عبدالرحمن مطر الثبيتي"
                fill
                priority
                sizes="(max-width: 860px) 100vw, 440px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest via-forest/60 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="block text-[0.78rem] text-gold-l">
                  المحامي والمستشار القانوني
                </span>
                <b className="mt-0.5 block text-[1.12rem] font-semibold">
                  مشاري عبدالرحمن مطر الثبيتي
                </b>
              </div>
            </div>

            <div className="grid grid-cols-2 border-x border-b border-[#e8e6d4] bg-white">
              <div className="border-e border-[#e8e6d4] p-5">
                <span className="block text-[0.78rem] text-mute">
                  رقم الترخيص
                </span>
                <b className="mt-1 inline-block font-inter text-[1.15rem] font-semibold text-gold-d [direction:ltr] [unicode-bidi:embed]">
                  40178
                </b>
              </div>
              <div className="p-5">
                <span className="block text-[0.78rem] text-mute">
                  مناطق العمل
                </span>
                <b className="mt-1 block text-[0.98rem] font-semibold text-ink">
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
              <p className="m-0 text-[1.08rem] font-medium leading-[1.9] text-ink">
                نؤمن بأن العمل القانوني لا يقتصر على تقديم الحلول، بل يبدأ بفهم
                احتياجات العميل، ودراسة تفاصيل موقفه بعناية، والعمل على اتخاذ
                الإجراءات القانونية المناسبة وفق الأنظمة المعمول بها في المملكة
                العربية السعودية.
              </p>

              <div className="border-s-[3px] border-gold bg-ivory2 px-5 py-4 text-[1.05rem] font-semibold text-gold-d">
                الوضوح في المشورة، والاحترافية في الإجراء، والالتزام في التعامل.
              </div>

              <p className="m-0 text-mute">
                يقدم الأستاذ مشاري الثبيتي خدمات المحاماة والاستشارات
                القانونية، من خلال نهج قائم على المهنية، والوضوح، والاهتمام
                بالتفاصيل، مع الحرص على بناء علاقة قائمة على الثقة، وحفظ حقوق
                العملاء، ومتابعة شؤونهم القانونية بما يتطلبه كل موقف.
              </p>

              <p className="m-0 text-mute">
                نسعى إلى تقديم خدمات قانونية مدروسة تساعد عملاءنا على فهم
                مراكزهم القانونية، واتخاذ قرارات أكثر وضوحًا، والتعامل مع مختلف
                الإجراءات بثقة واطمئنان.
              </p>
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
                href="/services"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[26px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white max-[600px]:flex-1"
              >
                الخدمات القانونية
              </MotionLink>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Core Values Grid (2x2 detailed cards) */}
      <section className="bg-ivory2 py-20 max-[860px]:py-14">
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

      {/* Dark Forest Methodology Strip */}
      <section className="bg-forest py-20 text-white max-[860px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <SectionHeadingReveal
            title="كيف نعمل"
            lead="أربع خطوات واضحة من استلام طلبك حتى بدء تنفيذ الخدمة."
            leadClassName="text-[#c9cdbf]"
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
                className="border border-gold/30 bg-forest2 p-6"
              >
                <span className="inline-grid h-10 w-10 place-items-center border border-gold font-inter text-[0.95rem] font-medium text-gold-l">
                  0{index + 1}
                </span>
                <h3 className="mt-5 mb-2 text-[1.08rem] font-semibold text-white">
                  {step.title}
                </h3>
                <p className="m-0 text-[0.92rem] text-[#c9cdbf]">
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
