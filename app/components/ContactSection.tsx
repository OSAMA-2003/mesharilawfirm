"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/app/components/Icons";
import { useConsultation } from "@/app/components/ConsultationContext";
import {
  LUXURY_EASE,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";
import { CONTACT_INFO, SERVICE_OPTIONS } from "@/app/data/lawFirm";

interface ContactSectionProps {
  hideHeading?: boolean;
}

export function ContactSection({ hideHeading = false }: ContactSectionProps) {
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
    <section id="contact" className="py-24 max-[860px]:py-[68px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-[5fr_6fr] grid-rows-[auto_1fr] gap-x-14 gap-y-[26px] max-[860px]:grid-cols-1 max-[860px]:grid-rows-none max-[860px]:gap-10">
        <div className="min-[861px]:col-start-1 min-[861px]:row-start-1">
          {!hideHeading && <SectionHeadingReveal title="تواصل معنا" />}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: LUXURY_EASE, delay: 0.08 }}
            className={`${hideHeading ? "" : "mt-[26px] "}grid gap-1`}
          >
            <motion.a
              href={CONTACT_INFO.phoneHref}
              whileHover={{ x: -4 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              className="flex items-center gap-[14px] border-b border-[#e8e6d4] py-[14px] transition-colors hover:border-gold"
            >
              <Icon
                name="ph"
                className="h-[22px] w-[22px] flex-none text-gold-d"
              />
              <span>
                <small className="block text-[0.78rem] leading-[1.3] text-mute">
                  اتصال
                </small>
                <b className="font-inter text-base font-medium [direction:ltr] [unicode-bidi:plaintext]">
                  {CONTACT_INFO.phoneDisplay}
                </b>
              </span>
            </motion.a>

            <motion.a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: -4 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              className="flex items-center gap-[14px] border-b border-[#e8e6d4] py-[14px] transition-colors hover:border-gold"
            >
              <Icon
                name="wa"
                className="h-[22px] w-[22px] flex-none text-gold-d"
              />
              <span>
                <small className="block text-[0.78rem] leading-[1.3] text-mute">
                  واتساب
                </small>
                <b className="font-inter text-base font-medium [direction:ltr] [unicode-bidi:plaintext]">
                  {CONTACT_INFO.whatsappDisplay}
                </b>
              </span>
            </motion.a>

            <motion.a
              href={CONTACT_INFO.emailHref}
              whileHover={{ x: -4 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              className="flex items-center gap-[14px] border-b border-[#e8e6d4] py-[14px] transition-colors hover:border-gold"
            >
              <Icon
                name="mail"
                className="h-[22px] w-[22px] flex-none text-gold-d"
              />
              <span>
                <small className="block text-[0.78rem] leading-[1.3] text-mute">
                  البريد الإلكتروني
                </small>
                <b className="font-inter text-base font-medium [direction:ltr] [unicode-bidi:plaintext]">
                  {CONTACT_INFO.email}
                </b>
              </span>
            </motion.a>
          </motion.div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: LUXURY_EASE, delay: 0.12 }}
          className="grid gap-4 border border-[#e8e6d4] bg-white p-[34px] shadow-[0_18px_40px_-28px_rgba(45,45,45,0.16)] max-[600px]:px-5 max-[600px]:py-6 min-[861px]:col-start-2 min-[861px]:row-start-1 min-[861px]:row-span-2 min-[861px]:content-start"
        >
          <h3 className="m-0 text-[1.3rem] font-semibold leading-[1.35]">
            طلب استشارة قانونية
          </h3>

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
                <em className="font-normal not-italic text-mute">(اختياري)</em>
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
              className="min-h-[100px] w-full resize-y rounded-[2px] border border-[#d9d6bf] bg-ivory px-[14px] py-3 font-sans text-ink transition-colors focus:border-gold focus:outline-2 focus:outline-gold"
            />
          </label>

          <div className="border-s-[3px] border-gold bg-ivory2 px-[14px] py-[10px] text-[0.82rem] text-mute">
            لا ترسل مستندات أو تفاصيل سرية عبر هذا النموذج. يكفي وصف مختصر،
            وسنتواصل معك لاحقاً بطريقة مناسبة. تُستخدم بياناتك للرد على طلبك
            فقط.
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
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
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-transparent px-[26px] py-[13px] text-base font-medium text-gold-d transition-colors duration-250 hover:bg-gold hover:text-white"
            >
              محادثة مباشرة
            </motion.a>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: LUXURY_EASE, delay: 0.16 }}
          className="grid grid-cols-2 gap-[14px] max-[600px]:grid-cols-1 min-[861px]:col-start-1 min-[861px]:row-start-2 min-[861px]:self-start"
        >
          <div className="col-span-full block overflow-hidden border border-solid border-gold bg-ivory2 p-0 text-start text-[0.85rem] text-mute">
            <iframe
              title="موقع مكتب جدة على خرائط جوجل"
              src={CONTACT_INFO.jeddahMapEmbed}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-[260px] w-full border-0"
            />
            <div className="flex flex-wrap items-center justify-between gap-[10px] bg-white px-4 py-3">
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
                className="font-medium text-gold-d transition-colors hover:text-gold"
              >
                افتح في خرائط جوجل ←
              </a>
            </div>
          </div>

          <div className="col-span-full flex flex-wrap items-center justify-between gap-2 border border-gold/50 bg-ivory2 px-4 py-3.5 text-start text-[0.85rem] text-mute">
            <div>
              <b className="block text-base text-ink">
                {CONTACT_INFO.riyadhTitle}
              </b>
              <span className="text-[0.88rem] text-mute">
                {CONTACT_INFO.riyadhAddress}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
