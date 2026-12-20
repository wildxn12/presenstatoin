import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/presentationData';
import { Reveal } from './Reveal';

interface ConclusionSectionProps {
  onBackToTop: () => void;
  onJumpToSection: (sectionId: string) => void;
}

const PILLARS = [
  {
    index: '01',
    heading: 'One System',
    thai: 'หนึ่งโครงสร้างพื้นฐานกลาง',
    desc: 'ลดความซ้ำซ้อนและบริหารจัดการฮาร์ดแวร์และซอฟต์แวร์จากจุดศูนย์กลางเดียว',
  },
  {
    index: '02',
    heading: 'Multiple Users',
    thai: 'แยกตัวตนและสิทธิ์รายบุคคล',
    desc: 'รองรับหลายบัญชีพร้อมกันภายใต้ระบบยืนยันตัวตนและการควบคุมสิทธิ์ rwx ที่รัดกุม',
  },
  {
    index: '03',
    heading: 'Shared Resources',
    thai: 'แบ่งปันทรัพยากรอย่างสมดุล',
    desc: 'จัดสรร CPU หน่วยความจำ และพื้นที่จัดเก็บข้อมูลให้ผู้ใช้ทุกคนทำงานร่วมกันอย่างปลอดภัย',
  },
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
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#5C1F2E]">
              <span className="font-mono tabular-nums">07</span>
              <span aria-hidden="true">·</span>
              <span>บทสรุป</span>
            </div>

            <h2 className="mt-3 font-serif-thai text-4xl font-semibold text-[#1B2A3D] sm:text-5xl">
              สรุป
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-lg leading-[1.9] text-[#1B2A3D]/85 sm:text-xl">
              Multi-user OS ช่วยให้ผู้ใช้งานหลายคนสามารถใช้ระบบคอมพิวเตอร์ร่วมกันได้อย่างมีประสิทธิภาพ
              ผ่านการจัดการบัญชีผู้ใช้ การแบ่งปันทรัพยากร และการกำหนดสิทธิ์ในการเข้าถึงข้อมูล
              เพื่อรักษาความปลอดภัยของระบบ
            </p>
          </div>
        </Reveal>

        {/* Three Editorial Takeaway Pillars */}
        <Reveal delayMs={90}>
          <div className="mt-14 grid gap-6 border-y border-[#1B2A3D]/15 py-10 md:grid-cols-3 md:gap-10">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="flex flex-col items-start">
                <span className="font-mono text-xs font-medium tabular-nums text-[#5C1F2E]">
                  {pillar.index}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#1B2A3D]">
                  {pillar.heading}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#5C1F2E]">
                  {pillar.thai}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#1B2A3D]/78">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Closing Editorial Quote */}
        <Reveal delayMs={140}>
          <blockquote className="my-16 text-center sm:my-20">
            <div className="mx-auto mb-7 h-0.5 w-20 bg-[#5C1F2E]" aria-hidden="true" />
            <p className="mx-auto max-w-4xl font-display text-[clamp(1.5rem,3.4vw,2.75rem)] font-semibold leading-[1.3] tracking-wide text-[#1B2A3D]">
              &ldquo;ONE SYSTEM, MULTIPLE USERS, SHARED RESOURCES.&rdquo;
            </p>
            <div className="mx-auto mt-7 h-0.5 w-20 bg-[#5C1F2E]" aria-hidden="true" />
          </blockquote>
        </Reveal>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#1B2A3D]/15 pt-8 pb-16 sm:pb-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-base font-semibold text-[#1B2A3D]">
                Multi-user OS
              </p>
              <p className="mt-1 text-xs text-[#1B2A3D]/65">
                สื่อนำเสนอเพื่อการเรียนรู้ · หัวข้อระบบปฏิบัติการแบบหลายผู้ใช้
              </p>
            </div>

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
