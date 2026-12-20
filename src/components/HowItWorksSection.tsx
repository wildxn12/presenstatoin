import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  KeyRound,
  LogIn,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/presentationData';
import { Reveal } from './Reveal';

const STEP_ICONS = [LogIn, KeyRound, ShieldCheck, Cpu, Terminal];

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= WORKFLOW_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeStep = WORKFLOW_STEPS[activeIndex];

  const handleSelect = (idx: number) => {
    setIsPlaying(false);
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => Math.min(WORKFLOW_STEPS.length - 1, prev + 1));
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeIndex >= WORKFLOW_STEPS.length - 1) {
        setActiveIndex(0);
      }
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveIndex(0);
  };

  return (
    <section
      id="how-it-works"
      className="editorial-light-grid border-b border-[#1B2A3D]/12 bg-[#FBF8F0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1B2A3D]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#5C1F2E]">
                <span className="font-mono tabular-nums">03</span>
                <span aria-hidden="true">·</span>
                <span>กระบวนการทำงาน</span>
              </div>
              <h2 className="mt-2 font-serif-thai text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                หลักการทำงาน
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1B2A3D]/75">
                คลิกที่แต่ละขั้นตอนบนแผนภาพหรือกดปุ่มเล่นจำลองเพื่อติดตามลำดับการทำงานตั้งแต่ผู้ใช้เข้าสู่ระบบจนสามารถประมวลผลได้จริง
              </p>
            </div>

            {/* Interactive Playback Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-md border border-[#1B2A3D]/20 bg-[#F7F2E4] px-3 text-xs font-medium text-[#1B2A3D] transition-colors hover:border-[#1B2A3D] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>ก่อนหน้า</span>
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#5C1F2E] px-4 text-xs font-semibold text-[#FBF8F0] transition-colors hover:bg-[#73293B] whitespace-nowrap shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>หยุดชั่วคราว</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>เล่นจำลอง</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === WORKFLOW_STEPS.length - 1}
                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-md border border-[#1B2A3D]/20 bg-[#F7F2E4] px-3 text-xs font-medium text-[#1B2A3D] transition-colors hover:border-[#1B2A3D] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <span>ถัดไป</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="เริ่มจำลองใหม่ตั้งแต่ขั้นตอนแรก"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#1B2A3D]/20 bg-transparent text-[#1B2A3D] transition-colors hover:bg-[#F7F2E4]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive Connected Flow Diagram */}
        <Reveal delayMs={80} className="mt-12">
          <div className="relative">
            {/* Horizontal connecting SVG track (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[3.1rem] right-[10%] left-[10%] hidden h-6 lg:block"
            >
              <svg viewBox="0 0 800 24" className="h-full w-full" preserveAspectRatio="none">
                <line
                  x1="0"
                  y1="12"
                  x2="800"
                  y2="12"
                  stroke="#1B2A3D"
                  strokeOpacity="0.18"
                  strokeWidth="2"
                />
                <line
                  x1="0"
                  y1="12"
                  x2={(activeIndex / (WORKFLOW_STEPS.length - 1)) * 800}
                  y2="12"
                  stroke="#5C1F2E"
                  strokeWidth="2.5"
                  className={activeIndex > 0 ? 'flow-line-active' : ''}
                />
              </svg>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {WORKFLOW_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx];
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <div key={step.id} className="relative flex flex-col">
                    {idx > 0 && (
                      <div
                        aria-hidden="true"
                        className={`mx-auto -mt-4 mb-0 h-4 w-px sm:hidden ${
                          isCompleted || isActive ? 'bg-[#5C1F2E]' : 'bg-[#1B2A3D]/20'
                        }`}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => handleSelect(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group relative flex h-full cursor-pointer flex-col items-start rounded-lg border p-5 text-left transition-all duration-200 ${
                        isActive
                          ? '-translate-y-1 border-[#5C1F2E] bg-[#EDE3C8] text-[#1B2A3D] ring-1 ring-[#5C1F2E]'
                          : isCompleted
                          ? 'border-[#5C1F2E]/40 bg-[#F7F2E4] text-[#1B2A3D] hover:border-[#5C1F2E]'
                          : 'border-[#1B2A3D]/15 bg-[#F7F2E4]/65 text-[#1B2A3D] hover:border-[#1B2A3D]/45 hover:bg-[#F7F2E4]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
                            isActive
                              ? 'border-[#5C1F2E] bg-[#5C1F2E] text-[#FBF8F0]'
                              : isCompleted
                              ? 'border-[#5C1F2E]/35 bg-[#5C1F2E]/10 text-[#5C1F2E]'
                              : 'border-[#1B2A3D]/20 bg-[#FBF8F0] text-[#1B2A3D]'
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive || isCompleted
                              ? 'font-semibold text-[#5C1F2E]'
                              : 'text-[#1B2A3D]/55'
                          }`}
                        >
                          {step.stepCode}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-base font-semibold leading-snug text-[#1B2A3D]">
                        {step.titleEn}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1B2A3D]/80">
                        {step.titleTh}
                      </p>

                      <span
                        className={`mt-4 text-[11px] font-medium ${
                          isActive
                            ? 'text-[#5C1F2E]'
                            : isCompleted
                            ? 'text-[#5C1F2E]/85'
                            : 'text-[#1B2A3D]/55'
                        }`}
                      >
                        {isActive
                          ? 'ขั้นตอนที่กำลังแสดง'
                          : isCompleted
                          ? 'ผ่านขั้นตอนแล้ว'
                          : 'คลิกเพื่อดูรายละเอียด'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Active Step Editorial Detail Panel (Light Theme) */}
        <Reveal delayMs={140} className="mt-8">
          <div className="rounded-lg border border-[#1B2A3D]/18 bg-[#F7F2E4] p-7 text-[#1B2A3D] sm:p-9">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C1F2E]">
                  <span className="font-mono tabular-nums">
                    ขั้นตอนที่ {activeStep.stepCode} / 05
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.systemComponent}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-[#1B2A3D] sm:text-3xl">
                  {activeStep.titleEn}{' '}
                  <span className="font-serif-thai text-xl font-normal text-[#5C1F2E] sm:text-2xl">
                    — {activeStep.titleTh}
                  </span>
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#1B2A3D]/88">
                  {activeStep.summary}
                </p>

                <p className="mt-4 border-t border-[#1B2A3D]/12 pt-4 text-sm leading-relaxed text-[#1B2A3D]/78">
                  <strong className="font-semibold text-[#1B2A3D]">การทำงานเบื้องหลัง: </strong>
                  {activeStep.internalAction}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-md border border-[#1B2A3D]/15 bg-[#FBF8F0] p-5">
                  <p className="text-xs font-medium text-[#5C1F2E]">
                    ตัวอย่างสถานะการทำงานในระดับระบบ
                  </p>
                  <p className="mt-3 break-words font-mono text-xs leading-relaxed text-[#1B2A3D] sm:text-[13px]">
                    {activeStep.exampleOutput}
                  </p>

                  {/* Linear step progress bar */}
                  <div className="mt-6 flex items-center justify-between text-[11px] text-[#1B2A3D]/70">
                    <span>ความคืบหน้าของวงจรการเข้าใช้งาน</span>
                    <span className="font-mono font-medium tabular-nums text-[#5C1F2E]">
                      {Math.round(((activeIndex + 1) / WORKFLOW_STEPS.length) * 100)}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1B2A3D]/12">
                    <div
                      className="h-full origin-left bg-[#5C1F2E] transition-transform duration-300 ease-out"
                      style={{
                        transform: `scaleX(${(activeIndex + 1) / WORKFLOW_STEPS.length})`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
