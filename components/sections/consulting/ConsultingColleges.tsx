import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/**
 * Consulting 페이지 — NCAA Division별 진학 대학 리스트.
 * 캠퍼스 사진(있으면)과 학교명을 D1/D2/D3로 묶어 화려하게 보여준다.
 * 사진은 public/img/schools/<slug>.webp, 없으면 이름 카드로 렌더.
 */

type College = { name: string; ko: string; slug: string | null };
type DivisionBlock = { tag: string; desc: I18nText; colleges: College[] };

const DIVISIONS: DivisionBlock[] = [
  {
    tag: "NCAA D1",
    desc: {
      ko: "세계적인 학업 명성과 NCAA 최상위 무대",
      en: "World-class academics on the top NCAA stage",
      zh: "世界级学术声誉与 NCAA 最高舞台",
      ja: "世界的な学問の名声とNCAA最高峰の舞台",
      it: "Prestigio accademico mondiale sul palcoscenico NCAA più alto",
      fr: "Prestige académique mondial sur la plus haute scène NCAA",
      es: "Prestigio académico mundial en el máximo escenario de la NCAA",
    },
    colleges: [
      { name: "Harvard", ko: "하버드", slug: "harvard" },
      { name: "Stanford", ko: "스탠퍼드", slug: "stanford" },
      { name: "Princeton", ko: "프린스턴", slug: "princeton" },
      { name: "Columbia", ko: "컬럼비아", slug: "columbia" },
      { name: "UPenn", ko: "펜실베이니아", slug: "upenn" },
      { name: "Duke", ko: "듀크", slug: "duke" },
      { name: "Virginia", ko: "버지니아", slug: "virginia" },
      { name: "UNC", ko: "노스캐롤라이나", slug: "unc" },
      { name: "Michigan", ko: "미시간", slug: "michigan" },
      { name: "UCLA", ko: "UCLA", slug: "ucla" },
      { name: "USC", ko: "서던캘리포니아", slug: "usc" },
      { name: "Texas", ko: "텍사스", slug: "texas" },
      { name: "Texas A&M", ko: "텍사스 A&M", slug: "texas-am" },
      { name: "Florida", ko: "플로리다", slug: "florida" },
      { name: "Georgia", ko: "조지아", slug: "georgia" },
      { name: "Baylor", ko: "베일러", slug: "baylor" },
      { name: "Pepperdine", ko: "페퍼다인", slug: "pepperdine" },
      { name: "Illinois", ko: "일리노이", slug: "illinois" },
      { name: "Ohio State", ko: "오하이오 주립", slug: "ohio-state" },
      { name: "Wake Forest", ko: "웨이크 포레스트", slug: "wake-forest" },
    ],
  },
  {
    tag: "NCAA D2",
    desc: {
      ko: "학업과 테니스를 균형 있게 병행",
      en: "Balancing academics and tennis",
      zh: "学业与网球均衡并重",
      ja: "学業とテニスをバランスよく両立",
      it: "Equilibrio tra studio e tennis",
      fr: "Équilibre entre études et tennis",
      es: "Equilibrio entre estudios y tenis",
    },
    colleges: [
      { name: "Hillsdale", ko: "힐스데일", slug: "hillsdale" },
      { name: "Bentley", ko: "벤틀리", slug: "bentley" },
      { name: "Rollins", ko: "롤린스", slug: "rollins" },
    ],
  },
  {
    tag: "NCAA D3",
    desc: {
      ko: "학업 경쟁력 최상위",
      en: "Top-tier academic competitiveness",
      zh: "学术竞争力顶尖",
      ja: "学問的競争力は最上位",
      it: "Competitività accademica ai massimi livelli",
      fr: "Compétitivité académique au plus haut niveau",
      es: "Competitividad académica del más alto nivel",
    },
    colleges: [
      { name: "UChicago", ko: "시카고", slug: "uchicago" },
      { name: "MIT", ko: "MIT", slug: "mit" },
      { name: "Johns Hopkins", ko: "존스홉킨스", slug: "johns-hopkins" },
    ],
  },
];

export async function ConsultingColleges() {
  const locale = await getLocale();
  const isKo = locale === "ko";

  return (
    <Section id="colleges" tone="muted">
      <SectionHeading
        eyebrow="NCAA Pathway"
        title={pick(locale, {
          ko: "Division별 진학 대학",
          en: "Target Universities by Division",
          zh: "按 Division 划分的目标大学",
          ja: "ディビジョン別の進学先大学",
          it: "Università per Division",
          fr: "Universités cibles par Division",
          es: "Universidades por División",
        })}
        lead={pick(locale, {
          ko: "NCAA 디비전별로, GCM이 함께 준비하는 미국 대학들입니다. 자녀의 학업·경기력·목표에 맞춰 최적의 진학 경로를 설계합니다.",
          en: "The U.S. universities GCM helps prepare for, grouped by NCAA division. We design the best admissions path for your child's academics, level, and goals.",
          zh: "按 NCAA 分区列出的、GCM 协助备战的美国大学。我们依据孩子的学业、竞技水平与目标，设计最合适的升学路径。",
          ja: "NCAAのディビジョン別に、GCMがともに準備するアメリカの大学です。子どもの学業・競技力・目標に合わせて最適な進学経路を設計します。",
          it: "Le università statunitensi per cui GCM prepara, raggruppate per division NCAA. Progettiamo il percorso di ammissione migliore per studio, livello e obiettivi di tuo figlio.",
          fr: "Les universités américaines que GCM aide à préparer, par division NCAA. Nous concevons le meilleur parcours d'admission selon les études, le niveau et les objectifs de votre enfant.",
          es: "Las universidades de EE. UU. para las que GCM prepara, por división de la NCAA. Diseñamos la mejor ruta de admisión según los estudios, el nivel y los objetivos de su hijo.",
        })}
      />

      <div className="mt-14 space-y-14">
        {DIVISIONS.map((d) => (
          <div key={d.tag}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-4">
              <span className="inline-flex items-center rounded-full bg-court px-4 py-1.5 font-display text-sm font-bold tracking-wider text-white">
                {d.tag}
              </span>
              <p className="break-keep text-sm font-medium text-muted sm:text-base">
                {pick(locale, d.desc)}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {d.colleges.map((c) => {
                const primary = isKo && c.ko ? c.ko : c.name;
                const secondary = isKo && c.ko && c.ko !== c.name ? c.name : null;

                if (c.slug) {
                  return (
                    <div
                      key={c.name}
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-black/5"
                    >
                      <Image
                        src={`/img/schools/${c.slug}.webp`}
                        alt={c.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3.5">
                        <p className="font-display text-sm font-bold leading-tight text-white drop-shadow-sm sm:text-base">
                          {primary}
                        </p>
                        {secondary ? (
                          <p className="mt-0.5 text-xs font-medium text-white/75">{secondary}</p>
                        ) : null}
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={c.name}
                    className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-line bg-base p-3 text-center"
                  >
                    <p className="break-keep font-display text-sm font-bold leading-tight text-ink sm:text-base">
                      {primary}
                    </p>
                    {secondary ? (
                      <p className="mt-1 text-xs font-medium text-muted">{secondary}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
