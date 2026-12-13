import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { SupportersInstagram } from "@/components/sections/SupportersInstagram";

/**
 * GCM 공식 서포터즈 안내 본문 — 승인된 서포터즈(또는 관리자)에게만 렌더된다.
 * (게이팅은 /supporters 페이지에서 서버사이드로 처리)
 */
export function SupportersContent({
  afterHero,
  ctaButton,
}: {
  afterHero?: React.ReactNode;
  /** 마지막 CTA 섹션에 넣을 버튼 */
  ctaButton?: React.ReactNode;
} = {}) {
  return (
    <>
      {/* 1. Hero */}
      <Section
        id="supporters"
        tone="court"
        bgImage="/img/supporters/hero.webp"
        bgImageAlt="클레이 코트에서 뛰는 주니어 선수를 향해 박수치며 응원하는 서포터즈"
      >
        <div className="max-w-3xl">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-court-bright">
            2027 GCM 공식 서포터즈 모집
          </p>
          <h1 className="mt-5 break-keep font-display text-3xl font-bold leading-tight sm:text-5xl">
            한국 테니스 &lsquo;기적&rsquo;을 함께 만드는
            <br className="hidden sm:block" /> 따뜻한 어른들의 동행
          </h1>
          <p className="mt-5 break-keep text-lg leading-relaxed text-white/85">
            주니어 엘리트 선수의 꿈을 응원하고 테니스의 보람을 나누는 여정.
          </p>
        </div>
      </Section>

      {/* 히어로 직후 슬롯 — 신청 현황(목표 달성) 바 */}
      {afterHero}

      {/* 2. 응원이 필요한 이유 */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Why your support matters" title="여러분의 응원이 필요한 이유" />
          <blockquote className="mt-10 border-l-2 border-court pl-6">
            <p className="break-keep font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
              &ldquo;존재만으로도 응원받고 사랑받는다는 확신이
              <br className="hidden sm:block" /> 유소년 선수의 경기 결과를 바꿉니다.&rdquo;
            </p>
          </blockquote>
          <p className="mt-6 break-keep leading-relaxed text-muted">
            한국 테니스의 미래를 빛낼 주니어 선수들의 든든한 편이 되어주세요.
          </p>
        </div>
      </Section>

      {/* 3. 시간의 가치 */}
      <Section tone="muted">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="물질적 후원만이 후원이 아닙니다"
            lead="함께하는 ‘시간’이 더욱 큰 가치입니다. 이미 후원금이 조성된 GCM 장학재단이 재정적 기반을 뒷받침하고 있습니다."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-card p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                바꾸어야 할 코트의 현실
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold text-ink">
                결과에 연연하는 외로운 승부
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/80">
                <li>
                  <b className="text-ink">고립된 코트:</b> 함성 없이 홀로 싸우는 경기
                </li>
                <li>
                  <b className="text-ink">성적 압박:</b> 승패에만 위축되는 어린 플레이
                </li>
                <li>
                  <b className="text-ink">정서 부재:</b> 존재 자체를 지지받는 경험 부족
                </li>
              </ul>
            </div>
            <div className="rounded-3xl bg-court-gradient p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                서포터즈가 만드는 변화
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold">
                따뜻한 응원으로 살아나는 성장
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/85">
                <li>
                  <b className="text-white">진심의 동행:</b> 동호인의 시간과 현장 응원
                </li>
                <li>
                  <b className="text-white">과감한 도전:</b> 실패를 두려워하지 않는 용기
                </li>
                <li>
                  <b className="text-white">동반 성장:</b> 함께 웃고 자라는 테니스 문화
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 3.5 재단 후원과 서포터즈 후원의 구분 */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Two kinds of support"
            title="재단의 후원과 서포터즈의 후원은 조금 다릅니다"
            lead="둘 다 소중하지만 닿는 지점이 다릅니다. 하나는 ‘성과’를 받치고, 하나는 ‘과정’과 함께 걷습니다."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-card p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                장학재단의 후원
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold text-ink">
                실력과 성과를 향한 단단한 발판
              </h3>
              <p className="mt-4 break-keep text-sm leading-relaxed text-ink/80">
                국내외 대회 실적과 랭킹, 기량을 기준으로 선발해 재정적으로 뒷받침합니다. 명확한 기준
                위에서 다음 단계로 나아가도록 돕는, 꼭 필요한 디딤돌입니다.
              </p>
            </div>
            <div className="rounded-3xl bg-court-gradient p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                서포터즈의 후원
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold">
                과정을 걷는 아이에게 건네는 동행
              </h3>
              <p className="mt-4 break-keep text-sm leading-relaxed text-white/85">
                아직 성적표가 그 아이를 다 설명하지 못하는, 성장의 과정을 지나는 선수들에게 닿습니다.
                순위로 급을 나누지 않고, 테니스를 사랑하는 분들의 팬심과 인생선배로서의 안목·애정으로 —
                한 사람의 인생에 전환점이 될 기회에 함께하는 응원이자 동행입니다.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. 응원이 키우는 더 큰 세상 */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="응원이 키우는 더 큰 세상, 더 따뜻한 어른" />
          <figure className="mt-10 overflow-hidden rounded-3xl border border-line">
            <Image
              src="/img/supporters/mentor.webp"
              alt="클레이 코트 곁에서 주니어 선수의 어깨를 다독이며 함께 코트를 바라보는 따뜻한 어른"
              width={1280}
              height={956}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full object-cover"
            />
          </figure>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
            GCM 서포터즈의 핵심 취지
          </p>
          <blockquote className="mt-3 border-l-2 border-court pl-6">
            <p className="break-keep font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
              &ldquo;나도 응원해주신 분들처럼
              <br className="hidden sm:block" /> 따뜻하고 이타심 있는 어른이 되어야지&rdquo;
            </p>
          </blockquote>
          <ul className="mt-8 space-y-4 text-[15px] leading-relaxed text-ink/80">
            <li>
              <b className="text-ink">동호인의 깊은 보람:</b> 유소년의 성장을 곁에서 지켜보는 기쁨
            </li>
            <li>
              <b className="text-ink">사랑의 기억 각인:</b> 부모가 아닌 분들로부터 조건 없는 응원을 받은 소중한 경험
            </li>
            <li>
              <b className="text-ink">이타심의 선순환:</b> 훗날 세상을 더 크게 품는 훌륭한 어른으로 성장
            </li>
          </ul>
        </div>
      </Section>

      {/* 5. 세대를 잇는 선순환 */}
      <Section tone="muted">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="세대를 잇는 응원의 선순환"
            lead="재단의 뒷받침 위에 동호인의 마음이 더해져 아이들의 인생 시야를 넓힙니다."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { n: "1", t: "함께 성장하는 보람", d: "동호인의 진심 어린 현장 응원" },
              { n: "2", t: "사랑받는 확신 경험", d: "코트 위 자존감과 감사함 형성" },
              { n: "3", t: "이타심 있는 어른", d: "세상을 크게 보고 나누는 미래" },
            ].map((s) => (
              <div key={s.n} className="rounded-3xl border border-line bg-card p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-court font-display text-sm font-bold text-white">
                  {s.n}
                </span>
                <h3 className="mt-4 break-keep font-display text-lg font-bold text-ink">{s.t}</h3>
                <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. GCM 선수 뉴스레터 */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title={
              <>
                성장을 직접 확인하는
                <br className="hidden sm:block" /> &lsquo;GCM 선수 뉴스레터&rsquo;
              </>
            }
            lead="내 응원이 아이들에게 어떤 변화를 만들었는지 정기 소식지로 생생하게 전해드립니다."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { t: "대회 결과 및 성장 리포트", d: "출전 성적과 기량 향상 기록 공유" },
              { t: "선수들의 진심 어린 편지", d: "서포터즈 응원에 답하는 감사 메시지" },
              { t: "투명한 기금 사용 안내", d: "시합 지원비 및 운영 내역 공개" },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl border border-line bg-card p-7">
                <h3 className="break-keep font-display text-lg font-bold text-ink">{c.t}</h3>
                <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. 서포터즈만을 위한 특별한 활동 */}
      <Section tone="muted">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            title="서포터즈만을 위한 특별한 활동과 기회"
            lead="선수들과 호흡하며 테니스의 새로운 즐거움과 보람을 경험하는 프로그램입니다."
          />
          <figure className="mt-10 overflow-hidden rounded-3xl border border-line">
            <Image
              src="/img/supporters/community.webp"
              alt="연습 후 클레이 코트에서 라켓을 든 채 함께 웃는 주니어 선수들과 서포터즈"
              width={1600}
              height={1063}
              sizes="(max-width: 896px) 100vw, 896px"
              className="h-auto w-full object-cover"
            />
          </figure>
          <div className="mt-10 space-y-4">
            {[
              {
                t: "격월 엘리트 선수 정기 만남",
                d: "두 달에 한 번 함께 공을 치며 세대를 잇는 정서적 교류",
              },
              {
                t: "현장 원정 응원 및 에피소드 공유",
                d: "생생한 경기 현장감과 직접 칠 때와 또 다른 테니스의 즐거움",
              },
              {
                t: "시즌별 지부 교류전 및 전술 훈련",
                d: "서포터즈 친선 교류전 및 GCM 코치진의 스페셜 전술 투어",
              },
            ].map((a) => (
              <div
                key={a.t}
                className="flex items-start gap-4 rounded-2xl border border-line bg-card p-6"
              >
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-court" aria-hidden />
                <div>
                  <h3 className="break-keep font-display text-lg font-bold text-ink">{a.t}</h3>
                  <p className="mt-1 break-keep text-sm leading-relaxed text-muted">{a.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 8. 서포터즈 운영 · 웰컴 키트 (회비/굿즈 비공개 — 공개 예정) */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="서포터즈 운영과 웰컴 키트" />
          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col justify-center rounded-3xl border border-dashed border-court/40 bg-card p-8 text-center">
              <span className="mx-auto inline-flex items-center rounded-full bg-court/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-court">
                Coming Soon
              </span>
              <p className="mt-4 break-keep font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                회비 · 혜택 구성
                <br /> 공개 예정
              </p>
              <p className="mt-4 break-keep text-sm leading-relaxed text-muted">
                부담 없는 정기 회비로 함께하는 서포터즈 혜택 패키지를 준비하고 있어요. 소식지 · 정례 미팅 ·
                웰컴 키트까지 — 곧 설레는 구성으로 찾아옵니다.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                투명한 지부 독립 회계
              </p>
              <h3 className="mt-2 break-keep font-display text-2xl font-bold text-ink">
                전국 지부, 저마다의 이름으로 곧 만나요
              </h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-muted">
                수도권부터 경남, 대구까지 — 지부(지회)의 이름과 엠블럼을 준비하고 있어요.{" "}
                <b className="text-court">명칭 공개 예정!</b>
              </p>
              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/80">
                <li>
                  <b className="text-ink">자체 회계 운영:</b> 지부별 독립 계좌로 투명하게 관리
                </li>
                <li>
                  <b className="text-ink">요청 기반 집행:</b> 공식 지원 요청 검토 후 공정 집행
                </li>
                <li>
                  <b className="text-ink">명확한 사용처:</b> 국내외 대회 출전 및 투어 · 용품 · 전지훈련비
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. 합류 및 활동 절차 */}
      <Section tone="muted">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="서포터즈 합류 및 활동 절차"
            lead="전술반 수강생이 아니더라도 테니스를 사랑하는 동호인 누구나 함께할 수 있습니다."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "1단계", t: "신청서 작성", d: "수도권·경남·대구 희망 지부 선택" },
              { n: "2단계", t: "정기 회비 등록", d: "지부별 자체 회계 계좌 등록" },
              { n: "3단계", t: "웰컴 키트 수령", d: "서포터즈 전용 웰컴 키트 증정 (구성 공개 예정)" },
              { n: "4단계", t: "지부 교류 및 만남", d: "격월 선수 만남·시즌 교류전 참여" },
            ].map((s) => (
              <div key={s.n} className="rounded-3xl border border-line bg-card p-7">
                <p className="text-xs font-bold text-court-bright">{s.n}</p>
                <h3 className="mt-2 break-keep font-display text-lg font-bold text-ink">{s.t}</h3>
                <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 10. 공식 스폰서 / 파트너십 */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="함께 가치를 만드는 공식 스폰서 및 파트너십 제안"
            lead="GCM 엘리트 육성 · 서포터즈 · 보육원 장학재단의 선한 취지와 목적을 존중하는 파트너와 함께합니다."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <div className="rounded-3xl border border-line bg-card p-8 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                  Official Partner · 단독 협의중
                </p>
                <div className="mx-auto mt-4 flex items-center justify-center rounded-2xl bg-white px-6 py-7">
                  <Image
                    src="/img/partners/wilson.webp"
                    alt="Wilson"
                    width={240}
                    height={109}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {["파트너 02", "파트너 03", "파트너 04"].map((p) => (
                  <div
                    key={p}
                    className="rounded-2xl border border-dashed border-line bg-card/40 p-4 text-center text-xs font-semibold text-muted"
                  >
                    {p}
                    <br />
                    모집 예정
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-court-gradient p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court-bright">
                기업 파트너십 · 스폰서 협업 제안 오픈
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold leading-snug sm:text-2xl">
                기업의 사회적 가치와 브랜드 이미지를 높이는 선한 영향력
              </h3>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/85">
                <li>
                  <b className="text-white">공익적 가치:</b> 유소년 엘리트 육성 및 보육원 장학재단 연계
                </li>
                <li>
                  <b className="text-white">투명한 사용처:</b> 전액 선수 경기 출전·훈련·용품 지원에 사용
                </li>
                <li>
                  <b className="text-white">스폰서 협업 오픈:</b> 브랜드 노출 및 공동 사회공헌 캠페인 환영
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 10.5 GCM 여정 + 당신의 자리 (타임라인 + 별자리 벽) */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="GCM Journey"
            title="GCM의 여정, 그리고 당신의 자리"
            lead="GCM의 시작에서 앞으로의 성장까지 이어지는 시간의 흐름. 그 다음 장에 당신의 이름이 더해집니다."
          />

          {/* 타임라인 */}
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "01", t: "GCM의 시작", d: "한 명의 선수를 향한 진심에서 출발한 동행." },
              { k: "02", t: "선수들의 성장", d: "코트 위 자존감과 기량이 함께 자라는 시간." },
              { k: "03", t: "새로운 도전", d: "국내외 무대로 넓혀가는 더 큰 꿈." },
              { k: "04", t: "앞으로 이어질 발자취", d: "세대를 잇는 응원이 남기는 긴 여운." },
            ].map((s, i) => (
              <li key={s.k} className="relative">
                {/* 연결선 (데스크탑) */}
                {i < 3 ? (
                  <span
                    aria-hidden
                    className="absolute left-2.5 top-2.5 hidden h-px w-[calc(100%+2.5rem)] bg-gradient-to-r from-[#c9a877]/40 to-[#c9a877]/5 lg:block"
                  />
                ) : null}
                <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#c9a877] shadow-[0_0_12px_2px_rgba(201,168,119,0.5)]" />
                </span>
                <p className="mt-4 font-mono text-[11px] tracking-[0.3em] text-[#c9a877]/70">
                  {s.k}
                </p>
                <h3 className="mt-1 break-keep font-display text-lg font-bold text-ink">{s.t}</h3>
                <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>

          {/* 당신의 자리 — 조명 별자리 벽 */}
          <div
            className="mt-16 overflow-hidden rounded-3xl border border-[#c9a877]/20 p-8 shadow-[0_22px_70px_-24px_rgba(0,0,0,0.9)] sm:p-12"
            style={{
              background:
                "radial-gradient(130% 120% at 50% 0%, #2a2318 0%, #1d1812 55%, #161109 100%)",
            }}
          >
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.3em] text-[#c9a877]">
              The Wall of Supporters
            </p>
            {/* 별자리 점들 + 당신의 빈 자리 */}
            <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-5">
              {Array.from({ length: 23 }).map((_, i) => (
                <span
                  key={i}
                  className="h-3 w-3 rounded-full bg-[#c9a877]/70 shadow-[0_0_10px_1px_rgba(201,168,119,0.35)]"
                />
              ))}
              {/* 당신의 자리 — 비어 있는 골드 링(점멸) */}
              <span className="relative flex h-6 w-6 items-center justify-center">
                <span className="absolute h-6 w-6 animate-ping rounded-full border border-[#c9a877]/60" />
                <span className="h-5 w-5 rounded-full border-2 border-dashed border-[#c9a877]" />
              </span>
            </div>
            <p className="mt-9 text-center font-display text-xl font-bold text-white sm:text-2xl">
              다음 자리는, 당신입니다
            </p>
            <p className="mx-auto mt-3 max-w-md break-keep text-center text-sm leading-relaxed text-white/55">
              이 벽의 빈 자리 하나는 아직 이름이 새겨지지 않았습니다. 추천과 검증을 거친 다음 한 분 —
              그 자리가 당신을 기다립니다.
            </p>
          </div>

          {/* Someday · GCM Legacy Walk — 디지털 벽 → 언젠가 실제 공간으로(은연중에, 약속이 아닌 비전) */}
          <div className="mx-auto mt-10 max-w-2xl border-t border-[#c9a877]/15 pt-10 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#c9a877]/70">
              Someday · GCM Legacy Walk
            </p>
            <p
              className="mt-5 break-keep font-display text-lg font-semibold leading-relaxed sm:text-xl"
              style={{
                color: "#efe6d4",
                textShadow: "0 1px 0 rgba(0,0,0,0.65), 0 -1px 0 rgba(255,255,255,0.06)",
              }}
            >
              언젠가 GCM의 코트 곁에, 함께해주신 분들의 이름을 새긴 길을 그려봅니다.
            </p>
            <p className="mx-auto mt-3 max-w-md break-keep text-sm leading-relaxed text-white/45">
              지금 이 디지털 벽에 새겨지는 이름이, 그 첫 장입니다.
            </p>
          </div>
        </div>
      </Section>

      {/* 11. 마무리 (CTA) */}
      <section className="relative overflow-hidden bg-court-gradient py-24 sm:py-36">
        {/* 석양 코트를 함께 걸어나가는 어른과 선수 — CTA 배경 */}
        <Image
          src="/img/supporters/cta.webp"
          alt="석양이 내린 클레이 코트를 어깨를 감싼 채 함께 걸어나가는 어른과 주니어 선수"
          fill
          sizes="100vw"
          className="pointer-events-none select-none object-cover object-center"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-court-bright drop-shadow">
            GCM 엘리트 육성 · 서포터즈 · 보육원 장학재단 연계
          </p>
          <h2 className="mt-5 break-keep font-display text-[1.05rem] font-bold leading-snug text-white drop-shadow-sm sm:text-3xl">
            유소년 선수의 내일과 미래를 함께 만들어 가는
            <br /> 가장 따뜻한 어른이 되어주세요
          </h2>
          <p className="mx-auto mt-6 max-w-2xl break-keep leading-relaxed text-white/90 drop-shadow-sm">
            오늘 우리가 건넨 진심 어린 응원은 훗날 세상을 더 크게 품는 훌륭한 차세대 &ldquo;진짜 어른&rdquo;으로
            돌아옵니다.
          </p>
          {ctaButton ? <div className="mt-8">{ctaButton}</div> : null}
          <p className="mt-6 text-sm font-semibold text-white/80 drop-shadow-sm">
            공식 파트너 제안 가능 · 현재 윌슨(Wilson) 단독 협의중
          </p>
        </div>
      </section>

      {/* 최하단 — GCM 인스타(@gcm_tennis) 피드 마퀴 */}
      <SupportersInstagram />
    </>
  );
}
