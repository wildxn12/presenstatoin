import React from 'react';
import { Cpu, Layers, ShieldCheck, Users } from 'lucide-react';
import { INTRO_FEATURES } from '../data/presentationData';
import { Reveal } from './Reveal';

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  accounts: Users,
  resources: Layers,
  multitasking: Cpu,
  security: ShieldCheck,
};

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="editorial-paper-tint border-b border-[#1B2A3D]/12 bg-[#EDE3C8]/75 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="border-b border-[#1B2A3D]/15 pb-6">
            <span className="font-mono text-xs font-medium tracking-wider text-[#5C1F2E] tabular-nums">
              02 · บทนำ
            </span>
            <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
              ความหมายและลักษณะการทำงาน
            </h2>
          </div>
        </Reveal>

        {/* Lead Definition + Architectural SVG Plate */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="left" className="lg:col-span-6">
            <p className="text-xl leading-[1.85] text-[#1B2A3D] sm:text-2xl">
              <span className="font-semibold text-[#5C1F2E]">Multi-user OS</span>{' '}
              คือ ระบบปฏิบัติการที่รองรับผู้ใช้หลายคนใช้งานเครื่องเดียวกันได้พร้อมกัน
              โดยจัดสรรทรัพยากรและควบคุมการทำงานแยกแต่ละคน
            </p>
          </Reveal>

          <Reveal variant="scale" delayMs={120} className="lg:col-span-6">
            <figure className="rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] p-6">
              <svg
                viewBox="0 0 360 190"
                className="h-auto w-full"
                role="img"
                aria-label="แผนภาพจำลองการแบ่งปันทรัพยากรจากเคอร์เนลกลางไปยังผู้ใช้ 4 บัญชี"
              >
                <g stroke="#1B2A3D" strokeWidth="1.2" strokeOpacity="0.38" fill="none">
                  <path d="M 180 86 L 70 36" />
                  <path d="M 180 86 L 290 36" />
                  <path d="M 180 104 L 70 154" />
                  <path d="M 180 104 L 290 154" />
                </g>

                <rect x="112" y="56" width="136" height="78" rx="8" fill="#F7F2E4" stroke="#1B2A3D" strokeWidth="1.5" />
                <rect x="148" y="76" width="64" height="6" rx="2" fill="#5C1F2E" />
                <text x="180" y="100" textAnchor="middle" fill="#1B2A3D" fontSize="11.5" fontWeight="600" fontFamily="Prompt, sans-serif">
                  แกนกลางระบบ (OS)
                </text>
                <text x="180" y="116" textAnchor="middle" fill="#5C1F2E" fontSize="8.5" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
                  CPU · RAM · DISK
                </text>

                {[
                  { x: 16, y: 14, label: 'ผู้ใช้ A' },
                  { x: 256, y: 14, label: 'ผู้ใช้ B' },
                  { x: 16, y: 132, label: 'ผู้ใช้ C' },
                  { x: 256, y: 132, label: 'ผู้ใช้ D' },
                ].map((node) => (
                  <g key={node.label}>
                    <rect
                      x={node.x}
                      y={node.y}
                      width="88"
                      height="42"
                      rx="6"
                      fill="#EDE3C8"
                      stroke="#1B2A3D"
                      strokeOpacity="0.65"
                      strokeWidth="1.1"
                    />
                    <rect x={node.x + 12} y={node.y + 18} width="6" height="6" rx="1" fill="#5C1F2E" />
                    <text
                      x={node.x + 26}
                      y={node.y + 25}
                      fill="#1B2A3D"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Prompt, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </figure>
          </Reveal>
        </div>

        {/* 4 Core Properties Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INTRO_FEATURES.map((item, idx) => {
            const Icon = FEATURE_ICONS[item.key] || Users;
            return (
              <Reveal key={item.key} delayMs={idx * 70}>
                <article className="group flex h-full flex-col rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#5C1F2E]/50">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tabular-nums text-[#5C1F2E]">
                      {item.index}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#1B2A3D] transition-colors duration-200 group-hover:text-[#5C1F2E]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold leading-snug text-[#1B2A3D]">
                    {item.titleEn}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5C1F2E]">
                    {item.titleTh}
                  </p>
                  <p className="mt-3 text-sm text-[#1B2A3D]/75">
                    {item.shortLine}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
