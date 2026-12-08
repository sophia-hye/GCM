import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * GCM GLOBAL CAREER TRACK — 전 생애 성장·진로 지원 체계 전용 페이지 본문.
 * ONE JOURNEY. EVERY STAGE. — 만 6세 유소년부터 대학생·현역 선수까지 연령 제한 없이
 * 성장 단계에 맞춰 경기력·학업·언어·국제 경험과 진로를 연결한다.
 *
 * 주의(법적 표현): 학력 인정과 대학 입학 자격은 국가·학교·대학별로 다르며,
 * GCM 직접 교육과 외부 공인기관을 통한 학력 취득 과정은 구분한다.
 * GCM이 학력 인정·입학 자격을 일괄 보장한다고 표현하지 않는다.
 *
 * i18n: ko+en 작성, 나머지 로케일은 en 폴백.
 */

export async function GlobalCareerTrackFull() {
  const locale = await getLocale();

  // 01. THINK BEYOND BORDERS — 세계 무대에서 필요한 여섯 가지 경쟁력
  const COMPETENCIES: { no: string; name: string; title: string; desc: string }[] = [
    {
      no: "01",
      name: "ATHLETIC READINESS",
      title: pick(locale, {
        ko: "국제 경쟁력을 갖춘 경기력",
        en: "Match play ready for the world",
      }),
      desc: pick(locale, {
        ko: "국내외 다양한 경쟁 환경에서도 기량을 발휘할 수 있도록 기본기, 신체 능력, 경기 운영과 실전 대응력을 발전시킵니다.",
        en: "We develop fundamentals, physical ability, match management, and in-game response so a player can perform across varied competitive environments at home and abroad.",
      }),
    },
    {
      no: "02",
      name: "GLOBAL COMMUNICATION",
      title: pick(locale, {
        ko: "세계와 연결되는 언어 능력",
        en: "Language that connects to the world",
      }),
      desc: pick(locale, {
        ko: "외국인 코치와 선수의 설명을 이해하고, 자신의 의견을 논리적으로 표현하며, 공식적인 자리에서도 자신감 있게 소통하는 영어 활용 능력과 스피치 감각을 키웁니다.",
        en: "We build practical English and speaking skills — understanding foreign coaches and players, expressing opinions clearly, and communicating with confidence in formal settings.",
      }),
    },
    {
      no: "03",
      name: "ACADEMIC READINESS",
      title: pick(locale, {
        ko: "미래의 선택지를 넓히는 학업 기반",
        en: "Academics that widen future options",
      }),
      desc: pick(locale, {
        ko: "운동에 집중하는 시기에도 학업의 연속성이 유지되도록 학습 습관과 언어 역량을 함께 관리합니다. 국내 학력 체계는 물론 미국·캐나다를 포함한 해외 교육과정과 다양한 학력 인정 경로를 검토해 목표에 맞는 준비 방향을 설계합니다.",
        en: "We keep learning habits and language ability on track even during intense training, and review options — Korean schooling, U.S. and Canadian curricula, and various routes to recognized credentials — to shape a direction that fits each goal.",
      }),
    },
    {
      no: "04",
      name: "GLOBAL ETIQUETTE",
      title: pick(locale, {
        ko: "신뢰를 형성하는 국제적 소양",
        en: "Etiquette that builds trust",
      }),
      desc: pick(locale, {
        ko: "시간 약속, 예절, 규칙과 질서에 대한 존중, 문화적 차이에 대한 이해를 익힙니다. 지도자의 피드백을 열린 자세로 수용하면서 자신의 생각도 적절히 표현하고, 다양한 사람과 협력하는 태도를 기릅니다.",
        en: "Punctuality, courtesy, respect for rules, and an understanding of cultural difference — taking feedback with an open mind while expressing one's own view, and working well with many kinds of people.",
      }),
    },
    {
      no: "05",
      name: "PERSONAL INDEPENDENCE",
      title: pick(locale, {
        ko: "스스로 해내는 자기관리 능력",
        en: "Self-management that stands on its own",
      }),
      desc: pick(locale, {
        ko: "훈련 준비, 일정 관리, 컨디션 조절, 학습 계획과 자신의 역할에 대한 책임감을 발전시킵니다. 연령과 경험에 맞게 스스로 판단하고 실행하는 독립적인 역량을 키웁니다.",
        en: "Training prep, scheduling, condition management, study planning, and ownership of one's role — building the independence to judge and act for oneself, suited to age and experience.",
      }),
    },
    {
      no: "06",
      name: "CAREER READINESS",
      title: pick(locale, {
        ko: "다음 무대를 설계하는 미래 역량",
        en: "Readiness for the next stage",
      }),
      desc: pick(locale, {
        ko: "선수로서의 성장뿐 아니라 대학 진학, 국제 스포츠 활동, 전문 분야 진출과 선수 이후의 커리어까지 시야를 넓힙니다. 지금의 경험이 미래의 다양한 기회로 이어지도록 준비합니다.",
        en: "Beyond growth as a player — university, international sport, professional fields, and a career after competing — we widen the horizon so today's experience leads to tomorrow's opportunities.",
      }),
    },
  ];

  // 02. THE RIGHT TIME TO PREPARE — 성장 단계별 준비 블록
  const PREPARE: { label: string; headline: string; body: string }[] = [
    {
      label: "EARLY FOUNDATION",
      headline: pick(locale, {
        ko: "어릴수록 더 넓은 가능성을 준비할 수 있습니다.",
        en: "The earlier the start, the wider the possibilities.",
      }),
      body: pick(locale, {
        ko: "만 6세부터 시작하는 유소년에게는 운동의 즐거움과 기본기, 바른 생활 습관, 언어에 대한 친숙함이 중요합니다. 이 시기에 축적한 경험은 훗날 국제 대회와 해외 진학에 도전할 때 든든한 기반이 됩니다.",
        en: "For juniors starting from age six, what matters is the joy of the sport, fundamentals, good daily habits, and familiarity with language. Experience gathered now becomes a firm base for international tournaments and study abroad later.",
      }),
    },
    {
      label: "DEVELOPMENT & IMMERSION",
      headline: pick(locale, {
        ko: "실력에 깊이를 더하고, 학업과 언어의 기반을 함께 쌓습니다.",
        en: "Deepen the game while building academics and language together.",
      }),
      body: pick(locale, {
        ko: "성장하는 선수에게는 훈련의 집중도와 실전 경험이 중요합니다. GCM은 테니스 성장에 필요한 몰입을 존중하면서도 학업과 영어 소통 역량이 단절되지 않도록 함께 살핍니다.",
        en: "For developing players, focus in training and real match experience matter most. GCM respects the immersion tennis requires while making sure academics and English communication never fall by the wayside.",
      }),
    },
    {
      label: "TRANSITION & NEXT CAREER",
      headline: pick(locale, {
        ko: "이미 성장한 선수에게도 다음 무대는 열려 있습니다.",
        en: "For established players, the next stage is still open.",
      }),
      body: pick(locale, {
        ko: "고등학생과 대학생, 현역 선수에게는 지금까지의 경기 경력과 학업 이력, 언어 역량과 미래 목표를 바탕으로 해외 진출, 대학 진학, 선수 생활의 연장 또는 새로운 전문 분야로의 전환을 검토합니다.",
        en: "For high-schoolers, university students, and current players, we review paths abroad, university admission, extending a playing career, or a move into a new professional field — based on competitive record, academic history, language ability, and future goals.",
      }),
    },
  ];

  // 03. FIVE-STAGE DEVELOPMENT SYSTEM
  const STAGES: { no: string; name: string; headline: string; desc: string; outcome: string }[] = [
    {
      no: "01",
      name: "DISCOVER",
      headline: pick(locale, {
        ko: "현재를 이해하고 가능성을 발견합니다.",
        en: "Understand the present, discover the potential.",
      }),
      desc: pick(locale, {
        ko: "연령, 경기 수준, 운동 성향, 학업 이력, 영어 활용 능력과 관심 분야를 종합적으로 살펴 현재 상황에 맞는 성장 방향을 설정합니다.",
        en: "We look at age, playing level, temperament, academic history, English ability, and interests together, and set a direction that fits the current situation.",
      }),
      outcome: pick(locale, {
        ko: "개인별 현재 역량과 성장 방향에 대한 이해",
        en: "A clear read on current ability and direction",
      }),
    },
    {
      no: "02",
      name: "BUILD",
      headline: pick(locale, {
        ko: "다음 단계에 필요한 역량을 축적합니다.",
        en: "Build the capabilities the next step requires.",
      }),
      desc: pick(locale, {
        ko: "경기력 향상 훈련, 자체 영어 워크북과 실전 커뮤니케이션 코칭, 학습 습관과 학업 기반 관리, 국제적 예절과 생활 태도를 목표에 맞게 연결합니다.",
        en: "Performance training, our own English workbook and real-world communication coaching, learning habits and academic grounding, and international etiquette — connected to each goal.",
      }),
      outcome: pick(locale, {
        ko: "다음 도전을 뒷받침하는 실질적인 역량 축적",
        en: "Tangible capability that supports the next challenge",
      }),
    },
    {
      no: "03",
      name: "EXPAND",
      headline: pick(locale, {
        ko: "경험의 범위를 국내에서 세계로 넓힙니다.",
        en: "Expand experience from home to the world.",
      }),
      desc: pick(locale, {
        ko: "국내외 대회와 경쟁 수준 확대, UTR 등 객관적 지표 활용, 외국인 코치·선수와의 실전 소통, 해외 교육·훈련 환경 탐색과 국제적 관계 형성을 경험합니다.",
        en: "Wider competition at home and abroad, objective metrics such as UTR, real communication with foreign coaches and players, and exposure to overseas education, training, and international relationships.",
      }),
      outcome: pick(locale, {
        ko: "더 넓은 환경에서 자신의 역량을 발휘하는 경험",
        en: "Experience performing in a wider environment",
      }),
    },
    {
      no: "04",
      name: "TRANSITION",
      headline: pick(locale, {
        ko: "성장 단계에 맞는 다음 기회를 구체화합니다.",
        en: "Give shape to the next opportunity.",
      }),
      desc: pick(locale, {
        ko: "축적된 경기력·학업·언어 역량과 개인의 목표를 바탕으로 해외 유학과 대학 진학 경로, 국내외 학력 인정 및 학업 요건, 대학 스포츠와 국제 선수 활동, 프로·실업팀 진출, 학업 병행, 새로운 전문 분야로의 전환을 검토합니다.",
        en: "Drawing on built-up performance, academics, and language, we review study abroad and university routes, credential recognition and academic requirements, college and international sport, pro and corporate teams, balancing study, and a move into a new field.",
      }),
      outcome: pick(locale, {
        ko: "현실적인 조건에 기반한 다음 단계의 실행 방향",
        en: "A next step grounded in realistic conditions",
      }),
    },
    {
      no: "05",
      name: "EVOLVE",
      headline: pick(locale, {
        ko: "선수 이후까지, 새로운 가능성을 이어갑니다.",
        en: "Carry possibility beyond the playing years.",
      }),
      desc: pick(locale, {
        ko: "진학이나 선수 경력의 특정 단계에서 멈추지 않고 대학 진학 이후의 성장, 국제 스포츠·전문 분야 네트워크, 선수 경력을 활용한 커리어 확장, 코칭과 스포츠 비즈니스 등 새로운 목표와 기회를 함께 찾아갑니다.",
        en: "Rather than stopping at one milestone, we keep looking — growth after university, international and professional networks, careers built on a playing background, coaching and sports business, and new goals.",
      }),
      outcome: pick(locale, {
        ko: "현재의 경험을 다음 기회로 연결하는 지속적인 성장",
        en: "Continuous growth that links today to the next chance",
      }),
    },
  ];

  // 04. SIX PILLARS OF GLOBAL DEVELOPMENT
  const PILLARS: { area: string; build: string }[] = [
    {
      area: "ATHLETIC",
      build: pick(locale, {
        ko: "경기력, 피지컬, 전술 및 실전 대응력",
        en: "Performance, physicality, tactics, in-game response",
      }),
    },
    {
      area: "COMMUNICATION",
      build: pick(locale, {
        ko: "영어 이해, 회화, 스피치와 자기표현",
        en: "English comprehension, conversation, speech, self-expression",
      }),
    },
    {
      area: "ACADEMIC",
      build: pick(locale, {
        ko: "학업 기반, 학습 습관, 교육과정 이해",
        en: "Academic grounding, learning habits, curriculum literacy",
      }),
    },
    {
      area: "GLOBAL ETIQUETTE",
      build: pick(locale, {
        ko: "예절, 규칙 존중, 문화적 이해와 협력",
        en: "Courtesy, respect for rules, cultural understanding, cooperation",
      }),
    },
    {
      area: "INDEPENDENCE",
      build: pick(locale, {
        ko: "자기관리, 책임감, 독립적인 실행력",
        en: "Self-management, responsibility, independent execution",
      }),
    },
    {
      area: "CAREER & NETWORK",
      build: pick(locale, {
        ko: "국제 경험, 인적 네트워크, 진로 확장",
        en: "International experience, networks, widening paths",
      }),
    },
  ];

  // 05. THE GCM DIFFERENCE — 통합 지원 체계 6항목
  const DIFFERENCE: { no: string; name: string; desc: string }[] = [
    {
      no: "01",
      name: "PROFESSIONAL TENNIS DEVELOPMENT",
      desc: pick(locale, {
        ko: "경기력과 실전 경험을 체계적으로 발전시키는 전문 훈련",
        en: "Specialized training that develops performance and match experience systematically",
      }),
    },
    {
      no: "02",
      name: "GCM ENGLISH PROGRAM",
      desc: pick(locale, {
        ko: "자체 제작 워크북과 코칭을 통한 테니스 영어 및 실전 커뮤니케이션 역량 강화",
        en: "Tennis English and real-world communication built with our own workbook and coaching",
      }),
    },
    {
      no: "03",
      name: "ACADEMIC PATHWAY GUIDANCE",
      desc: pick(locale, {
        ko: "미국·캐나다를 포함한 국내외 학업 경로와 학력 인정 및 진학 요건에 대한 검토와 준비 방향 안내",
        en: "Guidance on academic routes at home and abroad — including the U.S. and Canada — and on credential recognition and admission requirements",
      }),
    },
    {
      no: "04",
      name: "GLOBAL EXPERIENCE",
      desc: pick(locale, {
        ko: "국내외 대회와 국제 교류, 해외 훈련 및 다양한 환경에 대한 경험 확대",
        en: "Wider exposure through domestic and international events, exchange, and overseas training",
      }),
    },
    {
      no: "05",
      name: "PERSONAL GROWTH & MENTORSHIP",
      desc: pick(locale, {
        ko: "자기관리, 생활 태도, 책임감 및 성장 단계별 멘토링",
        en: "Self-management, daily attitude, responsibility, and stage-by-stage mentoring",
      }),
    },
    {
      no: "06",
      name: "CAREER CONNECTION",
      desc: pick(locale, {
        ko: "대학 진학, 선수 경력의 발전, 전문 분야 탐색 및 다음 커리어에 대한 방향 설정",
        en: "University, a growing playing career, professional fields, and direction for the next career",
      }),
    },
  ];

  // 06. ONE FOUNDATION, MANY POSSIBILITIES — 진로 6갈래
  const POSSIBILITIES: { name: string; desc: string }[] = [
    {
      name: "INTERNATIONAL TENNIS PLAYER",
      desc: pick(locale, {
        ko: "세계 주니어 대회와 국제 투어, 국가대표 및 프로 무대에 도전하는 선수.",
        en: "Players taking on world junior events, the international tour, national teams, and the pro stage.",
      }),
    },
    {
      name: "GLOBAL COLLEGE ATHLETE",
      desc: pick(locale, {
        ko: "미국·캐나다를 포함한 해외 대학에서 학업과 스포츠를 함께 이어가는 학생 선수.",
        en: "Student-athletes continuing study and sport at universities abroad, including the U.S. and Canada.",
      }),
    },
    {
      name: "ELITE & PROFESSIONAL ATHLETE",
      desc: pick(locale, {
        ko: "국내외 실업팀과 프로 무대에서 자신의 선수 경력을 발전시키는 전문 선수.",
        en: "Professional players building a career with corporate teams and on the pro stage.",
      }),
    },
    {
      name: "SPORTS & GLOBAL PROFESSIONAL",
      desc: pick(locale, {
        ko: "스포츠 비즈니스, 스포츠 테크, 데이터 분석, 국제 스포츠 행정 등으로 경험을 확장하는 인재.",
        en: "Talent extending into sports business, sports tech, data analysis, and international sports administration.",
      }),
    },
    {
      name: "ACADEMIC & PROFESSIONAL CAREER",
      desc: pick(locale, {
        ko: "테니스를 통해 기른 자기관리와 글로벌 소통 역량을 바탕으로 의료, 과학, 비즈니스, 미디어 등 다양한 분야에 도전하는 인재.",
        en: "People bringing the self-management and global communication tennis builds into medicine, science, business, media, and more.",
      }),
    },
    {
      name: "COACHING & LEADERSHIP",
      desc: pick(locale, {
        ko: "선수 경험과 국제적인 시야를 바탕으로 후배를 지도하고 새로운 리더십을 발휘하는 인재.",
        en: "Those who mentor the next generation and lead, drawing on playing experience and a global perspective.",
      }),
    },
  ];

  return (
    <>
      {/* HERO — ONE JOURNEY. EVERY STAGE. */}
      <Section id="track">
        <div className="mx-auto mb-10 max-w-3xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 sm:mb-12">
          <Image
            src="/img/global-career-track-hero.webp"
            alt={pick(locale, {
              ko: "노을 진 테니스 코트로 걸어 들어가는 유소년 선수",
              en: "A young tennis player walking onto a court at sunset",
            })}
            width={2000}
            height={1344}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-court">
            GCM Global Career Track
          </p>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            ONE JOURNEY.
            <br />
            EVERY STAGE.
          </h1>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            A World-Ready Development &amp; Career System
          </p>
          <p className="mx-auto mt-6 max-w-2xl break-keep text-base leading-relaxed text-ink/85">
            {pick(locale, {
              ko: "만 6세의 첫 시작부터 대학 진학, 현역 선수의 다음 커리어까지. 아이의 가능성에 나이를 정하지 않습니다. GCM Global Career Track은 각자의 성장 단계에 맞춰 경기력·학업·언어·글로벌 역량과 미래 진로를 연결하는 통합 성장 및 멘토링 시스템입니다.",
              en: "From a first lesson at age six to university and a player's next career. We put no age on a child's potential. The GCM Global Career Track is an integrated growth and mentoring system that connects performance, academics, language, global skills, and future direction at each stage.",
            })}
          </p>
        </div>
      </Section>

      {/* 01. THINK BEYOND BORDERS — 여섯 가지 경쟁력 */}
      <Section id="borders" tone="muted">
        <SectionHeading
          eyebrow="01 · Think Beyond Borders"
          title={pick(locale, {
            ko: "왜 처음부터 더 넓은 가능성을 준비해야 할까요?",
            en: "Why prepare for a wider world from the very start?",
          })}
          lead={pick(locale, {
            ko: "해외 진출이나 글로벌 진로는 어느 날 갑자기 결정되지 않습니다. 태도와 언어, 학업 기반, 자기관리 습관과 경기 경험은 오랜 시간에 걸쳐 쌓입니다. GCM은 그보다 앞선 시점부터 아이의 가능성을 살핍니다.",
            en: "A move abroad or a global career is never decided overnight. Attitude, language, academic grounding, self-management, and match experience accumulate over years. GCM looks at a child's potential well before that moment.",
          })}
          wideLead
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((c) => (
            <div key={c.no} className="rounded-2xl border border-line bg-base p-6">
              <span className="font-display text-sm font-bold text-court">{c.no}</span>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {c.name}
              </p>
              <p className="mt-3 break-keep font-display text-lg font-bold text-ink">{c.title}</p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 02. THE RIGHT TIME TO PREPARE */}
      <Section id="timing">
        <SectionHeading
          eyebrow="02 · The Right Time to Prepare"
          title={pick(locale, {
            ko: "해외 진출을 결정한 뒤가 아니라, 가능성이 열려 있을 때부터.",
            en: "Not after the decision to go abroad — while possibilities are still open.",
          })}
          lead={pick(locale, {
            ko: "미국 대학 진학을 고려한다면 고등학교 과정의 성적과 학업 이력, 영어 능력, 대학별 입학 요건과 선수 자격을 사전에 살펴야 합니다. 미국 대학에서는 9학년부터의 성적이 평가에 포함되는 경우가 일반적이어서, 중학교 시기부터 학업 경로를 함께 검토하는 것이 중요합니다.",
            en: "If a U.S. university is in view, high-school grades and academic history, English ability, each school's admission requirements, and athletic eligibility all deserve early attention. U.S. universities commonly weigh grades from grade nine, so reviewing the academic route from the middle-school years matters.",
          })}
          wideLead
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PREPARE.map((p) => (
            <div key={p.label} className="rounded-2xl border border-line bg-card/40 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court">
                {p.label}
              </p>
              <p className="mt-3 break-keep font-display text-lg font-bold text-ink">
                {p.headline}
              </p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl break-keep text-sm leading-relaxed text-muted">
          {pick(locale, {
            ko: "※ 미국·캐나다 등 해외 고등학교 과정, 국내 학력 인정 및 검정고시 등 여러 경로가 있으며, 학력 인정과 대학 입학 자격은 지원하는 국가·학교·대학의 요건에 따라 달라지므로 개별적으로 확인해야 합니다. GCM이 직접 제공하는 교육과 외부 학교·공인기관을 통해 취득하는 학력 과정은 구분되며, GCM이 학력 인정이나 입학 자격을 일괄 보장하지 않습니다.",
            en: "Note: multiple routes exist — overseas high-school programs in the U.S., Canada, and elsewhere, plus domestic credential recognition and qualification exams. Recognition and admission eligibility depend on the requirements of the destination country, school, and university and must be confirmed individually. Education GCM provides directly is distinct from credentials earned through external schools or accredited bodies; GCM does not guarantee recognition or admission eligibility.",
          })}
        </p>
      </Section>

      {/* 03. FIVE-STAGE DEVELOPMENT SYSTEM */}
      <Section id="stages" tone="muted">
        <SectionHeading
          eyebrow="03 · Five-Stage Development System"
          title={pick(locale, {
            ko: "모든 연령과 성장 단계에 연결되는 다섯 가지 과정",
            en: "Five stages that connect to every age and phase",
          })}
          lead={pick(locale, {
            ko: "GCM의 성장 시스템은 특정 나이에 끝나는 프로그램이 아닙니다. 각자의 출발점에서 현재를 확인하고, 기반을 축적하며, 더 넓은 기회를 경험하고, 다음 진로로 연결하는 지속적인 과정입니다.",
            en: "GCM's system is not a program that ends at a certain age. From each starting point, it is a continuous process: read the present, build the base, reach wider opportunities, and connect to the next path.",
          })}
          wideLead
        />
        <ol className="mt-12 space-y-0">
          {STAGES.map((s, i) => (
            <li
              key={s.no}
              className={`grid gap-4 py-7 sm:grid-cols-[88px_1fr] ${
                i < STAGES.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <div className="flex items-baseline gap-2 sm:flex-col sm:gap-1">
                <span className="font-display text-2xl font-extrabold text-court">{s.no}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  STAGE
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
                  {s.name}
                </p>
                <p className="mt-1.5 break-keep font-display text-lg font-bold text-ink sm:text-xl">
                  {s.headline}
                </p>
                <p className="mt-2 max-w-xl break-keep text-base leading-relaxed text-muted">
                  {s.desc}
                </p>
                <p className="mt-3 inline-block rounded-full border border-line bg-base px-3 py-1 text-xs font-semibold text-court">
                  {pick(locale, { ko: "결과", en: "Outcome" })} · {s.outcome}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 04. SIX PILLARS OF GLOBAL DEVELOPMENT */}
      <Section id="pillars">
        <SectionHeading
          eyebrow="04 · Six Pillars of Global Development"
          title={pick(locale, {
            ko: "경기력 하나만으로는 완성되지 않는 세계 경쟁력",
            en: "World-level readiness is never built on performance alone",
          })}
          lead={pick(locale, {
            ko: "여섯 영역은 따로 존재하지 않습니다. 훈련과 경기, 영어 학습, 팀 생활, 학업과 국제 경험 속에서 서로 연결되며 성장합니다. GCM은 아이의 나이와 목표에 따라 각 영역의 중요도와 준비 순서를 조정합니다.",
            en: "The six areas do not stand apart. They grow together through training and matches, English study, team life, academics, and international experience. GCM adjusts each area's weight and order to a child's age and goals.",
          })}
          wideLead
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-base">
          <div className="grid grid-cols-[1fr_1.6fr] bg-card/60 text-sm font-semibold text-ink">
            <div className="px-5 py-4 sm:px-7">
              {pick(locale, { ko: "개발 영역", en: "Development area" })}
            </div>
            <div className="border-l border-line px-5 py-4 sm:px-7">
              {pick(locale, { ko: "길러내는 역량", en: "What we build" })}
            </div>
          </div>
          {PILLARS.map((p) => (
            <div key={p.area} className="grid grid-cols-[1fr_1.6fr] border-t border-line">
              <div className="px-5 py-4 text-sm font-bold uppercase tracking-[0.1em] text-court sm:px-7">
                {p.area}
              </div>
              <div className="border-l border-line px-5 py-4 text-base text-muted sm:px-7">
                {p.build}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 05. THE GCM DIFFERENCE */}
      <Section id="difference" tone="muted">
        <SectionHeading
          eyebrow="05 · The GCM Difference"
          title={pick(locale, {
            ko: "여러 기관을 찾아다니며 연결해야 했던 준비를 하나의 성장 방향으로.",
            en: "The preparation that once meant juggling many providers, now one direction.",
          })}
          lead={pick(locale, {
            ko: "테니스 훈련, 영어 교육, 학업 관리, 해외 대회, 진학 정보와 진로 상담까지. 각각 따로 준비하면 시간과 비용뿐 아니라 교육의 방향도 분산됩니다. GCM은 전문 테니스 교육을 중심으로 아이의 성장에 필요한 영역을 연결하는 통합 지원 체계를 지향합니다.",
            en: "Tennis training, English, academics, overseas events, admissions information, and career counseling — prepared separately, they scatter not only time and cost but also direction. GCM centers on specialized tennis and connects the areas a child's growth needs into one integrated system.",
          })}
          wideLead
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENCE.map((d) => (
            <div key={d.no} className="rounded-2xl border border-line bg-base p-6">
              <span className="font-display text-sm font-bold text-court">{d.no}</span>
              <p className="mt-2 break-keep font-display text-base font-bold uppercase tracking-[0.06em] text-ink">
                {d.name}
              </p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl break-keep text-sm leading-relaxed text-muted">
          {pick(locale, {
            ko: "각 영역은 아이의 목표와 성장 상황에 따라 필요한 방식으로 연결됩니다. 모든 아이에게 동일한 프로그램을 적용하기보다 현재 필요한 지원을 우선순위에 맞춰 구성합니다.",
            en: "Each area connects in the way a child's goals and situation call for. Rather than one program for everyone, we arrange the support most needed now, by priority.",
          })}
        </p>
      </Section>

      {/* 06. ONE FOUNDATION, MANY POSSIBILITIES */}
      <Section id="possibilities">
        <SectionHeading
          eyebrow="06 · One Foundation, Many Possibilities"
          title={pick(locale, {
            ko: "하나의 경험에서 시작해, 각자의 미래로.",
            en: "One foundation, each to their own future.",
          })}
          lead={pick(locale, {
            ko: "GCM Global Career Track은 모든 아이를 하나의 진로로 이끌지 않습니다. 재능과 관심, 경기력, 학업 수준과 목표가 저마다 다르기 때문입니다. 다양한 가능성을 열어두고 각자에게 맞는 다음 단계를 함께 찾아갑니다.",
            en: "The GCM Global Career Track does not funnel every child into one path. Talent, interests, performance, academics, and goals all differ. We keep many possibilities open and find the next step that fits each person.",
          })}
          wideLead
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POSSIBILITIES.map((p) => (
            <div key={p.name} className="rounded-2xl border border-line bg-base p-6">
              <p className="break-keep font-display text-base font-bold uppercase tracking-[0.04em] text-court">
                {p.name}
              </p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl border-l-2 border-court pl-5 break-keep text-lg font-semibold leading-relaxed text-ink">
          {pick(locale, {
            ko: "중요한 것은 처음부터 어떤 길을 선택하느냐가 아니라, 어떤 길을 선택하더라도 그 기회를 자신의 것으로 만들 수 있는 역량을 갖추는 것입니다.",
            en: "What matters is not which path is chosen at the start, but having the capability to make any chosen opportunity your own.",
          })}
        </p>
      </Section>

      {/* 07. A PROMISE — 슬로건 + CTA */}
      <Section tone="court" compact>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
            07 · A Promise to Every Family
          </p>
          <p className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            BEYOND BORDERS.
            <br />
            BEYOND EXPECTATIONS.
          </p>
          <p className="mx-auto mt-5 max-w-xl break-keep text-base leading-relaxed text-white/85">
            {pick(locale, {
              ko: "지금 당장 아이의 진로를 결정하지 않으셔도 됩니다. 다만 아이가 더 넓은 세상에 도전하고 싶어졌을 때, 준비가 부족해 그 기회를 놓치지 않도록 지금부터 필요한 기반을 함께 만들어 갑니다.",
              en: "You do not have to decide your child's path today. But when they want to reach for a wider world, we make sure a lack of preparation never costs them the chance — building the foundation together, starting now.",
            })}
          </p>
          <p className="mx-auto mt-6 max-w-xl break-keep text-sm leading-relaxed text-white/70">
            {pick(locale, {
              ko: "한국에서 세계를 준비하고, 세계에서 새로운 가능성을 발견하다. We prepare the person. We develop the player. We open the possibilities.",
              en: "Prepare for the world in Korea, discover new possibility in the world. We prepare the person. We develop the player. We open the possibilities.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/consulting" variant="lime">
              {pick(locale, {
                ko: "우리 아이의 성장 방향 상담하기",
                en: "Talk about your child's growth",
              })}
            </Button>
            <Button href="/about" variant="outline-light">
              {pick(locale, {
                ko: "아카데미 소개",
                en: "About the academy",
              })}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
