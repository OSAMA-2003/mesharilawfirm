"use client";

import {
  RevealGrid,
  RevealItem,
  SectionHeadingReveal,
} from "@/app/components/MotionPrimitives";
import type { FaqItem } from "@/app/data/lawFirm";

interface FaqSectionProps {
  title?: string;
  lead?: string;
  items: FaqItem[];
  className?: string;
}

export function FaqSection({
  title = "أسئلة شائعة",
  lead,
  items,
  className = "bg-white py-20 max-[860px]:py-14",
}: FaqSectionProps) {
  return (
    <section className={className}>
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
        <SectionHeadingReveal title={title} lead={lead} />

        <RevealGrid className="grid grid-cols-2 gap-6 max-[860px]:grid-cols-1">
          {items.map((faq, idx) => (
            <RevealItem key={faq.question}>
              <article className="h-full border border-[#e8e6d4] bg-ivory p-7 max-[600px]:p-5">
                <span className="mb-2 block font-inter text-[0.78rem] font-medium text-gold-d">
                  0{idx + 1}
                </span>
                <h3 className="mt-0 mb-3 text-[1.12rem] font-semibold leading-[1.45] text-ink">
                  {faq.question}
                </h3>
                <p className="m-0 text-[0.95rem] leading-[1.85] text-mute">
                  {faq.answer}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGrid>
      </div>
    </section>
  );
}
