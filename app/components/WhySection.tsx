"use client";

import { motion } from "framer-motion";
import { Icon } from "@/app/components/Icons";
import {
  LUXURY_EASE,
  RevealGrid,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from "@/app/components/MotionPrimitives";
import { VALUES } from "@/app/data/lawFirm";

export function WhySection() {
  return (
    <section id="why" className="bg-ivory2 py-24 max-[860px]:py-[68px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
        <SectionHeadingReveal
          title="لماذا نحن"
          lead="قيم نلتزم بها في كل طلب نستلمه."
        />

        <RevealGrid className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[600px]:grid-cols-1">
          {VALUES.map((val, index) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: LUXURY_EASE,
              }}
              className="group relative px-1 py-2 pt-4"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: LUXURY_EASE,
                }}
                className="absolute inset-x-0 top-0 h-[2px] origin-right bg-gold"
              />
              <Icon
                name={val.icon}
                className="h-[46px] w-[46px] text-gold-d transition-transform duration-300 group-hover:scale-105"
              />
              <h3 className="mt-[18px] mb-2 text-[1.2rem] font-semibold leading-[1.35]">
                {val.title}
              </h3>
              <p className="m-0 text-[0.95rem] text-mute">{val.description}</p>
            </motion.div>
          ))}
        </RevealGrid>
      </div>
    </section>
  );
}
