import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { GlobalCareerTrackFull } from "@/components/sections/GlobalCareerTrackFull";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "GCM 글로벌 커리어 트랙 — 장기 성장 프레임워크 | GCM 테니스 아카데미",
      en: "GCM Global Career Track — A Long-Term Development Framework | GCM Tennis Academy",
      zh: "GCM 全球职业路径 — 长期成长框架 | GCM Tennis Academy",
      ja: "GCM グローバル・キャリア・トラック — 長期育成フレームワーク | GCM Tennis Academy",
      it: "GCM Global Career Track — un framework di sviluppo a lungo termine | GCM Tennis Academy",
      fr: "GCM Global Career Track — un cadre de développement à long terme | GCM Tennis Academy",
      es: "GCM Global Career Track — un marco de desarrollo a largo plazo | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "아이의 가능성을 발견하는 것에서 시작해 선수 이후의 미래까지 함께 설계하는 GCM의 다섯 단계 성장 프레임워크 — 발견, 발전, 탐색, 설계, 멘토링.",
      en: "GCM's five-stage growth framework — Discover, Develop, Explore, Plan, Mentor — that starts from finding a child's potential and designs the future even beyond a playing career.",
      zh: "GCM 的五阶段成长框架——发现、发展、探索、规划、陪伴——从发现孩子的潜能开始，连选手生涯之后的未来也一同规划。",
      ja: "子どもの可能性を見つけることから始まり、選手としてのキャリアのその先まで設計する、GCMの5段階成長フレームワーク（発見・育成・探索・設計・伴走）。",
      it: "Il framework di crescita in cinque fasi di GCM — Scoperta, Sviluppo, Esplorazione, Pianificazione, Mentoring — che parte dal talento del bambino e progetta il futuro oltre la carriera agonistica.",
      fr: "Le cadre de croissance en cinq étapes de GCM — Découvrir, Développer, Explorer, Planifier, Accompagner — qui part du potentiel de l'enfant et conçoit l'avenir au-delà de la carrière de joueur.",
      es: "El marco de crecimiento en cinco etapas de GCM — Descubrir, Desarrollar, Explorar, Planificar, Acompañar — que parte del potencial del niño y diseña el futuro más allá de la carrera deportiva.",
    }),
    path: "/global-career-track",
  });
}

export default function GlobalCareerTrackPage() {
  return (
    <div className="pt-16">
      <GlobalCareerTrackFull />
    </div>
  );
}
