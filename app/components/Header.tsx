"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LUXURY_EASE } from "@/app/components/MotionPrimitives";
import { CONTACT_INFO, NAV_LINKS } from "@/app/data/lawFirm";

const MotionLink = motion.create(Link);

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-colors duration-300 ${
        solid || menuOpen
          ? "bg-char/96 shadow-[0_1px_0_var(--color-line)] backdrop-blur-[8px]"
          : ""
      }`}
    >
      <div className="mx-auto flex h-[76px] w-[min(1160px,calc(100%-40px))] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={CONTACT_INFO.firmNameAr}
          className="group flex min-w-0 items-center gap-3 text-white"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="flex-none"
          >
            <Image
              src="/logo.png"
              alt={`شعار ${CONTACT_INFO.firmNameAr}`}
              width={46}
              height={46}
              className="h-[46px] w-[46px] object-contain"
              priority
            />
          </motion.div>
          <span className="min-w-0">
            <b className="block text-[0.98rem] font-bold leading-[1.3] transition-colors group-hover:text-gold-l">
              مشاري الثبيتي
            </b>
            <small className="block truncate font-inter text-[0.58rem] font-normal tracking-[0.02em] text-gold-l max-[480px]:max-w-[180px]">
              {CONTACT_INFO.firmNameEn}
            </small>
          </span>
        </Link>

        <nav
          aria-label="التنقل الرئيسي"
          className="flex items-center gap-5 min-[1080px]:gap-[26px] max-[960px]:hidden"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative whitespace-nowrap py-1 text-[0.92rem] transition-colors duration-200 hover:text-gold-l ${
                  active ? "text-gold-l" : "text-[#ecebe2]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px origin-right bg-gold-l transition-transform duration-300 ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <MotionLink
            href="/contact"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: LUXURY_EASE }}
            className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[2px] border border-gold bg-gold px-4 py-[9px] text-[0.92rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
          >
            طلب استشارة قانونية
          </MotionLink>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="القائمة"
          aria-expanded={menuOpen}
          className="hidden flex-none cursor-pointer border-0 bg-transparent p-2 text-white max-[960px]:block"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h10" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="التنقل الرئيسي للجوال"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="hidden overflow-hidden border-b border-gold bg-char px-5 max-[960px]:block"
          >
            <div className="flex flex-col items-stretch pt-2 pb-[22px]">
              {NAV_LINKS.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.04,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`block border-b border-white/[0.08] py-[14px] text-[0.95rem] transition-colors duration-200 hover:text-gold-l ${
                        active ? "text-gold-l" : "text-[#ecebe2]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: NAV_LINKS.length * 0.04,
                  ease: LUXURY_EASE,
                }}
              >
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-[14px] flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-gold bg-gold px-5 py-[9px] text-[0.95rem] font-medium text-white transition-colors duration-250 hover:border-gold-d hover:bg-gold-d"
                >
                  طلب استشارة قانونية
                </Link>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
