import React from 'react';
import { Building2, GraduationCap, Hospital, Server } from 'lucide-react';
import { APPLICATION_DOMAINS } from '../data/presentationData';
import { ImageFrame } from './ImageFrame';
import { Reveal } from './Reveal';

const DOMAIN_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  education: GraduationCap,
  business: Building2,
  datacenter: Server,
  healthcare: Hospital,
};

export function ApplicationSection() {
  return (
    <section
      id="application"
      className="editorial-paper-tint border-b border-[#1B2A3D]/12 bg-[#EDE3C8]/75 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1B2A3D]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#5C1F2E]">
                <span className="font-mono tabular-nums">06</span>
                <span aria-hidden="true">·</span>
                <span>การนำไปใช้งานจริง</span>
              </div>
              <h2 className="mt-2 font-serif-thai text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                เหมาะกับองค์กรหรือธุรกิจแบบใด?
              </h2>
            </div>
            <p className="text-xs text-[#1B2A3D]/65">
              Real-World Applications · 4 กลุ่มองค์กรหลัก
            </p>
          </div>
        </Reveal>

        {/* 2x2 Gallery Cards */}
        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2">
          {APPLICATION_DOMAINS.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[domain.id] || Server;
            return (
              <Reveal key={domain.id} variant={idx % 2 === 0 ? 'left' : 'right'} delayMs={(idx % 2) * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] transition-all duration-200 hover:-translate-y-1 hover:border-[#5C1F2E]/50">
                  <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                    <ImageFrame
                      src={domain.imageUrl}
                      alt={domain.imageAlt}
                      aspectClass="aspect-[4/3]"
                      surface="light"
                      imgClassName="group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 pt-5 sm:p-7 sm:pt-5">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs tabular-nums text-[#5C1F2E]">
                          {domain.index} · {domain.titleEn}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#1B2A3D] transition-colors group-hover:text-[#5C1F2E]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-2.5 font-serif-thai text-2xl font-semibold leading-snug text-[#1B2A3D]">
                        {domain.titleTh}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.8] text-[#1B2A3D]/80 sm:text-[0.95rem]">
                        {domain.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#1B2A3D]/12 pt-4">
                      <p className="text-xs leading-relaxed text-[#1B2A3D]/70">
                        <strong className="font-semibold text-[#5C1F2E]">
                          ตัวอย่างการใช้งาน:{' '}
                        </strong>
                        {domain.useCase}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
