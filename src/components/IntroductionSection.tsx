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
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1B2A3D]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#5C1F2E]">
                <span className="font-mono tabular-nums">02</span>
                <span aria-hidden="true">·</span>
                <span>บทนำ</span>
              </div>
              <h2 className="mt-2 font-serif-thai text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                ความหมายและลักษณะการทำงาน
              </h2>
            </div>
            <p className="text-xs text-[#1B2A3D]/65">
              Introduction · แนวคิดพื้นฐานของระบบ
            </p>
          </div>
        </Reveal>

        {/* Lead Definition + Architectural SVG Plate */}
        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="left" className="flex flex-col justify-center lg:col-span-7">
            <p className="max-w-2xl text-lg leading-[1.9] text-[#1B2A3D] sm:text-[1.18rem]">
              <span className="font-display font-semibold text-[#5C1F2E]">Multi-user OS</span>{' '}
              คือ ระบบปฏิบัติการที่รองรับผู้ใช้งานหลายคนให้สามารถเข้าใช้งานระบบคอมพิวเตอร์เดียวกันได้พร้อมกัน
              โดยระบบจะจัดสรรทรัพยากรและควบคุมการทำงานของผู้ใช้แต่ละคน
            </p>

            <div className="mt-8 border-t border-[#1B2A3D]/15 pt-6">
              <p className="text-sm leading-relaxed text-[#1B2A3D]/78">
                หัวใจสำคัญไม่ใช่เพียงการเปิดให้ล็อกอินพร้อมกันได้หลายหน้าจอ แต่คือการทำให้ผู้ใช้แต่ละคนทำงานได้อย่างเป็นอิสระ
                เสมือนมีคอมพิวเตอร์ส่วนตัว ทั้งที่กำลังแบ่งปันหน่วยประมวลผลและหน่วยความจำชุดเดียวกันอยู่เบื้องหลัง
              </p>
            </div>
          </Reveal>

          <Reveal variant="scale" delayMs={120} className="lg:col-span-5">
            <figure className="flex h-full flex-col justify-between rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] p-6">
              <svg
                viewBox="0 0 360 210"
                className="h-auto w-full"
                role="img"
                aria-label="แผนภาพจำลองการแบ่งปันทรัพยากรจากเคอร์เนลกลางไปยังผู้ใช้ 4 บัญชี"
              >
                {/* Connecting lines */}
                <g stroke="#1B2A3D" strokeWidth="1.2" strokeOpacity="0.38" fill="none">
                  <path d="M 180 96 L 68 38" />
                  <path d="M 180 96 L 292 38" />
                  <path d="M 180 114 L 68 172" />
                  <path d="M 180 114 L 292 172" />
                  <line x1="180" y1="60" x2="180" y2="150" strokeDasharray="3 4" strokeOpacity="0.22" />
                </g>

                {/* Central Resource Core (Light theme!) */}
                <rect x="114" y="64" width="132" height="82" rx="8" fill="#F7F2E4" stroke="#1B2A3D" strokeWidth="1.5" />
                <rect x="122" y="72" width="116" height="66" rx="5" fill="none" stroke="#5C1F2E" strokeOpacity="0.3" strokeWidth="1" />
                <rect x="148" y="86" width="64" height="7" rx="2" fill="#5C1F2E" />
                <text x="180" y="111" textAnchor="middle" fill="#1B2A3D" fontSize="11" fontWeight="600" fontFamily="Prompt, sans-serif">
                  แกนกลางระบบ (OS)
                </text>
                <text x="180" y="126" textAnchor="middle" fill="#5C1F2E" fontSize="8.5" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
                  CPU · RAM · DISK
                </text>

                {/* 4 User Nodes */}
                {[
                  { x: 16, y: 16, label: 'บัญชี A', uid: 'UID 1001' },
                  { x: 256, y: 16, label: 'บัญชี B', uid: 'UID 1002' },
                  { x: 16, y: 150, label: 'บัญชี C', uid: 'UID 1003' },
                  { x: 256, y: 150, label: 'บัญชี D', uid: 'UID 1004' },
                ].map((node) => (
                  <g key={node.uid}>
                    <rect
                      x={node.x}
                      y={node.y}
                      width="88"
                      height="44"
                      rx="6"
                      fill="#EDE3C8"
                      stroke="#1B2A3D"
                      strokeOpacity="0.65"
                      strokeWidth="1.1"
                    />
                    <rect
                      x={node.x + 8}
                      y={node.y + 9}
                      width="6"
                      height="6"
                      rx="1"
                      fill="#5C1F2E"
                    />
                    <text
                      x={node.x + 20}
                      y={node.y + 18}
                      fill="#1B2A3D"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="Prompt, sans-serif"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x + 20}
                      y={node.y + 33}
                      fill="#1B2A3D"
                      fillOpacity="0.68"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {node.uid}
                    </text>
                  </g>
                ))}
              </svg>
              <figcaption className="mt-4 border-t border-[#1B2A3D]/12 pt-3 text-xs leading-relaxed text-[#1B2A3D]/70">
                ภาพที่ 2 · ระบบปฏิบัติการทำหน้าที่จัดสรรทรัพยากรส่วนกลางและแยกขอบเขตข้อมูลให้แต่ละบัญชีผู้ใช้
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* 4 Core Properties Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INTRO_FEATURES.map((item, idx) => {
            const Icon = FEATURE_ICONS[item.key] || Users;
            return (
              <Reveal key={item.key} delayMs={idx * 70}>
                <article className="group flex h-full flex-col justify-between rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#5C1F2E]/50">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tabular-nums text-[#5C1F2E]">
                        {item.index}
                      </span>
                      <Icon
                        className="h-5 w-5 text-[#1B2A3D] transition-colors duration-200 group-hover:text-[#5C1F2E]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#1B2A3D]">
                      {item.titleEn}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#5C1F2E]">
                      {item.titleTh}
                    </p>

                    <p className="mt-4 text-sm leading-[1.75] text-[#1B2A3D]/80">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#1B2A3D]/12 pt-3.5 text-xs leading-relaxed text-[#1B2A3D]/65">
                    {item.detail}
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
