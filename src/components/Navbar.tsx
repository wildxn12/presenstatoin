import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/presentationData';

interface NavbarProps {
  activeSectionId: string;
  scrollProgress: number;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'introduction', label: 'บทนำ' },
  { id: 'how-it-works', label: 'หลักการทำงาน' },
  { id: 'user-management', label: 'การจัดการสิทธิ์' },
  { id: 'examples', label: 'ตัวอย่าง' },
  { id: 'application', label: 'การประยุกต์ใช้' },
];

export function Navbar({ activeSectionId, scrollProgress, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1B2A3D]/12 bg-[#FBF8F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="cursor-pointer font-display text-lg font-semibold tracking-tight text-[#1B2A3D] transition-opacity duration-200 hover:opacity-80 whitespace-nowrap shrink-0"
        >
          Multi-user OS
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="สารบัญการนำเสนอ"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative cursor-pointer py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#5C1F2E]'
                    : 'text-[#1B2A3D]/75 hover:text-[#1B2A3D]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#5C1F2E] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('conclusion')}
            className="hidden cursor-pointer rounded-md bg-[#5C1F2E] px-4 py-2 text-sm font-medium text-[#FBF8F0] transition-colors duration-200 hover:bg-[#73293B] md:inline-flex whitespace-nowrap shrink-0"
          >
            สรุปบทเรียน
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#1B2A3D]/20 text-[#1B2A3D] transition-colors duration-200 hover:bg-[#EDE3C8] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#1B2A3D]/10"
      >
        <div
          className="h-full origin-left bg-[#5C1F2E] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="เมนูนำทางมือถือ"
          className="border-b border-[#1B2A3D]/12 bg-[#FBF8F0] px-6 py-4 md:hidden"
        >
          <ul className="divide-y divide-[#1B2A3D]/10">
            {PRESENTATION_SECTIONS.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(sec.id)}
                    className={`flex w-full cursor-pointer items-center justify-between py-3 text-left text-sm transition-colors ${
                      isActive
                        ? 'font-semibold text-[#5C1F2E]'
                        : 'text-[#1B2A3D]/80 hover:text-[#1B2A3D]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#5C1F2E]/75">
                        {sec.number}
                      </span>
                      <span>{sec.shortLabel}</span>
                    </span>
                    {isActive && (
                      <span className="text-xs text-[#5C1F2E]">กำลังแสดง</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
