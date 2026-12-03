import { Section, SectionHeading } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * Insights — 미래 인재상/학생선수 성과/실력 평가/미국 대학 진학에 관한
 * 신뢰할 수 있는 기관(WEF·NCAA·UTR)의 자료를 GCM 관점에서 정리한 근거 페이지.
 * 본문에 요약을 담고, 페이지 하단에 원문 링크를 모아 둔다.
 * 한국어/영어 우선 작성 — 나머지 로케일은 pick() 폴백(en) 후 번역으로 채운다.
 */

type Source = {
  category: string;
  org: string;
  title: string;
  summary: string;
  href: string;
};

export async function Insights() {
  const locale = await getLocale();

  const INTRO: string[] = [
    pick(locale, {
      ko: "GCM은 감성적인 메시지를 넘어, 객관적인 자료와 실제 진로 경로에 근거해 테니스 교육의 가치를 이야기하고자 합니다. 아래는 미래 인재상, 학생선수의 성장, 테니스 실력 평가, 그리고 미국 대학 진학과 관련해 신뢰할 수 있는 기관들이 발표한 자료를 GCM의 관점에서 정리한 것입니다.",
      en: "Beyond an emotional message, GCM wants to speak about the value of tennis education grounded in objective data and real career paths. Below is a GCM-perspective summary of materials published by trusted institutions on the future profile of talent, the growth of student-athletes, how tennis skill is measured, and admission to U.S. universities.",
    }),
    pick(locale, {
      ko: "각 자료의 원문은 페이지 하단의 링크에서 직접 확인하실 수 있습니다. GCM은 이 자료들을 주기적으로 검토해 최신 내용을 업데이트해 나가겠습니다.",
      en: "You can read each original source directly via the links at the bottom of this page. GCM will review these materials periodically and keep them up to date.",
    }),
  ];

  const SOURCES: Source[] = [
    {
      category: pick(locale, { ko: "미래 역량", en: "Future Skills" }),
      org: "World Economic Forum",
      title: "Future of Jobs Report 2025 — Skills Outlook",
      summary: pick(locale, {
        ko: "세계경제포럼이 전 세계 기업을 조사해 발표한 보고서입니다. 기업들은 분석적 사고(69%), 회복탄력성·유연성(67%), 리더십·사회적 영향력(61%), 창의적 사고(57%)를 핵심 역량으로 꼽았습니다. 지식 습득 그 자체보다, 변화에 대응하고 사람들과 협력해 문제를 해결하는 역량이 중요해지고 있다는 뜻입니다. 테니스 훈련이 길러주는 역량과 미래 직업세계가 요구하는 역량 사이에는 분명한 접점이 있습니다. 다만 이 보고서가 테니스 경험이 해당 역량을 높인다는 인과관계를 직접 입증하는 것은 아닙니다.",
        en: "A report based on the World Economic Forum's survey of companies worldwide. Employers named analytical thinking (69%), resilience and flexibility (67%), leadership and social influence (61%), and creative thinking (57%) as core skills. The point is that what matters is less the acquisition of knowledge itself than the capacity to respond to change and solve problems in collaboration with others. There is a clear overlap between the capabilities tennis training develops and those the future world of work demands — though the report does not itself prove that tennis experience raises those capabilities.",
      }),
      href: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/3-skills-outlook",
    },
    {
      category: pick(locale, { ko: "학생선수 성과", en: "Post-College Outcomes" }),
      org: "NCAA × Gallup",
      title: "Undergraduate Experiences and Post-College Outcomes (2020)",
      summary: pick(locale, {
        ko: "전직 NCAA 학생선수 약 4,889명과 비선수 약 69,000명을 비교한 연구입니다. 학생선수는 대학원 이상 학위 취득(39% vs 32%)과 졸업 시 좋은 일자리 확보(33% vs 30%)에서 더 높게 나타났고, 목적의식·사회적 관계·공동체 및 신체적 웰빙에서도 더 나은 결과를 보였습니다. 스포츠 경험이 졸업 이후의 삶으로 이어질 수 있음을 보여주는 자료입니다. 다만 이는 미국 대학 스포츠 경험에 대한 조사이므로, 유소년 테니스 교육의 효과로 직접 환산할 수는 없습니다.",
        en: "A study comparing about 4,889 former NCAA student-athletes with roughly 69,000 non-athletes. Student-athletes were higher in attaining a graduate degree (39% vs 32%) and in having a good job lined up at graduation (33% vs 30%), and showed better outcomes in purpose, social ties, and community and physical well-being. It is evidence that sport experience can carry into life after graduation — though, being a study of U.S. collegiate sport, it cannot be translated directly into the effect of junior tennis education.",
      }),
      href: "https://ncaaorg.s3.amazonaws.com/research/other/2020/2020RES_GallupNCAAOutcomes.pdf",
    },
    {
      category: pick(locale, { ko: "진로 준비도", en: "Career Readiness" }),
      org: "NCAA",
      title: "Student-Athlete Career Readiness (2025 GOALS)",
      summary: pick(locale, {
        ko: "2만 명 이상의 대학 학생선수가 참여한 NCAA의 2025 GOALS 조사입니다. 응답자의 90% 이상이 스포츠 참여가 근면성·책임감·팀워크에 긍정적이거나 매우 긍정적인 영향을 미쳤다고 답했습니다. 또한 80% 이상이 목표 설정, 리더십, 시간 관리, 적응력, 압박 속 수행 능력을 스포츠 참여를 통해 발전시켰다고 응답했습니다.",
        en: "The NCAA's 2025 GOALS study, with more than 20,000 collegiate student-athletes taking part. Over 90% of respondents said that participating in sport had a positive or very positive effect on diligence, responsibility, and teamwork. More than 80% also said they had developed goal-setting, leadership, time management, adaptability, and the ability to perform under pressure through their participation.",
      }),
      href: "https://www.ncaa.org/news/media-center-student-athletes-report-strong-confidence-in-career-readiness-future-opportunities/",
    },
    {
      category: pick(locale, { ko: "실력 평가", en: "Skill Rating" }),
      org: "UTR Sports",
      title: "How UTR Rating Works",
      summary: pick(locale, {
        ko: "UTR(Universal Tennis Rating)은 전 세계 선수의 실력을 하나의 지표로 비교하는 국제 평가 시스템입니다. 상대와의 UTR 차이, 획득한 게임 비율, 경기 형식, 상대의 평가 신뢰도, 시간 경과에 따른 가중치를 종합해 최근 약 30경기(최근 12개월)를 반영합니다. 흔한 오해와 달리, 단순히 상위 선수와 겨룬다고 UTR이 자동으로 오르지는 않습니다. 예상보다 좋은 경기 성과를 내면 승패와 관계없이 평가가 오를 수 있습니다. 또한 UTR이 미국 대학 입학·장학의 유일한 기준인 것도 아닙니다.",
        en: "UTR (Universal Tennis Rating) is an international rating system that compares players worldwide on a single scale. It weighs the UTR gap with the opponent, the percentage of games won, the match format, the reliability of the opponent's rating, and time decay, reflecting roughly the last 30 matches (within the past 12 months). Contrary to a common misconception, simply playing higher-rated opponents does not automatically raise your UTR; performing better than expected can raise your rating regardless of win or loss. UTR is also not the sole criterion for U.S. college admission or scholarships.",
      }),
      href: "https://www.utrsports.net/pages/how-utr-works",
    },
    {
      category: pick(locale, { ko: "대학 자격", en: "Eligibility" }),
      org: "NCAA",
      title: "International Student-Athlete Eligibility",
      summary: pick(locale, {
        ko: "국제 학생선수가 미국 대학 스포츠에 참여하려면 NCAA가 정한 학업·아마추어리즘 자격 요건을 충족해야 합니다. Division I과 II는 각각 국제 학생선수를 위한 학업 기준을 두고 있어, 경기력뿐 아니라 성적·영어·자격 심사를 함께 준비해야 합니다. 미국 대학 진학은 테니스 실력만으로 결정되지 않는다는 점을 보여줍니다.",
        en: "To compete in U.S. collegiate sport, international student-athletes must meet the academic and amateurism eligibility requirements set by the NCAA. Divisions I and II each maintain academic standards for international student-athletes, so beyond match performance a student must prepare grades, English, and eligibility certification together. It shows that admission to a U.S. university is not decided by tennis ability alone.",
      }),
      href: "https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/international-student-athletes/",
    },
    {
      category: pick(locale, { ko: "장학", en: "Scholarships" }),
      org: "NCAA",
      title: "Scholarships and Financial Aid",
      summary: pick(locale, {
        ko: "미국 대학 테니스는 장학금·재정 지원과 연결될 수 있습니다. 2025년 7월부터 적용된 Division I의 House 합의 관련 규정 변화로, 참여 학교는 종목별 로스터 한도 안에서 기존의 종목별 장학금 상한 대신 보다 유연하게 장학금을 제공할 수 있게 되었습니다. 다만 모든 학교가 동일하게 참여하거나 모든 선수가 장학금을 받는 것은 아니며, Division II는 별도의 장학금 규정을 따릅니다.",
        en: "U.S. college tennis can connect to scholarships and financial aid. Under the Division I rule changes tied to the House settlement, effective July 2025, participating schools can offer aid more flexibly within sport-by-sport roster limits, in place of the former per-sport scholarship caps. Not every school participates in the same way, however, and not every athlete receives a scholarship; Division II follows its own separate scholarship rules.",
      }),
      href: "https://www.ncaa.org/student-athletes/scholarships-and-financial-aid/",
    },
  ];

  const SOURCES_LABEL = pick(locale, {
    ko: "원문 보기",
    en: "Sources",
  });

  const SOURCES_NOTE = pick(locale, {
    ko: "아래 링크는 각 기관의 공식 페이지로 연결됩니다(새 창).",
    en: "The links below open each institution's official page (new tab).",
  });

  return (
    <Section id="insights">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Insights"
          title={pick(locale, {
            ko: "근거로 보는 테니스의 가치",
            en: "The value of tennis, read through evidence",
          })}
          lead={pick(locale, {
            ko: "미래 역량, 학생선수의 성장, 그리고 글로벌 진로에 관한 신뢰할 수 있는 자료들.",
            en: "Trusted materials on future skills, the growth of student-athletes, and global career paths.",
          })}
        />

        <div className="mt-10 space-y-5">
          {INTRO.map((p) => (
            <p key={p} className="text-base leading-relaxed text-ink/85">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-14 space-y-10">
          {SOURCES.map((s) => (
            <article key={s.href} className="border-l-2 border-court/30 pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court">
                {s.category}
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted">{s.org}</p>
              <p className="mt-4 text-base leading-relaxed text-ink/85">{s.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
            {SOURCES_LABEL}
          </p>
          <p className="mt-2 text-sm text-muted">{SOURCES_NOTE}</p>
          <ul className="mt-5 space-y-4">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 text-base font-semibold text-ink transition-colors hover:text-court"
                >
                  <span aria-hidden className="mt-0.5 text-court">→</span>
                  <span className="break-keep">
                    {s.org} — {s.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
