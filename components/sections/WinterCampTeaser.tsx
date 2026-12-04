import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, localePrefix, type I18nText } from "@/lib/i18n-pick";

/**
 * 비회원용 윈터 트레이닝 티저 — 전체 상세 내용은 회원 전용으로 가리고,
 * 회원가입(/로그인)으로 유도한다. "이 콘텐츠 때문에 가입하는지" 전환 측정용.
 * next 파라미터로 가입/로그인 후 다시 이 페이지(잠금 해제)로 복귀한다.
 */
export async function WinterCampTeaser() {
  const locale = await getLocale();
  const t = (b: I18nText) => pick(locale, b);

  const lp = localePrefix(locale);
  const here = `${lp}/elite-program/winter-training`;
  const signupHref = `/signup?next=${encodeURIComponent(here)}`;
  const loginHref = `/login?next=${encodeURIComponent(here)}`;

  const unlockList: I18nText[] = [
    {
      ko: "온화한 기후·실내 코트·초고밀도 맞춤 훈련으로 구성된 최적의 훈련 환경",
      en: "An ideal training base — mild climate, indoor courts and ultra-dense tailored training",
    },
    {
      ko: "전담 스포츠 약사가 진행하는 건강·영양 과학수업과 학부모 맞춤 솔루션",
      en: "A health & nutrition science class with the team sports pharmacist, plus a parent solution",
    },
    {
      ko: "매일의 자습·멘탈 독서와 전용 워크북 기반 실전 영어 트레이닝",
      en: "Daily self-study, reading for mental training and workbook-based real-world English training",
    },
    {
      ko: "상세 훈련 일정과 소수 정예 모집·지원 안내",
      en: "The detailed training schedule and small-group admission & application guide",
    },
  ];

  return (
    <>
      {/* HERO (teaser) */}
      <Section
        compact
        tone="court"
        bgImage="/img/winter-camp-hero.webp"
        bgImageAlt={t({
          ko: "겨울 새벽의 GCM 동계 전지훈련 코트",
          en: "GCM winter training court at a crisp winter dawn",
        })}
      >
        <div className="max-w-4xl">
          <SectionHeading
            onCourt
            eyebrow="2026–2027 GCM Winter Intensive Training"
            title={t({
              ko: "2026 겨울의 선택이 2027년 봄의 결과를 결정합니다",
              en: "The choice you make this winter decides your results next spring",
            })}
            lead={t({
              ko: "단순한 체력 소모가 아닌, 코어 메카닉의 정교화와 실전 전술의 완성. 오직 소속 선수의 성장에만 몰입하던 GCM의 프라이빗 동계 훈련이, 전 세계 주니어 선수들의 요청에 힘입어 제한된 인원의 외부 선수들에게도 열렸습니다.",
              en: "Not just burning energy, but refining core mechanics and completing real match tactics. GCM's private winter training now opens a limited number of places to outside juniors, driven by requests from players around the world.",
            })}
          />
        </div>
      </Section>

      {/* MEMBERS-ONLY GATE */}
      <Section compact tone="muted">
        <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-base p-8 text-center sm:p-12">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-court/10">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 text-court"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <rect x="4" y="11" width="16" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
          <h2 className="mt-5 break-keep font-display text-2xl font-bold text-ink sm:text-3xl">
            {t({
              ko: "전체 프로그램 내용은 회원 전용입니다",
              en: "The full program is for members only",
            })}
          </h2>
          <p className="mt-4 break-keep text-[15px] leading-relaxed text-ink/85">
            {t({
              ko: "2026–2027 동계 전지훈련의 상세 내용은 GCM 회원에게만 공개됩니다. 무료로 회원가입하신 뒤 전체 내용을 확인하세요.",
              en: "The full details of the 2026–2027 winter training are available to GCM members only. Sign up for free to view everything.",
            })}
          </p>

          <ul className="mx-auto mt-7 max-w-md space-y-3 text-left">
            {unlockList.map((item, i) => (
              <li key={i} className="flex gap-2.5 break-keep text-sm leading-relaxed text-ink/85">
                <span className="mt-0.5 shrink-0 font-semibold text-court">+</span>
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-center gap-3">
            <Button href={signupHref} variant="court">
              {t({ ko: "회원가입하고 전체 내용 보기", en: "Sign up and view the full program" })}
            </Button>
            <Button href={loginHref} variant="link">
              {t({ ko: "이미 회원이신가요? 로그인", en: "Already a member? Log in" })}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
