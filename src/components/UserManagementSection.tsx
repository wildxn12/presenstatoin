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
  { key: 'owner', label: 'Owner', sub: 'เจ้าของ' },
  { key: 'group', label: 'Group', sub: 'กลุ่ม' },
  { key: 'others', label: 'Others', sub: 'ผู้อื่น' },
];

const FLAG_META: { key: PermFlag; label: string }[] = [
  { key: 'r', label: 'r' },
  { key: 'w', label: 'w' },
  { key: 'x', label: 'x' },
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
          <div className="border-b border-[#1B2A3D]/15 pb-6">
            <span className="font-mono text-xs font-medium tracking-wider text-[#5C1F2E] tabular-nums">
              04 · บัญชีและสิทธิ์
            </span>
            <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#1B2A3D] sm:text-4xl">
              การจัดการบัญชีผู้ใช้และสิทธิ์การเข้าถึง
            </h2>
          </div>
        </Reveal>

        {/* Two Main Parts */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Part 1: Account Management */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5C1F2E]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>ส่วนที่ 1 · การจัดการบัญชี</span>
            </div>

            <dl className="mt-5 divide-y divide-[#1B2A3D]/15 border-y border-[#1B2A3D]/15">
              {ACCOUNT_ATTRIBUTES.map((attr) => (
                <div
                  key={attr.termEn}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <dt className="flex items-baseline gap-2">
                      <span className="font-mono text-xs tabular-nums text-[#5C1F2E]">
                        {attr.index}
                      </span>
                      <span className="text-base font-semibold text-[#1B2A3D]">
                        {attr.termEn}
                      </span>
                      <span className="text-sm font-medium text-[#5C1F2E]">
                        {attr.termTh}
                      </span>
                    </dt>
                    <dd className="mt-1 pl-6 text-xs text-[#1B2A3D]/75">
                      {attr.shortDesc}
                    </dd>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#1B2A3D]/60 whitespace-nowrap shrink-0">
                    {attr.sampleValue}
                  </span>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Part 2: Access Permissions & Interactive Simulator */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5C1F2E]">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>ส่วนที่ 2 · การกำหนดสิทธิ์</span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {PERMISSION_ITEMS.map((perm) => (
                <div
                  key={perm.code}
                  className="rounded-lg border border-[#1B2A3D]/15 bg-[#FBF8F0] p-4"
                >
                  <span className="font-mono text-lg font-semibold text-[#5C1F2E]">
                    {perm.titleEn}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#1B2A3D]">
                    {perm.titleTh}
                  </p>
                  <p className="mt-1 text-xs text-[#1B2A3D]/70">{perm.shortDesc}</p>
                </div>
              ))}
            </div>

            {/* Interactive POSIX Permission Simulator */}
            <div className="mt-5 rounded-lg border border-[#1B2A3D]/18 bg-[#FBF8F0] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B2A3D]/12 pb-3">
                <h3 className="text-sm font-semibold text-[#1B2A3D]">
                  ทดลองปรับสิทธิ์ (chmod)
                </h3>
                <div className="flex items-center gap-1 rounded-md bg-[#EDE3C8] p-1">
                  <button
                    type="button"
                    onClick={() => applyPreset('private')}
                    className="cursor-pointer rounded px-2.5 py-1 text-xs font-medium text-[#1B2A3D] transition-colors hover:bg-[#5C1F2E] hover:text-[#FBF8F0] whitespace-nowrap shrink-0"
                  >
                    600
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('team')}
                    className="cursor-pointer rounded px-2.5 py-1 text-xs font-medium text-[#1B2A3D] transition-colors hover:bg-[#5C1F2E] hover:text-[#FBF8F0] whitespace-nowrap shrink-0"
                  >
                    760
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('public')}
                    className="cursor-pointer rounded px-2.5 py-1 text-xs font-medium text-[#1B2A3D] transition-colors hover:bg-[#5C1F2E] hover:text-[#FBF8F0] whitespace-nowrap shrink-0"
                  >
                    755
                  </button>
                </div>
              </div>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[340px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#1B2A3D]/12 text-xs text-[#1B2A3D]/65">
                      <th className="py-2 pr-3 font-medium">กลุ่ม</th>
                      {FLAG_META.map((flag) => (
                        <th key={flag.key} className="px-2 py-2 text-center font-mono font-medium">
                          {flag.label}
                        </th>
                      ))}
                      <th className="py-2 pl-3 text-right font-medium">ค่า</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B2A3D]/10">
                    {SCOPE_LABELS.map((scope) => {
                      const calc = formatScope(perms[scope.key]);
                      return (
                        <tr key={scope.key}>
                          <td className="py-2.5 pr-3">
                            <span className="text-sm font-semibold text-[#1B2A3D]">
                              {scope.label}
                            </span>
                            <span className="ml-2 text-xs text-[#1B2A3D]/60">
                              {scope.sub}
                            </span>
                          </td>
                          {FLAG_META.map((flag) => {
                            const enabled = perms[scope.key][flag.key];
                            return (
                              <td key={flag.key} className="px-2 py-2.5 text-center">
                                <button
                                  type="button"
                                  onClick={() => togglePerm(scope.key, flag.key)}
                                  aria-pressed={enabled}
                                  aria-label={`${scope.label} ${flag.label}`}
                                  className={`inline-flex h-8 w-11 cursor-pointer items-center justify-center rounded border font-mono text-xs font-medium transition-colors ${
                                    enabled
                                      ? 'border-[#5C1F2E] bg-[#5C1F2E] text-[#FBF8F0]'
                                      : 'border-[#1B2A3D]/20 bg-[#F7F2E4] text-[#1B2A3D]/55 hover:border-[#1B2A3D]/50'
                                  }`}
                                >
                                  {enabled ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : '-'}
                                </button>
                              </td>
                            );
                          })}
                          <td className="py-2.5 pl-3 text-right font-mono text-xs tabular-nums text-[#1B2A3D]">
                            {calc.text} ({calc.num})
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#5C1F2E]/30 bg-[#EDE3C8] px-4 py-2.5 font-mono text-xs sm:text-sm">
                <span className="font-semibold tracking-wider tabular-nums text-[#5C1F2E]">
                  {posixString}
                </span>
                <code className="font-medium tabular-nums text-[#1B2A3D]">
                  chmod {octalCode} file.pdf
                </code>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Compact Comparison Table */}
        <Reveal delayMs={120} className="mt-14">
          <div className="overflow-x-auto rounded-lg border border-[#1B2A3D]/18 bg-[#FBF8F0]">
            <table className="w-full min-w-[580px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#5C1F2E] bg-[#EDE3C8] text-[#1B2A3D]">
                  <th className="px-6 py-3.5 font-semibold">เปรียบเทียบสิทธิ์</th>
                  <th className="px-6 py-3.5 font-semibold text-[#5C1F2E]">
                    <span className="inline-flex items-center gap-2">
                      <Shield className="h-4 w-4 text-[#5C1F2E]" aria-hidden="true" />
                      <span>Administrator</span>
                    </span>
                  </th>
                  <th className="px-6 py-3.5 font-semibold text-[#1B2A3D]">
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#1B2A3D]" aria-hidden="true" />
                      <span>Normal User</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2A3D]/12">
                {ROLE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="hover:bg-[#F7F2E4]">
                    <th scope="row" className="px-6 py-3.5 font-semibold text-[#1B2A3D]">
                      {row.aspect}
                    </th>
                    <td className="px-6 py-3.5 font-medium text-[#5C1F2E]">
                      {row.admin}
                    </td>
                    <td className="px-6 py-3.5 text-[#1B2A3D]/85">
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
