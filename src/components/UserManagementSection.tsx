import React, { useState } from 'react';
import { Check, Lock, Shield, UserCheck, Users } from 'lucide-react';
import {
  ACCOUNT_ATTRIBUTES,
  PERMISSION_ITEMS,
  ROLE_COMPARISON_ROWS,
} from '../data/presentationData';
import { Reveal } from './Reveal';

type RoleScope = 'owner' | 'group' | 'others';
type PermFlag = 'r' | 'w' | 'x';

interface PermState {
  owner: Record<PermFlag, boolean>;
  group: Record<PermFlag, boolean>;
  others: Record<PermFlag, boolean>;
}

const SCOPE_LABELS: { key: RoleScope; label: string; sub: string }[] = [
  { key: 'owner', label: 'Owner', sub: 'เจ้าของไฟล์' },
  { key: 'group', label: 'Group', sub: 'กลุ่มผู้ใช้เดียวกัน' },
  { key: 'others', label: 'Others', sub: 'ผู้ใช้อื่นในระบบ' },
];

const FLAG_META: { key: PermFlag; label: string; weight: number }[] = [
  { key: 'r', label: 'Read (r)', weight: 4 },
  { key: 'w', label: 'Write (w)', weight: 2 },
  { key: 'x', label: 'Execute (x)', weight: 1 },
];

function formatScope(flags: Record<PermFlag, boolean>): { text: string; num: number } {
  const text = `${flags.r ? 'r' : '-'}${flags.w ? 'w' : '-'}${flags.x ? 'x' : '-'}`;
  const num = (flags.r ? 4 : 0) + (flags.w ? 2 : 0) + (flags.x ? 1 : 0);
  return { text, num };
}

