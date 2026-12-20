import React, { useState } from 'react';
import { Check, Layers, Server, Terminal } from 'lucide-react';
import {
  EXAMPLES_DIPTYCH_URL,
  OS_COMPARISON_SPECS,
  OS_EXAMPLES,
} from '../data/presentationData';
import { ImageFrame } from './ImageFrame';
import { Reveal } from './Reveal';

export function ExamplesSection() {
  const [viewMode, setViewMode] = useState<'cards' | 'compare'>('cards');

  return (
    <section
      id="examples"
      className="editorial-light-grid border-b border-[#1B2A3D]/12 bg-[#FBF8F0] py-20 text-[#1B2A3D] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1B2A3D]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#5C1F2E]">
                <span className="font-mono tabular-nums">05</span>
                <span aria-hidden="true">·</span>
                <span>ระบบปฏิบัติการต้นแบบ</span>
              </div>
              <h2 className="mt-2 font-serif-thai text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                ตัวอย่างระบบปฏิบัติการ
              </h2>
            </div>

            {/* Interactive View Switcher */}
            <div
              role="tablist"
              aria-label="รูปแบบการแสดงผลเปรียบเทียบ"
              className="flex items-center gap-1 rounded-md border border-[#1B2A3D]/15 bg-[#F7F2E4] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'cards'}
                onClick={() => setViewMode('cards')}
                className={`cursor-pointer rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'cards'
                    ? 'bg-[#5C1F2E] text-[#FBF8F0]'
                    : 'text-[#1B2A3D]/75 hover:text-[#1B2A3D]'
                }`}
              >
                การ์ดนำเสนอ
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'compare'}
                onClick={() => setViewMode('compare')}
                className={`cursor-pointer rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'compare'
                    ? 'bg-[#5C1F2E] text-[#FBF8F0]'
                    : 'text-[#1B2A3D]/75 hover:text-[#1B2A3D]'
                }`}
              >
                ตารางเปรียบเทียบ
              </button>
            </div>
          </div>
        </Reveal>

        {/* Panoramic Editorial Diptych Plate */}
        <Reveal variant="scale" delayMs={80} className="mt-10">
          <div className="rounded-xl border border-[#1B2A3D]/12 bg-[#F7F2E4] p-3 sm:p-4">
            <ImageFrame
              src={EXAMPLES_DIPTYCH_URL}
              alt="ภาพเปรียบเทียบสถาปัตยกรรมเซิร์ฟเวอร์องค์กรแบบเมนเฟรมของ UNIX และคลัสเตอร์เซิร์ฟเวอร์แบบกระจายตัวของ Linux"
              aspectClass="aspect-[16/8]"
              surface="light"
              caption="ซ้าย: สถาปัตยกรรมเซิร์ฟเวอร์เมนเฟรมแบบ UNIX · ขวา: คลัสเตอร์เซิร์ฟเวอร์แบบกระจายตัวของ Linux"
            />
          </div>
        </Reveal>

        {/* View Mode Content */}
        {viewMode === 'cards' ? (
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            {OS_EXAMPLES.map((os, idx) => {
              const Icon = os.id === 'unix' ? Server : Terminal;
              return (
                <Reveal key={os.id} variant={idx === 0 ? 'left' : 'right'} delayMs={idx * 90}>
                  <article className="group flex h-full flex-col justify-between rounded-lg border border-[#1B2A3D]/15 bg-[#F7F2E4] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#5C1F2E]/50 sm:p-8">
                    <div>
                      <div className="flex items-start justify-between gap-4 border-b border-[#1B2A3D]/15 pb-5">
                        <div>
                          <span className="text-xs text-[#1B2A3D]/65">
                            {os.originNote}
                          </span>
                          <h3 className="mt-1.5 font-display text-3xl font-bold tracking-wide text-[#1B2A3D] sm:text-4xl">
                            {os.name}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#5C1F2E]">
                            {os.subtitle}
                          </p>
                        </div>

                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-[#1B2A3D]/15 bg-[#FBF8F0] text-[#1B2A3D] transition-colors group-hover:border-[#5C1F2E] group-hover:bg-[#5C1F2E] group-hover:text-[#FBF8F0] shrink-0">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <ul className="mt-6 space-y-3.5">
                        {os.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#1B2A3D]/88 sm:text-[0.95rem]"
                          >
                            <Check
                              className="mt-1 h-4 w-4 text-[#5C1F2E] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-[#1B2A3D]/15 pt-5">
                      <p className="text-xs font-semibold text-[#5C1F2E]">
                        {os.extraFactLabel}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1B2A3D]/80">
                        {os.extraFactValue}
                      </p>
                      {os.distributions && (
                        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#1B2A3D]/75">
                          <Layers className="h-3.5 w-3.5 text-[#5C1F2E] shrink-0" aria-hidden="true" />
                          <span>{os.distributions.join(' · ')}</span>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <Reveal delayMs={60} className="mt-10">
            <div className="overflow-x-auto rounded-lg border border-[#1B2A3D]/18 bg-[#F7F2E4]">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[#5C1F2E] bg-[#EDE3C8]">
                    <th className="px-6 py-4 font-semibold text-[#1B2A3D]">
                      ประเด็นเปรียบเทียบ
                    </th>
                    <th className="px-6 py-4 font-display text-lg font-bold text-[#1B2A3D]">
                      UNIX
                    </th>
                    <th className="px-6 py-4 font-display text-lg font-bold text-[#5C1F2E]">
                      LINUX
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B2A3D]/12">
                  {OS_COMPARISON_SPECS.map((spec) => (
                    <tr
                      key={spec.criteria}
                      className="transition-colors hover:bg-[#FBF8F0]"
                    >
                      <th
                        scope="row"
                        className="px-6 py-4 align-top font-semibold text-[#1B2A3D]"
                      >
                        {spec.criteria}
                      </th>
                      <td className="px-6 py-4 align-top leading-relaxed text-[#1B2A3D]/85">
                        {spec.unix}
                      </td>
                      <td className="px-6 py-4 align-top leading-relaxed text-[#1B2A3D]/85">
                        {spec.linux}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
