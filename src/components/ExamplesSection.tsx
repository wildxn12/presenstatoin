import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  OS_COMPARISON_SPECS,
  OS_EXAMPLES,
} from '../data/presentationData';
import { OsLogo } from './OsLogo';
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
              <span className="font-mono text-xs font-medium tracking-wider text-[#5C1F2E] tabular-nums">
                05 · ระบบปฏิบัติการต้นแบบ
              </span>
              <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                ตัวอย่างระบบปฏิบัติการ
              </h2>
            </div>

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

        {viewMode === 'cards' ? (
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            {OS_EXAMPLES.map((os, idx) => (
              <Reveal key={os.id} variant={idx === 0 ? 'left' : 'right'} delayMs={idx * 90}>
                <article className="group flex h-full flex-col rounded-lg border border-[#1B2A3D]/15 bg-[#F7F2E4] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#5C1F2E]/50">
                  <div className="flex items-center justify-between gap-4 border-b border-[#1B2A3D]/15 pb-5">
                    <div>
                      <span className="font-mono text-xs text-[#5C1F2E]">
                        {os.originNote}
                      </span>
                      <h3 className="mt-1 text-3xl font-bold tracking-wide text-[#1B2A3D]">
                        {os.name}
                      </h3>
                    </div>

                    <div className="transition-transform duration-200 group-hover:scale-105">
                      <OsLogo os={os.id} size="lg" />
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {os.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-3 text-base text-[#1B2A3D]/88"
                      >
                        <Check className="h-4 w-4 text-[#5C1F2E] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delayMs={60} className="mt-12">
            <div className="overflow-x-auto rounded-lg border border-[#1B2A3D]/18 bg-[#F7F2E4]">
              <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[#5C1F2E] bg-[#EDE3C8]">
                    <th className="px-6 py-3.5 font-semibold text-[#1B2A3D]">ประเด็น</th>
                    <th className="px-6 py-3.5 text-base font-bold text-[#1B2A3D]">
                      <span className="inline-flex items-center gap-2">
                        <OsLogo os="unix" size="sm" />
                        <span>UNIX</span>
                      </span>
                    </th>
                    <th className="px-6 py-3.5 text-base font-bold text-[#5C1F2E]">
                      <span className="inline-flex items-center gap-2">
                        <OsLogo os="linux" size="sm" />
                        <span>LINUX</span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B2A3D]/12">
                  {OS_COMPARISON_SPECS.map((spec) => (
                    <tr key={spec.criteria} className="hover:bg-[#FBF8F0]">
                      <th scope="row" className="px-6 py-3.5 font-semibold text-[#1B2A3D]">
                        {spec.criteria}
                      </th>
                      <td className="px-6 py-3.5 text-[#1B2A3D]/85">{spec.unix}</td>
                      <td className="px-6 py-3.5 font-medium text-[#1B2A3D]">{spec.linux}</td>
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
