import React from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/presentationData';

interface SlideControlsProps {
  activeIndex: number;
  showBackToTop: boolean;
  keyFlash: 'prev' | 'next' | null;
  onPrev: () => void;
  onNext: () => void;
  onJumpTo: (sectionId: string) => void;
  onBackToTop: () => void;
}

export function SlideControls({
  activeIndex,
  showBackToTop,
  keyFlash,
  onPrev,
  onNext,
  onJumpTo,
  onBackToTop,
}: SlideControlsProps) {
  const current = PRESENTATION_SECTIONS[activeIndex] ?? PRESENTATION_SECTIONS[0];
  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= PRESENTATION_SECTIONS.length - 1;

  return (
    <>
      {/* Desktop Right-Edge Chapter Progress Rail (Light Theme) */}
      <aside
        aria-label="ตัวระบุตำแหน่งหัวข้อปัจจุบัน"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:flex"
      >
        {PRESENTATION_SECTIONS.map((sec, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onJumpTo(sec.id)}
              title={`${sec.number} · ${sec.shortLabel}`}
              aria-label={`ไปยังส่วนที่ ${sec.number} ${sec.shortLabel}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex h-5 w-5 cursor-pointer items-center justify-center rounded-full"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-3 w-3 bg-[#5C1F2E] ring-2 ring-[#5C1F2E]/25'
                    : 'h-1.5 w-1.5 bg-[#1B2A3D]/30 group-hover:h-2 group-hover:w-2 group-hover:bg-[#5C1F2E]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Compact Floating Slide Controls (Light Theme + Key Press Bounce) */}
      <div
        role="region"
        aria-label="ปุ่มควบคุมการเลื่อนสไลด์"
        className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6"
      >
        <span className="hidden items-center gap-1.5 rounded-lg border border-[#1B2A3D]/12 bg-[#FBF8F0]/90 px-3 py-2 text-[11px] font-medium text-[#1B2A3D]/65 backdrop-blur-md lg:inline-flex">
          <kbd className="rounded border border-[#1B2A3D]/20 bg-[#F7F2E4] px-1.5 py-0.5 font-mono text-[10px] text-[#1B2A3D]">
            ←
          </kbd>
          <kbd className="rounded border border-[#1B2A3D]/20 bg-[#F7F2E4] px-1.5 py-0.5 font-mono text-[10px] text-[#1B2A3D]">
            →
          </kbd>
          <span className="ml-0.5">เลื่อนสไลด์</span>
        </span>

        <div className="flex h-11 items-center gap-1 rounded-lg border border-[#1B2A3D]/18 bg-[#FBF8F0]/95 px-1.5 text-[#1B2A3D] shadow-md backdrop-blur-md">
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            aria-label="สไลด์ก่อนหน้า"
            className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 text-xs font-medium transition-colors hover:bg-[#EDE3C8] disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 ${
              keyFlash === 'prev'
                ? 'key-press-pulse bg-[#5C1F2E] text-[#FBF8F0]'
                : 'text-[#1B2A3D]'
            }`}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">ก่อนหน้า</span>
          </button>

          <span
            aria-live="polite"
            className="border-x border-[#1B2A3D]/15 px-3 font-mono text-xs font-medium tabular-nums text-[#5C1F2E] whitespace-nowrap shrink-0"
          >
            {current.number} / 0{PRESENTATION_SECTIONS.length}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            aria-label="สไลด์ถัดไป"
            className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 text-xs font-medium transition-colors hover:bg-[#EDE3C8] disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 ${
              keyFlash === 'next'
                ? 'key-press-pulse bg-[#5C1F2E] text-[#FBF8F0]'
                : 'text-[#1B2A3D]'
            }`}
          >
            <span className="hidden sm:inline">ถัดไป</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {showBackToTop && (
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="กลับขึ้นด้านบนสุด"
            title="กลับด้านบน"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#5C1F2E] bg-[#5C1F2E] text-[#FBF8F0] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#73293B]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  );
}