export function UserManagementSection() {
  const [perms, setPerms] = useState<PermState>({
    owner: { r: true, w: true, x: true },
    group: { r: true, w: false, x: true },
    others: { r: true, w: false, x: false },
  });

  const togglePerm = (scope: RoleScope, flag: PermFlag) => {
    setPerms((prev) => ({
      ...prev,
      [scope]: {
        ...prev[scope],
        [flag]: !prev[scope][flag],
      },
    }));
  };

  const applyPreset = (preset: 'private' | 'team' | 'public') => {
    if (preset === 'private') {
      setPerms({
        owner: { r: true, w: true, x: false },
        group: { r: false, w: false, x: false },
        others: { r: false, w: false, x: false },
      });
    } else if (preset === 'team') {
      setPerms({
        owner: { r: true, w: true, x: true },
        group: { r: true, w: true, x: false },
        others: { r: false, w: false, x: false },
      });
    } else {
      setPerms({
        owner: { r: true, w: true, x: true },
        group: { r: true, w: false, x: true },
        others: { r: true, w: false, x: true },
      });
    }
  };

  const ownerCalc = formatScope(perms.owner);
  const groupCalc = formatScope(perms.group);
  const othersCalc = formatScope(perms.others);
  const posixString = `-${ownerCalc.text}${groupCalc.text}${othersCalc.text}`;
  const octalCode = `${ownerCalc.num}${groupCalc.num}${othersCalc.num}`;

  return (
    <section
      id="user-management"
      className="editorial-paper-tint border-b border-[#1B2A3D]/12 bg-[#EDE3C8]/75 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1B2A3D]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#5C1F2E]">
                <span className="font-mono tabular-nums">04</span>
                <span aria-hidden="true">·</span>
                <span>บัญชีและสิทธิ์</span>
              </div>
              <h2 className="mt-2 font-serif-thai text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
                การจัดการบัญชีผู้ใช้และสิทธิ์การเข้าถึง
              </h2>
            </div>
            <p className="text-xs text-[#1B2A3D]/65">
              User Management &amp; File Permissions
            </p>
          </div>
        </Reveal>

        {/* Two Main Parts */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Part 1: Account Management */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5C1F2E]">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>ส่วนที่ 1 · การจัดการบัญชี</span>
              </div>
              <h3 className="mt-2 font-serif-thai text-2xl font-semibold text-[#1B2A3D]">
                องค์ประกอบสำคัญของบัญชีผู้ใช้
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1B2A3D]/78">
                ทุกบัญชีในระบบปฏิบัติการหลายผู้ใช้จะประกอบด้วยข้อมูลหลัก 4 ส่วนเพื่อแยกตัวตนและจัดกลุ่มสิทธิ์อย่างเป็นระบบ
              </p>

              <dl className="mt-7 divide-y divide-[#1B2A3D]/15 border-y border-[#1B2A3D]/15">
                {ACCOUNT_ATTRIBUTES.map((attr) => (
                  <div
                    key={attr.termEn}
                    className="group py-5 transition-colors duration-200 hover:bg-[#FBF8F0]/70 sm:px-3"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-[#5C1F2E]">
                          {attr.index}
                        </span>
                        <span className="font-display text-lg font-semibold text-[#1B2A3D]">
                          {attr.termEn}
                        </span>
                        <span className="text-sm font-medium text-[#5C1F2E]">
                          — {attr.termTh}
                        </span>
                      </dt>
                      <span className="hidden font-mono text-xs tabular-nums text-[#1B2A3D]/60 sm:inline whitespace-nowrap shrink-0">
                        {attr.sampleValue}
                      </span>
                    </div>
                    <dd className="mt-2 pl-7 text-sm leading-relaxed text-[#1B2A3D]/80">
                      {attr.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Part 2: Access Permissions & Interactive Matrix */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5C1F2E]">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>ส่วนที่ 2 · การกำหนดสิทธิ์</span>
              </div>
              <h3 className="mt-2 font-serif-thai text-2xl font-semibold text-[#1B2A3D]">
                สิทธิ์พื้นฐาน Read, Write และ Execute
              </h3>

              {/* 3 Permission Definitions */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {PERMISSION_ITEMS.map((perm) => (
                  <div
                    key={perm.code}
                    className="rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] p-4 transition-colors hover:border-[#5C1F2E]/45"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-lg font-semibold text-[#5C1F2E]">
                        {perm.code}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#1B2A3D]/60">
                        ค่า {perm.octal}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-base font-semibold text-[#1B2A3D]">
                      {perm.titleEn}
                    </p>
                    <p className="text-xs font-medium text-[#5C1F2E]">
                      {perm.titleTh}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#1B2A3D]/80">
                      {perm.fileBehavior}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive POSIX Permission Simulator */}
              <div className="mt-6 rounded-lg border border-[#1B2A3D]/18 bg-[#FBF8F0] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B2A3D]/12 pb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-[#1B2A3D]">
                      ทดลองปรับสิทธิ์ไฟล์แบบโต้ตอบ
                    </h4>
                    <p className="text-xs text-[#1B2A3D]/65">
                      คลิกเปิด–ปิดสิทธิ์ของแต่ละกลุ่มเพื่อดูรหัสสิทธิ์จริงในระบบ UNIX/Linux
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md bg-[#EDE3C8] p-1">
                    <button
                      type="button"
                      onClick={() => applyPreset('private')}
                      className="cursor-pointer rounded px-2.5 py-1 text-xs font-medium text-[#1B2A3D] transition-colors hover:bg-[#5C1F2E] hover:text-[#FBF8F0] whitespace-nowrap shrink-0"
                    >
                      ส่วนตัว (600)
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('team')}
                      className="cursor-pointer rounded px-2.5 py-1 text-xs font-medium text-[#1B2A3D] transition-colors hover:bg-[#5C1F2E] hover:text-[#FBF8F0] whitespace-nowrap shrink-0"
                    >
                      งานกลุ่ม (760)
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('public')}
                      className="cursor-pointer rounded px-2.5 py-1 text-xs font-medium text-[#1B2A3D] transition-colors hover:bg-[#5C1F2E] hover:text-[#FBF8F0] whitespace-nowrap shrink-0"
                    >
                      เผยแพร่ (755)
                    </button>
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[380px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#1B2A3D]/12 text-xs text-[#1B2A3D]/65">
                        <th className="py-2 pr-3 font-medium">กลุ่มผู้ใช้</th>
                        {FLAG_META.map((flag) => (
                          <th key={flag.key} className="px-2 py-2 text-center font-medium">
                            {flag.label}
                          </th>
                        ))}
                        <th className="py-2 pl-3 text-right font-medium">รหัส</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1B2A3D]/10">
                      {SCOPE_LABELS.map((scope) => {
                        const calc = formatScope(perms[scope.key]);
                        return (
                          <tr key={scope.key}>
                            <td className="py-3 pr-3">
                              <span className="font-display text-sm font-semibold text-[#1B2A3D]">
                                {scope.label}
                              </span>
                              <span className="ml-2 text-xs text-[#1B2A3D]/65">
                                {scope.sub}
                              </span>
                            </td>
                            {FLAG_META.map((flag) => {
                              const enabled = perms[scope.key][flag.key];
                              return (
                                <td key={flag.key} className="px-2 py-3 text-center">
                                  <button
                                    type="button"
                                    onClick={() => togglePerm(scope.key, flag.key)}
                                    aria-pressed={enabled}
                                    aria-label={`${scope.label} ${flag.label} ${
                                      enabled ? 'เปิดอยู่' : 'ปิดอยู่'
                                    }`}
                                    className={`inline-flex h-8 w-12 cursor-pointer items-center justify-center rounded border text-xs font-mono font-medium transition-colors ${
                                      enabled
                                        ? 'border-[#5C1F2E] bg-[#5C1F2E] text-[#FBF8F0]'
                                        : 'border-[#1B2A3D]/20 bg-[#F7F2E4] text-[#1B2A3D]/55 hover:border-[#1B2A3D]/50'
                                    }`}
                                  >
                                    {enabled ? (
                                      <span className="inline-flex items-center gap-0.5">
                                        <Check className="h-3 w-3" aria-hidden="true" />
                                        {flag.key}
                                      </span>
                                    ) : (
                                      '-'
                                    )}
                                  </button>
                                </td>
                              );
                            })}
                            <td className="py-3 pl-3 text-right font-mono text-xs tabular-nums text-[#1B2A3D]">
                              {calc.text} ({calc.num})
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Light POSIX output bar */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#5C1F2E]/30 bg-[#EDE3C8] px-4 py-3 text-[#1B2A3D]">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
                    <span className="font-sans text-[#1B2A3D]/75">รูปแบบสิทธิ์:</span>
                    <span className="font-semibold tracking-wider tabular-nums text-[#5C1F2E]">
                      {posixString}
                    </span>
                  </div>
                  <code className="font-mono text-xs font-medium tabular-nums text-[#1B2A3D]">
                    chmod {octalCode} project-report.pdf
                  </code>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Comparison Table: Administrator vs Normal User (Light Header) */}
        <Reveal delayMs={120} className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-serif-thai text-2xl font-semibold text-[#1B2A3D]">
              ตารางเปรียบเทียบสิทธิ์: Administrator และ Normal User
            </h3>
            <span className="text-xs text-[#1B2A3D]/65">
              หลักการสิทธิ์เท่าที่จำเป็น (Principle of Least Privilege)
            </span>
          </div>

          <div className="mt-5 overflow-x-auto rounded-lg border border-[#1B2A3D]/18 bg-[#FBF8F0]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#5C1F2E] bg-[#EDE3C8] text-[#1B2A3D]">
                  <th className="px-6 py-4 font-semibold">หัวข้อเปรียบเทียบ</th>
                  <th className="px-6 py-4 font-semibold text-[#5C1F2E]">
                    <span className="inline-flex items-center gap-2">
                      <Shield className="h-4 w-4 text-[#5C1F2E]" aria-hidden="true" />
                      <span>Administrator (ผู้ดูแลระบบ)</span>
                    </span>
                  </th>
                  <th className="px-6 py-4 font-semibold text-[#1B2A3D]">
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#1B2A3D]" aria-hidden="true" />
                      <span>Normal User (ผู้ใช้ทั่วไป)</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2A3D]/12">
                {ROLE_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.aspect}
                    className="transition-colors duration-150 hover:bg-[#F7F2E4]"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 align-top font-semibold text-[#1B2A3D]"
                    >
                      {row.aspect}
                    </th>
                    <td className="px-6 py-4 align-top leading-relaxed text-[#1B2A3D]">
                      <span className="font-medium text-[#5C1F2E]">
                        {row.adminLevel === 'full' ? 'สิทธิ์เต็ม · ' : 'สิทธิ์ระดับสูง · '}
                      </span>
                      {row.admin}
                    </td>
                    <td className="px-6 py-4 align-top leading-relaxed text-[#1B2A3D]/85">
                      <span className="font-medium text-[#1B2A3D]">
                        {row.userLevel === 'limited' ? 'จำกัดขอบเขต · ' : 'เฉพาะส่วนที่อนุญาต · '}
                      </span>
                      {row.normalUser}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
