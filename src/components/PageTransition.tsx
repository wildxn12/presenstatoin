import React from 'react';
import type { SectionMeta } from '../data/presentationData';

interface PageTransitionProps {
  transitionKey: number;
  direction: 'forward' | 'backward';
  targetSection: SectionMeta | null;
  active: boolean;
}

export function PageTransition({
  transitionKey,
  direction,
  targetSection,
  active,
}: PageTransitionProps) {
  if (!active || !targetSection) return null;

  const isForward = direction === 'forward';

  return (
    <div
      key={transitionKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {/* Trailing Burgundy Leather Accent Ribbon */}
      <div
        className={`absolute inset-0 bg-[#5C1F2E] ${
          isForward ? 'curtain-ribbon-forward' : 'curtain-ribbon-backward'
        }`}
      />

      {/* Primary Light Parchment Curtain Layer */}
      <div
        className={`absolute inset-0 flex items-center justify-center border-x border-[#1B2A3D]/20 bg-[#EDE3C8] ${
          isForward ? 'curtain-forward' : 'curtain-backward'
        }`}
      >
        {/* Subtle decorative architectural grid */}
        <div className="editorial-light-grid absolute inset-0 opacity-70" />

        {/* Destination Chapter Callout */}
        <div className="curtain-label-pop relative z-10 flex flex-col items-center px-6 text-center">
          <span className="font-mono text-sm font-semibold tracking-[0.22em] text-[#5C1F2E] tabular-nums">
            {targetSection.number} / 07
          </span>

          <div
            className="curtain-rule-grow my-4 h-0.5 w-20 origin-center bg-[#5C1F2E]"
          />

          <p className="font-display text-2xl font-bold tracking-tight text-[#1B2A3D] sm:text-4xl">
            {targetSection.titleTh}
          </p>

          <span className="mt-2.5 text-xs font-medium text-[#1B2A3D]/65">
            {isForward ? 'กำลังเลื่อนไปยังหน้าถัดไป' : 'กำลังย้อนกลับไปยังหน้าก่อนหน้า'}
          </span>
        </div>
      </div>
    </div>
  );
}
