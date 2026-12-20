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
          <div className="border-b border-[#1B2A3D]/15 pb-6">
            <span className="font-mono text-xs font-medium tracking-wider text-[#5C1F2E] tabular-nums">
              06 · การประยุกต์ใช้
            </span>
            <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
              เหมาะกับองค์กรหรือธุรกิจแบบใด?
            </h2>
          </div>
        </Reveal>

        {/* Single-Row 4-Column Gallery Grid on Desktop */}
        <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {APPLICATION_DOMAINS.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[domain.id] || Server;
            return (
              <Reveal
                key={domain.id}
                variant="up"
                delayMs={idx * 70}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] transition-all duration-200 hover:-translate-y-1 hover:border-[#5C1F2E]/50">
                  <div className="p-3 pb-0">
                    <ImageFrame
                      src={domain.imageUrl}
                      alt={domain.imageAlt}
                      aspectClass="aspect-[4/3]"
                      surface="light"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 pt-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] tabular-nums text-[#5C1F2E] whitespace-nowrap">
                          {domain.index} · {domain.titleEn}
                        </span>
                        <Icon
                          className="h-4 w-4 text-[#1B2A3D] transition-colors group-hover:text-[#5C1F2E] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-2 text-base font-semibold leading-snug text-[#1B2A3D]">
                        {domain.titleTh}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#1B2A3D]/75">
                        {domain.shortLine}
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
