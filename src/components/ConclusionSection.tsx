import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/presentationData';
import { Reveal } from './Reveal';

interface ConclusionSectionProps {
  onBackToTop: () => void;
  onJumpToSection: (sectionId: string) => void;
}

const PILLARS = [
  { index: '01', heading: 'One System', thai: 'ระบบกลางเดียว' },
  { index: '02', heading: 'Multiple Users', thai: 'หลายบัญชี แยกสิทธิ์ชัด' },
  { index: '03', heading: 'Shared Resources', thai: 'แบ่งปันทรัพยากรปลอดภัย' },
];

export function ConclusionSection({ onBackToTop, onJumpToSection }: ConclusionSectionProps) {
  return (
    <section
      id="conclusion"
      className="editorial-light-grid bg-[#F7F2E4] pt-20 pb-14 text-[#1B2A3D] lg:pt-28 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="font-mono text-xs font-medium tracking-wider text-[#5C1F2E] tabular-nums">
              07 · บทสรุป
            </span>

            <h2 className="mt-3 text-4xl font-semibold text-[#1B2A3D] sm:text-5xl">
              สรุป
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.85] text-[#1B2A3D]/85 sm:text-xl">
              Multi-user OS ช่วยให้ผู้ใช้หลายคนใช้ระบบร่วมกันได้มีประสิทธิภาพ
              ผ่านการจัดการบัญชี การแบ่งปันทรัพยากร และการคุมสิทธิ์อย่างปลอดภัย
            </p>
          </div>
        </Reveal>

        {/* Three Minimal Key Pillars */}
        <Reveal delayMs={90}>
          <div className="mt-14 grid gap-8 border-y border-[#1B2A3D]/15 py-10 text-center md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.index}>
                <span className="font-mono text-xs font-medium tabular-nums text-[#5C1F2E]">
                  {pillar.index}
                </span>
                <h3 className="mt-1.5 text-2xl font-semibold text-[#1B2A3D]">
                  {pillar.heading}
                </h3>
                <p className="mt-1 text-sm text-[#1B2A3D]/75">{pillar.thai}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Closing Statement */}
        <Reveal delayMs={140}>
          <blockquote className="my-16 text-center sm:my-20">
            <div className="mx-auto mb-7 h-0.5 w-20 bg-[#5C1F2E]" aria-hidden="true" />
            <p className="mx-auto max-w-4xl text-[clamp(1.6rem,3.6vw,3rem)] font-semibold leading-[1.3] tracking-wide text-[#1B2A3D]">
              &ldquo;ONE SYSTEM, MULTIPLE USERS, SHARED RESOURCES.&rdquo;
            </p>
            <div className="mx-auto mt-7 h-0.5 w-20 bg-[#5C1F2E]" aria-hidden="true" />
          </blockquote>
        </Reveal>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#1B2A3D]/15 pt-8 pb-16 sm:pb-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <p className="text-base font-semibold text-[#1B2A3D]">Multi-user OS</p>

            <nav
              aria-label="ลิงก์ย้อนกลับไปยังหัวข้อ"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#1B2A3D]/75"
            >
              {PRESENTATION_SECTIONS.slice(0, 6).map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onJumpToSection(sec.id)}
                  className="cursor-pointer transition-colors hover:text-[#5C1F2E] whitespace-nowrap shrink-0"
                >
                  {sec.number}. {sec.shortLabel}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#5C1F2E] px-4 py-2 text-xs font-semibold text-[#FBF8F0] transition-colors hover:bg-[#73293B] whitespace-nowrap shrink-0"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>กลับด้านบน</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
