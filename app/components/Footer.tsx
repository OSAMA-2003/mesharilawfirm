"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";
import { CONTACT_INFO, PACKAGES } from "@/app/data/lawFirm";

export function Footer() {
  return (
    <footer className="bg-char-d pt-16 pb-7 text-[0.92rem] text-[#c8c8c2]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="mx-auto w-[min(1160px,calc(100%-40px))]"
      >
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-9 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
          <div>
            <Link
              href="/"
              className="mb-[14px] flex items-center gap-3 text-white transition-opacity hover:opacity-90"
            >
              <Image
                src="/logo.png"
                alt={`شعار ${CONTACT_INFO.firmNameAr}`}
                width={46}
                height={46}
                className="h-[46px] w-[46px] flex-none object-contain"
              />
              <div>
                <b className="block text-[0.98rem] font-bold leading-[1.3]">
                  مشاري الثبيتي
                  <br />
                  للمحاماة والاستشارات القانونية
                </b>
                <small className="mt-1 block font-inter text-[0.62rem] font-normal tracking-[0.02em] text-gold-l">
                  {CONTACT_INFO.firmNameEn}
                </small>
              </div>
            </Link>
            <div className="space-y-1.5 text-[0.84rem] leading-[1.7] text-[#c8c8c2]">
              <p className="m-0">
                <strong className="font-medium text-white">
                  {CONTACT_INFO.jeddahTitle}:
                </strong>{" "}
                {CONTACT_INFO.jeddahAddress}
              </p>
              <p className="m-0">
                <strong className="font-medium text-white">
                  {CONTACT_INFO.riyadhTitle}:
                </strong>{" "}
                {CONTACT_INFO.riyadhAddress}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mt-0 mb-[14px] text-base font-semibold text-white">
              روابط
            </h4>
            <ul className="m-0 grid list-none gap-2 p-0">
              <li>
                <Link href="/" className="transition-colors hover:text-gold-l">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-gold-l"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-gold-l"
                >
                  الخدمات القانونية
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="transition-colors hover:text-gold-l"
                >
                  فريق العمل
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-gold-l"
                >
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mt-0 mb-[14px] text-base font-semibold text-white">
              الباقات
            </h4>
            <ul className="m-0 grid list-none gap-2 p-0">
              {PACKAGES.map((pkg) => (
                <li key={pkg.name}>
                  <Link
                    href="/legal-packages"
                    className="transition-colors hover:text-gold-l"
                  >
                    {pkg.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mt-0 mb-[14px] text-base font-semibold text-white">
              التواصل
            </h4>
            <ul className="m-0 grid list-none gap-2 p-0">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-block [direction:ltr] [unicode-bidi:embed] transition-colors hover:text-gold-l"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block [direction:ltr] [unicode-bidi:embed] transition-colors hover:text-gold-l"
                >
                  {CONTACT_INFO.whatsappDisplay} (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-block [direction:ltr] [unicode-bidi:embed] transition-colors hover:text-gold-l"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="  justify-center text-center mt-11 flex flex-wrap items-center md:justify-between gap-4 border-t border-[rgba(162,143,66,0.25)] pt-5 text-[0.82rem]">
          <span>
           @{new Date().getFullYear()} {CONTACT_INFO.firmNameAr}. جميع الحقوق محفوظة.
          </span>
          <a
            href="https://osama-ahmd-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تصميم وتطوير - OSAMA Software Developer"
            className="inline-flex items-center gap-2.5 text-[#c8c8c2] opacity-85 transition-all duration-200 hover:text-gold-l hover:opacity-100"
          >
            <span>تصميم وتطوير</span>
            <Image
              src="/osama-logo.png"
              alt="OSAMA Software Developer"
              width={1387}
              height={334}
              className="h-6 w-auto object-contain"
            />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
