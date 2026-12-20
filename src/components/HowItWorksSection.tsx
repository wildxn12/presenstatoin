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
    }, 2000);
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
              <span className="font-mono text-xs font-medium tracking-wider text-[#5C1F2E] tabular-nums">
                03 · กระบวนการทำงาน
              </span>
              <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                หลักการทำงาน
              </h2>
            </div>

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
                    <span>หยุด</span>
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
                aria-label="เริ่มจำลองใหม่"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#1B2A3D]/20 bg-transparent text-[#1B2A3D] transition-colors hover:bg-[#F7F2E4]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive Connected Flow Diagram */}
        <Reveal delayMs={80} className="mt-14">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[3.1rem] right-[10%] left-[10%] hidden h-6 lg:block"
            >
              <svg viewBox="0 0 800 24" className="h-full w-full" preserveAspectRatio="none">
                <line x1="0" y1="12" x2="800" y2="12" stroke="#1B2A3D" strokeOpacity="0.18" strokeWidth="2" />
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

                      <h3 className="mt-5 text-base font-semibold leading-snug text-[#1B2A3D]">
                        {step.titleEn}
                      </h3>
                      <p className="mt-1 text-sm text-[#1B2A3D]/80">
                        {step.titleTh}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Compact Single-Row Focus Strip */}
        <Reveal delayMs={120} className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#1B2A3D]/18 bg-[#F7F2E4] px-6 py-5">
            <div>
              <p className="text-base font-semibold text-[#1B2A3D] sm:text-lg">
                <span className="mr-2 font-mono text-sm text-[#5C1F2E] tabular-nums">
                  {activeStep.stepCode}
                </span>
                {activeStep.titleEn} —{' '}
                <span className="font-medium text-[#5C1F2E]">{activeStep.titleTh}</span>
              </p>
              <p className="mt-1 text-sm text-[#1B2A3D]/80">
                {activeStep.summary}
              </p>
            </div>

            <code className="rounded-md border border-[#1B2A3D]/15 bg-[#FBF8F0] px-4 py-2 font-mono text-xs font-medium text-[#1B2A3D]">
              {activeStep.exampleOutput}
            </code>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
