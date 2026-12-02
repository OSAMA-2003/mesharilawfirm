"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useConsultation } from "@/app/components/ConsultationContext";
import { Icon } from "@/app/components/Icons";
import {
  LUXURY_EASE,
  RevealBlock,
  RevealGrid,
  RevealItem,
} from "@/app/components/MotionPrimitives";
import { CONTACT_INFO, SERVICE_OPTIONS, STEPS } from "@/app/data/lawFirm";

export function ContactPageView() {
  const { selectedService, setSelectedService } = useConsultation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      "السلام عليكم، أرغب في طلب استشارة قانونية.",
      `الاسم: ${name}`,
      `الجوال: ${phone}`,
      `البريد: ${email || "-"}`,
      `الخدمة: ${selectedService}`,
      `الوصف: ${description || "-"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Direct Contact Channel Cards */}
      <section className="pt-16 pb-6 max-[860px]:pt-12">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
          <RevealGrid className="grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
            <RevealItem hoverLift>
              <a
                href={CONTACT_INFO.phoneHref}
                className="group flex h-full items-center gap-4 border border-[#e8e6d4] bg-white p-6 transition-colors duration-300 hover:border-gold"
              >
                <span className="grid h-12 w-12 flex-none place-items-center border border-gold/40 bg-ivory">
                  <Icon name="ph" className="h-5 w-5 text-gold-d" />
                </span>
                <span className="min-w-0">
                  <small className="block text-[0.8rem] text-mute">اتصال</small>
                  <b className="block font-inter text-[1.02rem] font-medium text-ink transition-colors group-hover:text-gold-d [direction:ltr] [unicode-bidi:plaintext]">
                    {CONTACT_INFO.phoneDisplay}
                  </b>
                </span>
              </a>
            </RevealItem>

            <RevealItem hoverLift>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 border border-[#e8e6d4] bg-white p-6 transition-colors duration-300 hover:border-gold"
              >
                <span className="grid h-12 w-12 flex-none place-items-center border border-gold/40 bg-ivory">
                  <Icon name="wa" className="h-5 w-5 text-gold-d" />
                </span>
                <span className="min-w-0">
                  <small className="block text-[0.8rem] text-mute">واتساب</small>
                  <b className="block font-inter text-[1.02rem] font-medium text-ink transition-colors group-hover:text-gold-d [direction:ltr] [unicode-bidi:plaintext]">
                    {CONTACT_INFO.whatsappDisplay}
                  </b>
                </span>
              </a>
            </RevealItem>

            <RevealItem hoverLift>
              <a
                href={CONTACT_INFO.emailHref}
                className="group flex h-full items-center gap-4 border border-[#e8e6d4] bg-white p-6 transition-colors duration-300 hover:border-gold"
              >
                <span className="grid h-12 w-12 flex-none place-items-center border border-gold/40 bg-ivory">
                  <Icon name="mail" className="h-5 w-5 text-gold-d" />
                </span>
                <span className="min-w-0">
                  <small className="block text-[0.8rem] text-mute">
                    البريد الإلكتروني
                  </small>
                  <b className="block truncate font-inter text-[0.95rem] font-medium text-ink transition-colors group-hover:text-gold-d [direction:ltr] [unicode-bidi:plaintext]">
                    {CONTACT_INFO.email}
                  </b>
                </span>
              </a>
            </RevealItem>
          </RevealGrid>
        </div>
      </section>

      {/* Main Split: Form + Process & Map (Map stays last on mobile) */}
      <section className="pt-8 pb-24 max-[860px]:pb-[68px]">
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-[1.15fr_0.85fr] grid-rows-[auto_1fr] gap-8 max-[860px]:grid-cols-1 max-[860px]:grid-rows-none">
          <RevealBlock className="min-[861px]:col-start-1 min-[861px]:row-start-1 min-[861px]:row-span-2">
            <form
              onSubmit={handleSubmit}
              className="grid gap-5 border border-[#e8e6d4] bg-white p-9 shadow-[0_18px_40px_-28px_rgba(45,45,45,0.16)] max-[600px]:px-5 max-[600px]:py-6"
            >
              <div className="border-s-[3px] border-gold ps-4">
                <h2 className="m-0 text-[1.45rem] font-semibold leading-[1.35]">
                  طلب استشارة قانونية
                </h2>
                <p className="mt-1 mb-0 text-[0.9rem] text-mute">
                  تواصل معنا لمناقشة طلبك وتحديد الخدمة القانونية المناسبة.
                </p>
              </div>

              <label className="grid gap-[6px] text-[0.9rem] font-medium">
                الاسم الكامل
                <input
                  name="n"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-[2px] border border-[#d9d6bf] bg-ivory px-[14px] py-3 font-sans text-ink transition-colors focus:border-gold focus:outline-2 focus:outline-gold"
                />
              </label>

              <div className="grid grid-cols-2 gap-[14px] max-[600px]:grid-cols-1">
                <label className="grid gap-[6px] text-[0.9rem] font-medium">
                  رقم الجوال
                  <input
                    name="p"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-[2px] border border-[#d9d6bf] bg-ivory px-[14px] py-3 text-right font-sans text-ink transition-colors focus:border-gold focus:outline-2 focus:outline-gold"
                  />
                </label>

                <label className="grid gap-[6px] text-[0.9rem] font-medium">
                  <span>
                    البريد الإلكتروني{" "}
                    <em className="font-normal not-italic text-mute">
                      (اختياري)
                    </em>
                  </span>
                  <input
                    name="e"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-[2px] border border-[#d9d6bf] bg-ivory px-[14px] py-3 text-right font-sans text-ink transition-colors focus:border-gold focus:outline-2 focus:outline-gold"
                  />
                </label>
              </div>

              <label className="grid gap-[6px] text-[0.9rem] font-medium">
                نوع الخدمة أو الباقة المطلوبة
                <select
                  name="s"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-[2px] border border-[#d9d6bf] bg-ivory px-[14px] py-3 font-sans text-ink transition-colors focus:border-gold focus:outline-2 focus:outline-gold"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-[6px] text-[0.9rem] font-medium">
                وصف مختصر للطلب
                <textarea
                  name="d"
                  maxLength={400}
                  placeholder="اكتب ملخصاً موجزاً فقط"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[120px] w-full resize-y rounded-[2px] border border-[#d9d6bf] bg-ivory px-[14px] py-3 font-sans text-ink transition-colors focus:border-gold focus:outline-2 focus:outline-gold"
                />
              </label>

              <div className="border-s-[3px] border-gold bg-ivory2 px-[14px] py-[10px] text-[0.82rem] text-mute">
                لا ترسل مستندات أو تفاصيل سرية عبر هذا النموذج. يكفي وصف مختصر،
                وسنتواصل معك لاحقاً بطريقة مناسبة. تُستخدم بياناتك للرد على
                طلبك فقط.
              </div>

              <div className="flex flex-wrap gap-3">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-[26px] py-[13px] text-base font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                >
                  إرسال الطلب عبر واتساب
                </motion.button>
                <motion.a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[26px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white"
                >
                  محادثة مباشرة
                </motion.a>
              </div>
            </form>
          </RevealBlock>

          {/* What Happens Next (Dark Charcoal Sidebar Card) */}
          <RevealBlock
            delay={0.08}
            className="min-[861px]:col-start-2 min-[861px]:row-start-1"
          >
            <div className="border border-gold/40 bg-char p-7 text-white">
              <h3 className="mt-0 mb-5 border-s-[3px] border-gold ps-3 text-[1.15rem] font-semibold">
                كيف نعمل
              </h3>
              <ol className="m-0 grid list-none gap-4 p-0">
                {STEPS.map((step, idx) => (
                  <li key={step.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center border border-gold font-inter text-[0.78rem] font-medium text-gold-l">
                      0{idx + 1}
                    </span>
                    <div>
                      <b className="block text-[0.95rem] font-semibold text-white">
                        {step.title}
                      </b>
                      <span className="text-[0.86rem] text-[#c8c8c2]">
                        {step.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </RevealBlock>

          {/* Office Locations & Map (last on mobile) */}
          <RevealBlock
            delay={0.14}
            className="space-y-4 min-[861px]:col-start-2 min-[861px]:row-start-2 min-[861px]:self-start"
          >
            <div className="overflow-hidden border border-gold bg-white">
              <iframe
                title="موقع مكتب جدة على خرائط جوجل"
                src={CONTACT_INFO.jeddahMapEmbed}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-[260px] w-full border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-[#e8e6d4] bg-white px-4 py-3.5">
                <div>
                  <b className="block text-base text-ink">
                    {CONTACT_INFO.jeddahTitle}
                  </b>
                  <span className="text-[0.82rem] text-mute">
                    {CONTACT_INFO.jeddahAddress}
                  </span>
                </div>
                <a
                  href={CONTACT_INFO.jeddahMapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.9rem] font-medium text-gold-d transition-colors hover:text-gold"
                >
                  افتح في خرائط جوجل ←
                </a>
              </div>
            </div>

            <div className="border border-gold/50 bg-ivory2 px-5 py-4">
              <b className="block text-base text-ink">
                {CONTACT_INFO.riyadhTitle}
              </b>
              <span className="mt-0.5 block text-[0.9rem] text-mute">
                {CONTACT_INFO.riyadhAddress}
              </span>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
