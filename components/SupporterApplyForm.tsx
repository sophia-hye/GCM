"use client";

import { useActionState, useState } from "react";
import {
  submitSupporterApplication,
  type SupporterApplyState,
} from "@/app/actions/supporters";
import {
  RELATION_OPTIONS,
  INTEREST_OPTIONS,
  SUPPORTER_MONTHLY_FEE,
  SUPPORTER_START_DATE,
  formatWon,
} from "@/lib/supporters-apply";

const FIELD =
  "w-full rounded-lg border border-[#c9a877]/25 bg-white/[0.04] px-3 py-2.5 text-sm text-[#f3ece0] outline-none placeholder:text-white/30 focus:border-[#c9a877]";
const SECTION = "rounded-2xl border border-line bg-card/40 p-6";
const SECTION_TITLE = "font-display text-lg font-bold text-ink";
const LABEL = "mb-1.5 block text-xs font-semibold text-muted";

export function SupporterApplyForm({ defaultEmail = "" }: { defaultEmail?: string }) {
  const [state, action, pending] = useActionState<SupporterApplyState, FormData>(
    submitSupporterApplication,
    {},
  );
  const [relation, setRelation] = useState("");

  return (
    <form action={action} className="space-y-6">
      {/* 1. 가입자 기본 정보 */}
      <fieldset className={SECTION}>
        <legend className={SECTION_TITLE}>1. 가입자 기본 정보</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL}>
              성명 <span className="text-court">*</span>
            </label>
            <input type="text" name="name" required className={FIELD} placeholder="홍길동" />
          </div>
          <div>
            <label className={LABEL}>
              연락처 <span className="text-court">*</span>
            </label>
            <input
              type="text"
              name="contact"
              required
              className={FIELD}
              placeholder="010-0000-0000"
            />
          </div>
          <div>
            <label className={LABEL}>이메일</label>
            <input
              type="email"
              name="email"
              defaultValue={defaultEmail}
              className={FIELD}
              placeholder="example@email.com"
            />
          </div>
          <div>
            <label className={LABEL}>
              GCM과의 관계 <span className="text-court">*</span>
            </label>
            <select
              name="relation"
              required
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              className={FIELD}
            >
              <option value="" disabled>
                선택해 주세요
              </option>
              {RELATION_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
        {relation === "기타" ? (
          <div className="mt-4">
            <label className={LABEL}>기타 (관계를 적어주세요)</label>
            <input type="text" name="relation_other" className={FIELD} placeholder="예) 지역 테니스 클럽 운영" />
          </div>
        ) : null}
        <div className="mt-4">
          <label className={LABEL}>추천인</label>
          <input
            type="text"
            name="referrer"
            className={FIELD}
            placeholder="추천해 주신 분의 성함 (선택)"
          />
          <p className="mt-1.5 break-keep text-xs text-muted">
            GCM 서포터즈는 추천 기반으로 함께할 분을 모십니다. 추천해 주신 분이 있다면
            적어주세요. (없어도 신청하실 수 있어요.)
          </p>
        </div>
      </fieldset>

      {/* 2. 서포터즈 참여 */}
      <fieldset className={SECTION}>
        <legend className={SECTION_TITLE}>2. 서포터즈 참여</legend>
        <div className="mt-4 space-y-4">
          <div>
            <label className={LABEL}>GCM 서포터즈에 참여하고 싶은 이유는 무엇인가요?</label>
            <textarea
              name="reason"
              rows={4}
              className={`${FIELD} resize-y`}
              placeholder="자유롭게 적어주세요. (선택)"
            />
          </div>
          <div>
            <p className={LABEL}>관심 있는 활동 분야를 선택해 주세요. (복수 선택 가능)</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {INTEREST_OPTIONS.map((it) => (
                <label
                  key={it}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-white/[0.04] px-3 py-2.5 text-sm text-ink"
                >
                  <input type="checkbox" name="interests" value={it} className="h-4 w-4 accent-court" />
                  {it}
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      {/* 3. 회비 및 운영 동의 */}
      <fieldset className={SECTION}>
        <legend className={SECTION_TITLE}>3. 회비 및 운영 동의</legend>
        <div className="mt-4 space-y-3">
          <AgreeCheck
            name="agree_fee"
            label={`월 정기 회비 ${formatWon(SUPPORTER_MONTHLY_FEE)}에 동의합니다.`}
          />
          <AgreeCheck
            name="agree_start"
            label={`${SUPPORTER_START_DATE}부터 활동이 시작되는 것에 동의합니다.`}
          />
          <div className="rounded-lg border border-line bg-white/[0.04] p-4">
            <p className="text-sm font-semibold text-ink">서포터즈 회비의 투명한 운영 원칙</p>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink/80">
              <li>· 회원 중 회계 담당자를 선출합니다.</li>
              <li>· 회비 수입 및 지출 내역을 정기적으로 공개합니다.</li>
              <li>· 회비는 서포터즈의 목적에 맞게 선수 및 아카데미 지원에 사용합니다.</li>
              <li>· GCM 운영진의 개인적인 목적으로 사용하지 않습니다.</li>
            </ul>
            <div className="mt-3">
              <AgreeCheck name="agree_operation" label="위 투명한 운영 원칙에 동의합니다." />
            </div>
          </div>
        </div>
      </fieldset>

      {/* 4. 개인정보 수집 및 이용 동의 */}
      <fieldset className={SECTION}>
        <legend className={SECTION_TITLE}>4. 개인정보 수집 및 이용 동의</legend>
        <div className="mt-4 rounded-lg border border-line bg-white/[0.04] p-4 text-xs leading-relaxed text-ink/80">
          <p>
            <b className="text-ink">수집 목적:</b> 서포터즈 가입 및 회원 관리
          </p>
          <p className="mt-1">
            <b className="text-ink">수집 항목:</b> 성명, 연락처, 이메일
          </p>
          <p className="mt-1">
            <b className="text-ink">보유 기간:</b> 회원 탈퇴 시까지
          </p>
        </div>
        <div className="mt-3">
          <AgreeCheck name="agree_privacy" label="개인정보 수집 및 이용에 동의합니다. (필수)" />
        </div>
      </fieldset>

      {state.error ? (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c9a877] px-7 py-3.5 text-sm font-semibold text-[#1a1610] transition-colors hover:bg-[#d8bd8c] disabled:opacity-60 sm:w-auto"
      >
        {pending ? "제출 중..." : "가입 신청하기"}
      </button>
    </form>
  );
}

function AgreeCheck({ name, label }: { name: string; label: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-sm text-ink">
      <input type="checkbox" name={name} required className="mt-0.5 h-4 w-4 accent-court" />
      <span className="break-keep">{label}</span>
    </label>
  );
}
