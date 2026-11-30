"use client";

import type { ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: LUXURY_EASE,
    },
  },
};

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-right bg-gradient-to-l from-gold-d via-gold-l to-gold"
    />
  );
}

interface SectionHeadingRevealProps {
  title: ReactNode;
  lead?: string;
  leadClassName?: string;
  className?: string;
}

export function SectionHeadingReveal({
  title,
  lead,
  leadClassName = "text-mute",
  className = "mb-12",
}: SectionHeadingRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={`relative ps-[18px] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleY: 0, opacity: 0 },
          visible: {
            scaleY: 1,
            opacity: 1,
            transition: { duration: 0.55, ease: LUXURY_EASE },
          },
        }}
        className="absolute inset-y-0 start-0 w-[3px] origin-top bg-gold"
      />
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.65, ease: LUXURY_EASE, delay: 0.06 },
          },
        }}
        className="m-0 text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-[1.35]"
      >
        {title}
      </motion.h2>
      {lead && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.65, ease: LUXURY_EASE, delay: 0.14 },
            },
          }}
          className={`mt-[14px] mb-0 max-w-[56ch] ${leadClassName}`}
        >
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
}

export function RevealGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  hoverLift = false,
}: {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
}) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={
        hoverLift
          ? {
              y: -5,
              transition: { duration: 0.25, ease: LUXURY_EASE },
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.7, ease: LUXURY_EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
