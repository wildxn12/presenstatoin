import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE_URL, PRESENTATION_SECTIONS } from '../data/presentationData';
import { ImageFrame } from './ImageFrame';

interface HeroSectionProps {
  onExplore: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function HeroSection({ onExplore, onJumpToSection }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="editorial-light-grid relative flex min-h-[calc(100vh-4.125rem)] flex-col justify-between border-b border-[#1B2A3D]/12 bg-[#F7F2E4] text-[#1B2A3D]"
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20">
        {/* Left Editorial Typography Column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#1B2A3D]/70">
            <span>เอกสารนำเสนอการเรียน</span>
            <span aria-hidden="true">·</span>
            <span>ระบบปฏิบัติการคอมพิวเตอร์</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#5C1F2E]">01 / 07</span>
          </div>

          <div className="mt-5 h-0.5 w-16 bg-[#5C1F2E]" aria-hidden="true" />

          <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-bold tracking-tight text-[#1B2A3D]">
            MULTI-USER OS
          </h1>

          <p className="mt-3 font-serif-thai text-2xl font-medium leading-snug text-[#5C1F2E] sm:text-3xl">
            ระบบปฏิบัติการแบบหลายผู้ใช้
          </p>

          <p className="mt-6 max-w-xl text-base leading-[1.85] text-[#1B2A3D]/80 sm:text-[1.0625rem]">
            &ldquo;เทคโนโลยีที่ทำให้ผู้ใช้งานหลายคนสามารถใช้ทรัพยากรคอมพิวเตอร์ร่วมกันได้อย่างมีประสิทธิภาพและปลอดภัย&rdquo;
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-md bg-[#5C1F2E] px-6 py-3 text-sm font-semibold tracking-wide text-[#FBF8F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#73293B] whitespace-nowrap shrink-0"
            >
              <span>Explore Topic</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="text-xs text-[#1B2A3D]/65">
              ใช้ปุ่มลูกศรซ้าย–ขวาบนแป้นพิมพ์เพื่อเลื่อนสไลด์ได้
            </span>
          </div>
        </div>

        {/* Right Editorial Plate Column */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-[#1B2A3D]/12 bg-[#FBF8F0] p-3 sm:p-4">
            <ImageFrame
              src={HERO_IMAGE_URL}
              alt="ภาพประกอบเซิร์ฟเวอร์กลางเชื่อมต่อกับผู้ใช้งานหลายคนพร้อมกัน"
              aspectClass="aspect-[16/10]"
              surface="light"
              priority
              caption="ภาพที่ 1 · แนวคิดสถาปัตยกรรมเซิร์ฟเวอร์กลางที่รองรับการเชื่อมต่อของผู้ใช้งานหลายบัญชี"
              className="mx-auto w-full"
            />
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Editorial Chapter Strip */}
      <div className="border-t border-[#1B2A3D]/12 bg-[#FBF8F0]/85">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-[#1B2A3D]/10 px-6 sm:grid-cols-4 lg:grid-cols-7 lg:px-8">
          {PRESENTATION_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => onJumpToSection(sec.id)}
              className="group flex cursor-pointer flex-col items-start gap-1 px-3 py-4 text-left transition-colors duration-200 hover:bg-[#EDE3C8]/75"
            >
              <span className="font-mono text-[11px] tabular-nums text-[#5C1F2E]/80 transition-colors group-hover:text-[#5C1F2E]">
                {sec.number}
              </span>
              <span className="w-full truncate text-xs font-medium text-[#1B2A3D]/85 transition-colors group-hover:text-[#1B2A3D]">
                {sec.shortLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
